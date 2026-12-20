import { useRef, useState } from 'react';
import StudioShuttle from '@/components/StudioShuttle';
import { useCMS } from '@/features/cms';
import { PORTFOLIO_ITEMS } from '@/features/portfolio/data/portfolioData';

function PrintDeck({ items }) {
  const [position, setPosition] = useState(0);
  const start = useRef(null);
  const dragged = useRef(false);
  const count = items.length;
  if (!count) return null;
  const index = position % count;
  const current = items[index];
  const turn = delta => setPosition(i => (i + delta + count) % count);
  function tilt(e) {
    if (e.pointerType !== 'mouse') return;
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--yaw', ((e.clientX-box.left)/box.width-.5)*22+'deg');
    e.currentTarget.style.setProperty('--pitch', (.5-(e.clientY-box.top)/box.height)*18+'deg');
  }
  return <div className="print-deck" role="region" aria-label="Featured projects" onKeyDown={e=>{
    if (e.key==='ArrowLeft') turn(-1);
    if (e.key==='ArrowRight') turn(1);
  }}>
    <div className="prints" onPointerMove={tilt} onPointerLeave={e=>{
      e.currentTarget.style.removeProperty('--yaw');
      e.currentTarget.style.removeProperty('--pitch');
    }}>
      {Array.from({length:Math.min(3,count)},(_,depth)=>{
        const project=items[(index+depth)%count];
        return <a key={project.id} href={'/project/'+project.id} className={'proof layer-'+depth}
          aria-hidden={depth!==0} tabIndex={depth ? -1 : 0} draggable={false}
          onPointerDown={e=>{
            start.current=e.clientX;
            dragged.current=false;
            if(e.pointerType==='touch') e.currentTarget.setPointerCapture(e.pointerId);
          }} onPointerCancel={()=>{start.current=null}} onPointerUp={e=>{
            if(start.current===null) return;
            const distance=e.clientX-start.current;
            start.current=null;
            if(Math.abs(distance)>40){dragged.current=true; turn(distance<0?1:-1)}
          }} onClick={e=>{if(dragged.current && e.detail) e.preventDefault()}}>
          <img draggable={false} src={project.image || project.images?.[0]} alt={project.title}/>
          <span>{project.category} <b>↗</b></span>
        </a>
      })}
    </div>
    <div className="proof-controls">
      <button aria-label="Previous project" onClick={()=>turn(-1)} disabled={count<2}>←</button>
      <div aria-live="polite"><small>{String(index+1).padStart(2,'0')} / {String(count).padStart(2,'0')}</small><br/><a href={'/project/'+current.id} className="hover:underline underline-offset-4">{current.title} ↗</a></div>
      <button aria-label="Next project" onClick={()=>turn(1)} disabled={count<2}>→</button>
    </div>
  </div>
}

export default function HeroSection() {
  const cms=useCMS();
  const profile=cms.profile || {};
  const items=(cms.projects?.length ? cms.projects : PORTFOLIO_ITEMS).filter(p=>p.published!==false && p.showInLivePage!==false && (p.image || p.images?.length));
  const headline=profile.heroHeadline || 'A product & brand designer who loves shaping complex challenges into intuitive solutions';
  const [role,...detail]=headline.split(' who ');
  const [job,...description]=(profile.heroSubline || 'Visual Designer at TCS • Bridging brand identity systems & enterprise digital products').split('•');
  return <section id="introduction">
    <StudioShuttle />
    <div className="folio-intro">
      <div className="folio-copy">
        <p className="salute">{profile.heroGreeting || "Hello, I'm Hariharan"}</p>
        <h1>{role.split(' & ').map((part,i)=><span key={i}>{i>0 && <i> &amp; </i>}{part}</span>)}{detail.length>0 && <small> who {detail.join(' who ')}</small>}</h1>
        <p className="folio-job"><strong>{job}</strong>{description.join(' • ')}{profile.heroBadgeText && <span> {profile.heroBadgeIcon} {profile.heroBadgeText}</span>}</p>
        <div className="folio-actions">{['work','about'].map((id,i)=><button key={id} onClick={()=>document.getElementById(id)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}>{i?'About me':'Explore work'} {i?'↘':'↓'}</button>)}</div>
      </div>
      <PrintDeck items={items}/>
    </div>
  </section>
}
