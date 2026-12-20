import { useEffect, useState } from 'react';
import { PORTFOLIO_ITEMS } from '../data/portfolioData';
import { useCMS } from '@/features/cms';
import BrandsCarousel from './BrandsCarousel';
import ShowcaseMediaCarousel from './ShowcaseMediaCarousel';

const labels = { all:'All', branding:'Brand identity', packaging:'Packaging', uiux:'UI/UX', brochures:'Brochures', posters:'Posters' };
const category = p => ['digital','system'].includes(p.category) ? 'uiux' : p.category || 'Other';
const priority = [1,9,2,12];
const rank = p => priority.includes(Number(p.id)) ? priority.indexOf(Number(p.id)) : priority.length;

function tilt(e) {
  if(e.pointerType !== 'mouse') return;
  const el = e.currentTarget;
  const box = el.getBoundingClientRect();
  const x = (e.clientX-box.left)/box.width;
  const y = (e.clientY-box.top)/box.height;
  el.style.setProperty('--turn', (x-.5)*13+'deg');
  el.style.setProperty('--lift', (.5-y)*13+'deg');
  el.style.setProperty('--shine', x*100+'% '+y*100+'%');
}

export default function PortfolioSection({onSelectProject,onNavigateWork}) {
  const {projects} = useCMS();
  const [filter,setFilter] = useState('all');
  const [list,setList] = useState(false);
  const items = (projects?.length ? projects : PORTFOLIO_ITEMS)
    .filter(p=>p.published!==false && p.showInLivePage!==false).sort((a,b)=>rank(a)-rank(b));
  const categories = ['all',...new Set(items.map(category))];
  const active = categories.includes(filter) ? filter : 'all';
  const matches = items.filter(p=>active==='all' || category(p)===active);
  const visible = list || active!=='all' ? matches : matches.slice(0,4);
  useEffect(()=>{
    const choose = e=>{setFilter(e.detail.category); setList(false)};
    window.addEventListener('harry_portfolio_set_category',choose);
    return ()=>window.removeEventListener('harry_portfolio_set_category',choose);
  },[]);
  return <section id="work" aria-labelledby="work-heading">
    <div className="max-w-6xl mx-auto">
      <header className="collection-title">
        <div><small>01 / Portfolio</small><h2 id="work-heading">{list?'Project index':'Selected work'}</h2></div>
        <div className="view-switch">{['Gallery','Index'].map((label,i)=><button key={label} aria-pressed={list===Boolean(i)} onClick={()=>setList(Boolean(i))}>{label}</button>)}</div>
      </header>
      <div className="categories">{categories.map(c=><button key={c} aria-pressed={active===c} onClick={()=>setFilter(c)}>{labels[c] || c}</button>)}<small aria-live="polite">{visible.length} of {items.length}</small></div>
      <div className={list?'catalog-list':'catalog-grid'}>
        {visible.map((p,i)=>{
          const image=p.image || p.images?.[0] || '/image/Image Gallery/Artboard 1.webp';
          return <div key={p.id} className="catalog-entry" onClick={e=>{
            if(!e.target.closest('button,a') && !window.getSelection()?.toString()) onSelectProject?.(p);
          }} onPointerMove={list?undefined:tilt}>
            {list ? <img src={image} alt="" loading="lazy"/> : <div className="catalog-print">
              <ShowcaseMediaCarousel images={p.images?.length?p.images:[image]} fallbackImage={image} alt={p.title} interval={p.autoScrollInterval || 3800} cardIndex={i} aspectRatio="aspect-[16/10]"/>
            </div>}
            <div className="catalog-label"><small>{labels[category(p)] || category(p)}</small>
              <h3><a href={'/project/'+p.id} onClick={e=>{if(!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && onSelectProject){e.preventDefault();onSelectProject(p)}}}>{p.title}</a></h3>
            </div><span aria-hidden="true">↗</span>
          </div>
        })}
      </div>
      <button className="archive-link" onClick={onNavigateWork}>Full project archive ↗</button>
      <BrandsCarousel />
    </div>
  </section>
}
