import { useState } from 'react';

const disciplines = [
  {title:'Brand identity & packaging',caption:'35+ systems delivered',intro:'I design visual identities that carry through from a logo to a label, a brochure and a shelf.',services:[['Brand identity systems','branding'],['Packaging & label design','packaging'],['Print & marketing collateral','brochures'],['Brand guidelines & strategy','branding']]},
  {title:'Digital products & UI/UX',caption:'Figma & production',intro:'I map how people move through a product, then build responsive screens and reusable components.',services:[['User-centred product design','uiux'],['UI design & responsive layouts','uiux'],['Design systems & component tokens','uiux'],['Interactive prototypes & flows','uiux']]}
];

function browse(category){
  window.dispatchEvent(new CustomEvent('harry_portfolio_set_category',{detail:{category}}));
  document.getElementById('work')?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}

function Model({digital}) {
  const [open,setOpen]=useState(false);
  const action = digital ? (open?'Stack layers':'Separate layers') : (open?'Close cover':'Open cover');
  return <button className={'model '+(digital?'screens':'book')} aria-expanded={open} onClick={()=>setOpen(!open)}>
    <span className="object" aria-hidden="true">
      {digital ? <>
        <span className="sheet base-screen"><b>HD</b><i>01</i></span>
        <span className="sheet wire"><b>✳</b><i>02</i></span>
        <span className="sheet display-screen"><b>Studio</b><i>↗</i><em/></span>
      </> : <>
        <span className="sheet paper"><b>Aa</b><i>Typography</i><em/></span>
        <span className="sheet cover"><i>Harry Designs</i><b>✳</b><i>Identity manual</i></span>
      </>}
    </span>
    <span className="model-action">{action} {open?'−':'+'}</span>
  </button>
}

export default function DualCraftBento(){
  return <section id="dual-craft"><div className="max-w-6xl mx-auto">
    <header className="collection-title"><div><small>02 / Services</small><h2>Print &amp; digital</h2></div></header>
    <div className="craft-pair">{disciplines.map((d,i)=><div key={d.title}>
      <Model digital={i===1}/>
      <small>{d.caption}</small><h3>{d.title}</h3><p>{d.intro}</p>
      {d.services.map(([label,category])=><button className="service-link" key={label} onClick={()=>browse(category)}>{label}<span>↗</span></button>)}
    </div>)}</div>
  </div></section>
}
