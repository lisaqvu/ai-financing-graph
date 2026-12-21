import React,{useState} from 'react';
import {Caption,Button,TextField} from './ui';
import {nodes} from './data';
import {acquiredLabFundings,coreOther,equity,historicalEquity,labRelations} from './network';
import type {Relation} from './network';
import {auditLeads} from './audit';
import {desertBackerIds,moreLabLeads} from './expanded';
import {citations} from './KnowledgeGraph';

const confirmed=[...equity,historicalEquity,...coreOther,...labRelations,...acquiredLabFundings].filter(r=>r.kind==='investment'||r.kind==='equity');
const firms=new Set(['a16z','sequoia','radical','khosla','lightspeed','mgx','nttvc','dtcp','oaf','accel','kleiner','doerr','dst','svangel','nfdg','gsam','blackstone',...desertBackerIds]);
const coreAlias:Record<string,string>={alphabet:'google google cloud google llc',nvidia:'nvda',amazon:'aws amazon web services',microsoft:'azure msft',salesforce:'crm salesforce ventures',amd:'amd ventures',northzone:'vc',tsmc:'tsmc partners taiwan semiconductor',telekom:'T.Capital Tech Fund',skt:'sktvc skt',bell:'bce bell ventures',oracle:'oci',schwarz:'lidl kaufland schwarz digits',aramco:'prosperity7 ventures',samsung:'samsung electronics',js:'jane street'};
const labelFor=(r:Relation)=>r.to==='worldlabs'?'Historical funding · before AMD acquisition':r.kind==='equity'?'Dated ownership snapshot':r.id==='js-cw'?'Confirmed stock and warrants':r.id==='oa-cwstock'?'Confirmed shares issued under a contract':'Confirmed backing · total stake unverified';
const sponsor=(r:Relation)=>r.channel??({salesforce:'Salesforce Ventures',tsmc:'TSMC Partners, Ltd.',amd:r.to==='cohere'?'AMD Ventures':'',telekom:'T.Capital Tech Fund',alphabet:r.to==='anthropic'?'Google LLC':undefined,softbank:'SoftBank Vision Fund 2'} as Record<string,string|undefined>)[r.from];
const key=(r:Relation)=>`${r.from}:${r.to}`;
export function InvestorIndex(){
  const [mode,setMode]=useState<'byInvestor'|'byLab'>('byInvestor');
  const [query,setQuery]=useState('');
  const term=query.trim().toLowerCase();
  const lab=mode==='byLab';
  const entity=(id:string)=>`${nodes[id].name} ${nodes[id].short??''} ${coreAlias[id]??''}`.toLowerCase();
  const matches=(r:Relation)=>!term||`${entity(r.from)} ${entity(r.to)} ${sponsor(r)??''}`.toLowerCase().includes(term);
  const groupId=(r:Relation)=>lab?r.to:r.from;
  const partnerId=(r:Relation)=>lab?r.from:r.to;
  const grouped=new Map<string,Relation[]>();
  for(const r of confirmed.filter(matches)){const id=groupId(r);grouped.set(id,[...(grouped.get(id)??[]),r]);}
  const ids=[...grouped.keys()].sort((a,b)=>nodes[a].name.localeCompare(nodes[b].name));
  const section=(label:string,names:string[])=>names.length>0&&<div className="ai-audit-section"><h3>{label}</h3><div className="ai-audit-grid">{names.map(id=>{
      const rows=grouped.get(id)!.slice().sort((a,b)=>nodes[partnerId(a)].name.localeCompare(nodes[partnerId(b)].name)||Number(b.kind==='equity')-Number(a.kind==='equity'));
      const summary=[...new Set(rows.map(r=>nodes[partnerId(r)].name))];
      return <details className="ai-audit-card" key={`${mode}-${id}`} open={term&&ids.length===1?true:undefined}><summary><span className="ai-audit-name"><strong>{nodes[id].name}</strong><small>{summary.length} {summary.length===1?(lab?'backer':'company'):(lab?'backers':'companies')}</small></span><span className="ai-audit-chip-summary">{summary.join(' · ')}</span></summary>
        <div className="ai-audit-rows">{rows.map(r=><article key={r.id} className="ai-audit-row"><div className="ai-audit-tag">{labelFor(r)}</div><h4>{nodes[partnerId(r)].name} · {r.label}</h4>{sponsor(r)&&<div className="ai-audit-vehicle">Via {sponsor(r)}</div>}<p>{r.detail}</p>{citations(r.refs)}</article>)}</div>
      </details>;
    })}</div></div>;
  const edges=new Set(confirmed.map(key));
  return <section className="ai-audit" aria-label="Investor index">
    <header className="ai-audit-intro"><h3>Who backed which AI labs?</h3><p>{edges.size} sourced relationships across {new Set(confirmed.map(r=>r.to)).size} companies, including CoreWeave. For internal teams and acquired labs, see Company-owned labs. A confirmed investment is not proof the investor still holds all its shares.</p></header>
    <div className="ai-view-tabs" role="group" aria-label="Index grouping"><Button selected={!lab} aria-pressed={!lab} onClick={()=>setMode('byInvestor')}>By investor</Button><Button selected={lab} aria-pressed={lab} onClick={()=>setMode('byLab')}>By lab</Button></div>
    <div className="ai-audit-search"><TextField label="Search investor or lab" value={query} onChange={setQuery}/>{query&&<Button onClick={()=>setQuery('')}>Clear search</Button>}</div>
    {term&&<Caption><span role="status">{ids.length} {ids.length===1?'match':'matches'}{ids.length===0?'. Try Google, NVIDIA, or Mistral.':''}</span></Caption>}
    {lab?section('Labs and infrastructure',ids):<>{section('Companies and corporate venture arms',ids.filter(id=>!firms.has(id)))}{section('Investment firms and other holders',ids.filter(id=>firms.has(id)))}</>}
    <details className="ai-reading-key ai-audit-leads"><summary>Reported, pending, or not equity</summary><div className="ai-deals">{[...auditLeads,...moreLabLeads].map(r=><article key={r.names} className="ai-deal"><div className="ai-deal-head"><span>{r.status}</span><h3>{r.names}</h3></div><p>{r.detail}</p>{citations(r.refs)}</article>)}</div></details>
    <Caption>Selected strategic deals, not a complete shareholder register. Snapshot dates, instruments, investment vehicles and sources are listed under each backer.</Caption>
  </section>;
}
