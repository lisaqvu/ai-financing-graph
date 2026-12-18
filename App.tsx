import React,{useState} from 'react';
import { Callout, Caption, Closing, Page, Section, PageHeader, Paragraph } from './ui';
import { nodes, edges, deals, fmt } from './data';

import { KnowledgeGraph, citations as cite } from './KnowledgeGraph';
import { labIds, labRelations, historicalEquity } from './network';
import {InvestorIndex} from './InvestorIndex';
import {auditOnlyNodes} from './audit';
import {CompanyLabs} from './CompanyLabs';
import {moreBackerIds} from './expanded';

export function App() {
  const views=[{id:'core',title:'Core network'},{id:'labs',title:'More labs'},{id:'owned',title:'Company-owned labs'},{id:'investors',title:'Investor index'}] as const;
  const [page,setPage]=useState<typeof views[number]['id']>('core');
  const nav=(e:React.KeyboardEvent<HTMLButtonElement>,i:number)=>{
    const next=e.key==='ArrowRight'?(i+1)%views.length:e.key==='ArrowLeft'?(i+views.length-1)%views.length:e.key==='Home'?0:e.key==='End'?views.length-1:-1;
    if(next<0)return;
    e.preventDefault();setPage(views[next].id);document.getElementById(`ai-tab-${views[next].id}`)?.focus();
  };
  return <Page>
    <PageHeader title="How AI financing loops back" fact="Dec 18, 2026 · selected labs and deals" intro="Explore who builds AI in-house and how investments and commercial deals connect independent labs."/>
    <Section title="Explore the network">
      <div className="ai-main-tabs" role="tablist" aria-label="Explore AI financing">
        {views.map((v,i)=><button key={v.id} type="button" role="tab" id={`ai-tab-${v.id}`} aria-controls={`ai-panel-${v.id}`} aria-selected={page===v.id} tabIndex={page===v.id?0:-1} onKeyDown={e=>nav(e,i)} onClick={()=>setPage(v.id)}>{v.title}</button>)}
      </div>
      {views.map(v=><div key={v.id} id={`ai-panel-${v.id}`} role="tabpanel" aria-labelledby={`ai-tab-${v.id}`} hidden={page!==v.id} tabIndex={page===v.id?0:-1}>
        {page===v.id&&(v.id==='investors'?<InvestorIndex/>:v.id==='owned'?<CompanyLabs/>:<KnowledgeGraph view={v.id}/>)}
      </div>)}
      {(page==='core'||page==='labs')&&      <details className="ai-reading-key"><summary>How to read the weights</summary>
        <div className="ai-key"><dl>
          <div><dt>Solid arrow → percentage owned</dt><dd>Investor to company. Width is proportional to the percent of the destination's equity, not voting power. Stakes are dated snapshots, not all current at the same time.</dd></div>
          <div><dt>Circle → valuation</dt><dd>Circle area uses the same logarithmic U.S. dollar scale throughout. Filled circles show public market cap; solid outlines show private financing valuations. An approximate value or lower bound is marked where applicable.</dd></div>
          <div><dt>Dashed circle → no verified size</dt><dd>No verified valuation is used to size the node. Reported marks and funding amounts are in the company details, not plotted as verified valuations. A missing or unweighted arrow does not mean a zero stake.</dd></div>
          <div><dt>Investments → dotted arrows</dt><dd>Confirmed equity participation or stock issuance where total ownership is not verified. In the core network, choose a company to focus the graph. A disclosed investment amount or allocation is not an investor’s total stake.</dd></div>
          <div><dt>Commercial &amp; other deals → dashed arrows</dt><dd>Commercial deals and related context, including convertibles, guarantees, warrants and financing where completion or conversion was not verified. The links do not trace the same dollars.</dd></div>
        </dl><Caption>Public market caps use Dec 17 closes. Private marks and equity stakes use the dates in their source notes.</Caption></div>
      </details>}
    </Section>
    <Section title="What closes the loops">
      <div className="ai-deals">{deals.map(d => <article className="ai-deal" key={d.name}>
        <div className="ai-deal-head"><span>{d.tag}</span><h3>{d.name}</h3></div>
        <dl>{d.legs.map(([label, text]) => <div key={label}><dt>{label}</dt><dd>{text}</dd></div>)}</dl>
        {cite(d.sources)}
      </article>)}</div>
      <Callout title="What this does not show" tone="warning">An investment plus a purchase agreement does not trace the same dollars, establish round-tripping, or show anyone's net cash flow. Some figures are alternative versions of the same deal, and some are caps or contingent amounts. Do not add the labels into a single total.</Callout>
    </Section>
    {labRelations.length>0&&<Section title="More labs: link details">
      <div className="ai-lab-details">{labIds.map(id=><details className="ai-reading-key" key={id}><summary>{nodes[id].name}</summary><div className="ai-deals">{labRelations.filter(r=>r.from===id||r.to===id).map(r=><article className="ai-deal" key={r.id}><div className="ai-deal-head"><span>{r.kind==='equity'?'Disclosed equity snapshot':r.kind==='investment'?'Equity % unknown':r.kind==='context'?'Funding context only':'Commercial or contractual link'}</span><h3>{nodes[r.from].name} → {nodes[r.to].name}</h3></div><p>{r.detail}</p>{cite(r.refs)}</article>)}</div></details>)}</div>
    </Section>}
    <Section title="Ownership: dates and denominators">
      <div className="ai-records">{edges.map(e => <div key={e.from+e.to}>
        <div className="ai-record-title"><strong>{nodes[e.from].name} → {nodes[e.to].name}</strong><strong className="ai-pct">{e.label}</strong></div><p>{e.basis}</p>{cite(e.refs)}
      </div>)}<div><div className="ai-record-title"><strong>{nodes[historicalEquity.from].name} → {nodes[historicalEquity.to].name}</strong><strong className="ai-pct">{historicalEquity.label}</strong></div><p>{historicalEquity.detail}</p>{cite(historicalEquity.refs)}</div></div>
    </Section>
    <Section title="Valuations behind the nodes">
      <div className="ai-records">{Object.entries(nodes).filter(([id])=>!auditOnlyNodes.has(id)&&!moreBackerIds.includes(id)&&id!=='worldlabs').map(([id, n]) => <div key={id}>
        <div className="ai-record-title"><strong>{n.name}</strong><strong className="ai-pct">{n.b === null ? 'Not verified' : n.display ?? fmt(n.b)}</strong></div><p>{n.basis}</p>{cite(n.refs)}
      </div>)}</div>
      <Paragraph>Public market cap is what the market priced the outstanding equity at a specific close. Private post-money valuation is a financing-round mark, not a daily traded price. Company details distinguish confirmed marks from transaction-implied figures, media reports and financing targets. Company-owned lab rows are not sized by market cap.</Paragraph>
    </Section>
    <Closing>Selected labs and deals, not a full directory or cap table. MiniMax and Zhipu are separately listed in Hong Kong and are not plotted here. {cite(['hkailabs'])} Figures are in U.S. dollars unless noted.</Closing>
  </Page>;
}
