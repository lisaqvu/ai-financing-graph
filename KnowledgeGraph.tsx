import React, {useEffect,useRef,useState} from 'react';
import {Caption, Button, SourceLink} from './ui';
import {fmt,nodes,radius,source} from './data';
import {coreDesktop,coreMobile,coreOther,equity,historicalEquity,labIds,focusLayout,labRelations,Position,Relation} from './network';

type Camera={x:number;y:number;z:number};
type Pick={type:'node'|'edge';id:string};
const home:Camera={x:0,y:0,z:1};
const min=.75,max=4;
const clamp=(n:number,a:number,b:number)=>Math.max(a,Math.min(b,n));
export const citations=(keys:string[])=><span className="ai-sources">{keys.map(k=><SourceLink href={source[k].url} key={k}>{source[k].label}</SourceLink>)}</span>;
function points(p:Position,q:Position,r:Relation,mobile:boolean) {
  const dx=q[0]-p[0],dy=q[1]-p[1],d=Math.hypot(dx,dy)||1;
  const b=mobile?(r.mobileBend??r.bend??0):(r.bend??0);
  const cx=(p[0]+q[0])/2-b*dy/d,cy=(p[1]+q[1])/2+b*dx/d;
  const move=(a:Position,n:number,sgn:number)=>{const ax=cx-a[0],ay=cy-a[1],ad=Math.hypot(ax,ay)||1;return [a[0]+sgn*n*ax/ad,a[1]+sgn*n*ay/ad] as Position};
  const s=move(p,radius(nodes[r.from].b)+4,1), t=move(q,radius(nodes[r.to].b)+5,1);
  const calc=(u:number):Position=>[(1-u)**2*s[0]+2*u*(1-u)*cx+u*u*t[0],(1-u)**2*s[1]+2*u*(1-u)*cy+u*u*t[1]];
  return {path:`M${s[0]},${s[1]}Q${cx},${cy} ${t[0]},${t[1]}`, mid:calc(.5)};
}

export function KnowledgeGraph({view='core'}:{view?:'core'|'labs'}){
  const [mobile,setMobile]=useState(true);
  const [lab,setLab]=useState(labIds[0]??'mistral');
  const [invest,setInvest]=useState(view==='labs'),[commercial,setCommercial]=useState(false),[focus,setFocus]=useState('anthropic'),[pick,setPick]=useState<Pick|null>(null),[page,setPage]=useState(0),[camera,setCamera]=useState(home),[moving,setMoving]=useState(false);
  const frame=useRef<HTMLDivElement>(null), svg=useRef<SVGSVGElement>(null), cam=useRef(home);
  const positions=useRef(new Map<number,Position>()), origin=useRef<Position>([0,0]), suppressed=useRef(false);
  const core=[...equity,...coreOther];
  const target=view==='labs'?lab:invest?focus:'';
  const all=target?(view==='labs'?labRelations:[...core,historicalEquity]).filter(r=>r.from===target||r.to===target):core.filter(r=>r.from in coreDesktop&&r.to in coreDesktop);
  const show=(r:Relation)=>r.kind==='equity'||(r.kind==='investment'?invest:commercial);
  const everyVisible=all.filter(show);
  const counterpart=(r:Relation)=>r.from===target?r.to:r.from;
  const partners=[...new Set(everyVisible.map(counterpart))];
  const perPage=11;
  const pages=target?Math.ceil(partners.length/perPage):1;
  const current=Math.max(0,Math.min(page,pages-1));
  const listed=new Set(partners.slice(current*perPage,(current+1)*perPage));
  const visible=target?everyVisible.filter(r=>listed.has(counterpart(r))):everyVisible;
  const {xy,w,h}=target?focusLayout(mobile,target,visible):{xy:mobile?coreMobile:coreDesktop,w:mobile?324:780,h:mobile?535:435};
  const ids=Object.keys(xy).filter(id=>target||commercial||!['amd','sbenergy'].includes(id));
  const investCount=all.filter(r=>r.kind==='investment').length;
  const chosen=pick?.type==='edge'?all.find(r=>r.id===pick.id):undefined;
  const node=pick?.type==='node'?nodes[pick.id]:undefined;
  const related=node?all.filter(r=>r.from===pick?.id||r.to===pick?.id):[];
  const change=(c:Camera)=>{cam.current=c;setCamera(c);};
  const reset=()=>change(home);
  useEffect(()=>{const el=frame.current;if(!el)return;const size=()=>setMobile(el.clientWidth<570);size();const ro=new ResizeObserver(size);ro.observe(el);return()=>ro.disconnect();},[]);
  useEffect(()=>{cam.current=home;setCamera(home);},[mobile]);
  const bounded=(x:number,y:number,z:number)=>({x:clamp(x,-w*z*.45,w*z*.45),y:clamp(y,-h*z*.45,h*z*.45),z});
  const adjust=(factor:number,at:Position=[w/2,h/2],target:Position=at)=>{
    const c=cam.current,z=clamp(c.z*factor,min,max),k=z/c.z;
    change(bounded(target[0]-(at[0]-c.x)*k,target[1]-(at[1]-c.y)*k,z));
  };
  const pan=(dx:number,dy:number)=>{const c=cam.current;change(bounded(c.x+dx,c.y+dy,c.z));};
  const point=(x:number,y:number):Position=>{const box=svg.current?.getBoundingClientRect();if(!box)return [x,y];const s=Math.min(box.width/w,box.height/h)||1;return [(x-box.left-(box.width-w*s)/2)/s,(y-box.top-(box.height-h*s)/2)/s];};
  useEffect(()=>{
    const el=svg.current;if(!el)return;
    const wheel=(e:WheelEvent)=>{if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();adjust(Math.exp(-e.deltaY*.008),point(e.clientX,e.clientY));};
    el.addEventListener('wheel',wheel,{passive:false});return()=>el.removeEventListener('wheel',wheel);
  },[w,h]);
  const pointerDown=(e:React.PointerEvent<SVGSVGElement>)=>{
    if(e.button!==0)return;
    const m=positions.current,p:Position=[e.clientX,e.clientY];
    if(!m.size){origin.current=p;suppressed.current=false;}
    if(m.size>1)return;
    m.set(e.pointerId,p);
    if(m.size===2){suppressed.current=true;setMoving(true);for(const id of m.keys())if(!e.currentTarget.hasPointerCapture(id))e.currentTarget.setPointerCapture(id);}
  };
  const pointerMove=(e:React.PointerEvent<SVGSVGElement>)=>{
    const m=positions.current,old=m.get(e.pointerId);if(!old)return;
    const next:Position=[e.clientX,e.clientY];
    if(m.size===1&&!suppressed.current&&Math.hypot(next[0]-origin.current[0],next[1]-origin.current[1])<5)return;
    if(!suppressed.current){suppressed.current=true;setMoving(true);e.currentTarget.setPointerCapture(e.pointerId);}
    if(m.size===2){
      const other=[...m.entries()].find(([id])=>id!==e.pointerId)?.[1];
      if(other){const dist=(p:Position)=>Math.hypot(p[0]-other[0],p[1]-other[1]);const mid=(p:Position)=>point((p[0]+other[0])/2,(p[1]+other[1])/2);adjust(dist(next)/Math.max(dist(old),1),mid(old),mid(next));}
    }else{const a=point(...old),b=point(...next);pan(b[0]-a[0],b[1]-a[1]);}
    m.set(e.pointerId,next);
  };
  const pointerEnd=(e:React.PointerEvent<SVGSVGElement>)=>{positions.current.delete(e.pointerId);if(!positions.current.size)setMoving(false);};
  const select=(p:Pick)=>{
    const r=p.type==='edge'?all.find(r=>r.id===p.id):undefined;
    if(r&&target&&show(r)){const i=partners.indexOf(counterpart(r));if(i>=0&&Math.floor(i/perPage)!==current){setPage(Math.floor(i/perPage));reset();}}
    if(r?.kind==='investment'){if(view==='core'&&!invest)setFocus(r.to);setInvest(true);}
    if(r&&(r.kind==='commercial'||r.kind==='context'))setCommercial(true);
    setPick(p);
  };
  const tappable=(p:Pick,label:string)=>({role:'button',tabIndex:0,'aria-label':label,'aria-pressed':Boolean(pick?.id===p.id),onClick:(e:React.MouseEvent)=>{if(!suppressed.current||e.detail===0)select(p);},onKeyDown:(e:React.KeyboardEvent)=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();select(p);}}});
  const graphKeys=(e:React.KeyboardEvent<SVGSVGElement>)=>{
    const keys:Record<string,()=>void>={'+':()=>adjust(1.3),'=':()=>adjust(1.3),'-':()=>adjust(1/1.3),'0':reset,ArrowLeft:()=>pan(30,0),ArrowRight:()=>pan(-30,0),ArrowUp:()=>pan(0,30),ArrowDown:()=>pan(0,-30)};
    if(keys[e.key]){e.preventDefault();keys[e.key]();}
  };
  const selectEdge=(r:Relation)=>select({type:'edge',id:r.id});
  const selectNode=(id:string)=>select({type:'node',id});
  const relationKind=(r:Relation)=>r.kind==='equity'?'Disclosed equity stake':r.kind==='investment'?(r.id==='oa-cwstock'?'Contract-linked equity issuance':'Confirmed participation · total stake not verified'):r.kind==='context'?'Funding context · not confirmed equity':'Commercial or contractual link';
  const priority=new Set(pick?.type==='node'?[pick.id,...related.filter(show).flatMap(r=>[r.from,r.to])]:chosen?[chosen.from,chosen.to]:[]);
  const activeRelations=[...visible].sort((a,b)=>Number(a.kind==='equity')-Number(b.kind==='equity')||Number(a.id===pick?.id)-Number(b.id===pick?.id));
  return <div ref={frame} className="ai-explorer">
    <div className="ai-graph-tools">
      <fieldset className="ai-layers"><legend>Show on graph</legend>
        <label><input type="checkbox" checked={invest} onChange={e=>{setPick(null);setPage(0);setInvest(e.currentTarget.checked);reset();}}/> Investments</label>
        <label><input type="checkbox" checked={commercial} onChange={e=>{setPick(null);setPage(0);setCommercial(e.currentTarget.checked);reset();}}/> Commercial &amp; other deals</label>
      </fieldset>
      <div className="ai-zoom ai-camera-tools" role="group" aria-label="Zoom controls"><Button variant="ghost" aria-label="Zoom out" onClick={()=>adjust(1/1.3)} disabled={camera.z<=min}>−</Button><output className="ai-zoom-value" aria-label="Zoom level">{Math.round(camera.z*100)}%</output><Button variant="ghost" aria-label="Zoom in" onClick={()=>adjust(1.3)} disabled={camera.z>=max}>+</Button><Button variant="ghost" onClick={reset} aria-label="Fit graph">Fit</Button></div>
    </div>
    {(view==='labs'||invest)&&<div className="ai-focus"><span className="ai-focus-label">Focus on</span><div className="ai-view-tabs ai-lab-tabs" role="group" aria-label={view==='labs'?'Choose an independent lab':'Investment focus'}>{(view==='labs'?labIds:['anthropic','openai','discovery','coreweave']).map(id=>{
      const active=(view==='labs'?lab:focus)===id;
      return <Button key={id} variant="ghost" pill selected={active} aria-pressed={active} onClick={()=>{if(view==='labs')setLab(id);else setFocus(id);setPick(null);setPage(0);reset();}}>{nodes[id].short??nodes[id].name}</Button>;
    })}</div></div>}
    <div className="ai-interaction-hint">Drag to pan. Pinch or use + / − to zoom. Select a company or arrow for details.</div>
    <div className="ai-graph-legend"><span><i className="ai-legend-line"/> Ownership %</span>{invest&&<span><i className="ai-legend-line ai-legend-investment"/> {investCount} investment{investCount===1?'':'s'} without a verified total stake</span>}{commercial&&<span><i className="ai-legend-line ai-legend-commercial"/> Commercial &amp; other terms</span>}</div>
    {pages>1&&<div className="ai-zoom ai-graph-pages" role="group" aria-label="Graph pages">
      <Button aria-label="Previous graph page" disabled={current===0} onClick={()=>{setPage(current-1);setPick(null);reset();}}>Previous</Button>
      <span aria-live="polite">{current+1} / {pages} · {partners.length} connected companies</span>
      <Button aria-label="Next graph page" disabled={current===pages-1} onClick={()=>{setPage(current+1);setPick(null);reset();}}>Next</Button>
    </div>}
    <div className="ai-viewport">
      <svg ref={svg} data-layout={mobile?'compact':'wide'} className={`ai-network${moving?' ai-panning':''}`} viewBox={`0 0 ${w} ${h}`} style={{aspectRatio:`${w}/${h}`}} role="group" aria-label="Interactive AI financing network" tabIndex={0} onKeyDown={graphKeys} onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerEnd} onPointerCancel={pointerEnd} onLostPointerCapture={pointerEnd} onPointerLeave={e=>{if(!e.currentTarget.hasPointerCapture(e.pointerId))pointerEnd(e);}}>
        <defs>{(['equity','commercial','investment','context'] as const).map(k=><marker key={k} id={`ai-net-arrow-${k}`} markerWidth={k==='equity'?10:8} markerHeight={k==='equity'?10:8} viewBox="0 0 10 10" refX="9" refY="5" orient="auto" markerUnits="userSpaceOnUse"><path className={`ai-arrow-${k}`} d="M0 0 L10 5 L0 10 Z"/></marker>)}</defs>
        <g className="ai-camera" transform={`translate(${camera.x} ${camera.y}) scale(${camera.z})`}>
          {activeRelations.map(r=>{const p=xy[r.from],q=xy[r.to];if(!p||!q)return null;const {path,mid}=points(p,q,r,mobile);const selected=pick?.id===r.id,dimmer=pick&&!(selected||(node&&(r.from===pick.id||r.to===pick.id)));const label=`${nodes[r.from].name} to ${nodes[r.to].name}: ${r.label}${r.graphDate?` (${r.graphDate})`:``}`;
            return <g key={r.id} data-relation={r.id} className={`ai-net-select ai-relation ai-relation-${r.kind}${selected?' ai-selected':''}${dimmer?' ai-dimmer':''}`} {...tappable({type:'edge',id:r.id},label)}>
              <title>{label}</title><path d={path} className="ai-net-hit"/><path d={path} className="ai-net-stroke" strokeWidth={r.kind==='equity'?(r.pct??0)*.23:1.8} markerEnd={`url(#ai-net-arrow-${r.kind})`}/>
              {r.kind==='equity'&&<g transform={`translate(${mid[0]+(r.labelOffset?.[0]??0)} ${mid[1]+(r.labelOffset?.[1]??-10)})`}><rect className="ai-pct-hit" x="-28" y="-24" width="56" height="36"/><text className="ai-net-percent">{r.label}</text>{r.graphDate&&<text className="ai-net-percent ai-net-stake-date" y="13">{r.graphDate}</text>}</g>}
            </g>;})}
          {ids.map(id=>{const n=nodes[id];if(!n)return null;const [x,y]=xy[id],rad=radius(n.b),selected=pick?.id===id,label=`${n.name}: ${n.b===null?'valuation not verified':n.display??fmt(n.b)}`;
            return <g key={id} data-company={id} className={`ai-net-select ai-company${selected?' ai-selected':''}${pick&&!priority.has(id)?' ai-node-muted':''}`} transform={`translate(${x} ${y})`} {...tappable({type:'node',id},label)}>
              <title>{label}</title><circle r={Math.max(23,rad+3)} className="ai-company-hit"/><circle r={rad+5} className="ai-net-halo"/><circle r={rad} className={n.kind==='unknown'?'ai-unknown':n.kind==='private'?'ai-node ai-private':'ai-node'}/>
              <text className="ai-net-name" y={rad+16}>{n.short??n.name.replace('SoftBank Group','SoftBank')}</text><text className="ai-net-value" y={rad+32}>{n.b===null?'Not verified':n.display??fmt(n.b)}</text>
            </g>;})}
        </g>
      </svg>
    </div>
    <section className="ai-inspector" aria-label="Selection details">
      <div className="ai-inspector-heading"><h3 aria-live="polite">{node?node.name:chosen?`${nodes[chosen.from].name} → ${nodes[chosen.to].name}`:'Follow a connection'}</h3>{pick&&<Button onClick={()=>setPick(null)} aria-label="Clear selection">Clear</Button>}</div>
      {node&&<><strong className="ai-inspector-value">{node.b===null?'Valuation not verified':node.display??fmt(node.b)}</strong><p>{node.basis}</p>{citations(node.refs)}<div className="ai-inspector-list" aria-label="Connections">{related.length?related.map(r=><Button key={r.id} variant="secondary" onClick={()=>selectEdge(r)}>{`${nodes[r.from].name} → ${nodes[r.to].name} · ${r.label}`}</Button>):<Caption>No mapped relationship in this view.</Caption>}</div></>}
      {chosen&&<><strong className="ai-inspector-value">{relationKind(chosen)} · {chosen.label}</strong><p>{chosen.detail}</p>{citations(chosen.refs)}<div className="ai-inspector-list"><Button onClick={()=>selectNode(chosen.from)}>{nodes[chosen.from].name}</Button><Button onClick={()=>selectNode(chosen.to)}>{nodes[chosen.to].name}</Button></div></>}
      {!pick&&<p>Select a node for its valuation, sources and connections. Turn on Investments for completed equity participation where the total stake isn't verified. Commercial &amp; other shows contracts, warrants and unverified funding context separately. On a keyboard, use +, −, arrows and 0 to move and fit the graph.</p>}
      <details className="ai-map-index"><summary>Browse companies and links as a list</summary><div className="ai-inspector-list">{ids.map(id=><Button key={id} onClick={()=>selectNode(id)}>{nodes[id].name}</Button>)}</div><div className="ai-inspector-list">{visible.map(r=><Button key={r.id} onClick={()=>selectEdge(r)}>{`${nodes[r.from].name} → ${nodes[r.to].name} · ${r.label}`}</Button>)}</div></details>
    </section>
  </div>;
}
