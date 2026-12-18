import React from 'react';
import {Caption} from './ui';
import {acquiredLabs, companyLabs} from './expanded';
import {citations} from './KnowledgeGraph';

export function CompanyLabs(){
  const rows=(items:typeof companyLabs,firstOpen=false)=><div className="ai-owned-list">{items.map((lab,i)=><details key={lab.id} className="ai-owned-row" open={firstOpen&&i===0?true:undefined}>
    <summary>
      <span className="ai-owned-parent"><span>Company</span><strong>{lab.parent}</strong></span>
      <span className="ai-owned-arrow" aria-hidden="true">→</span>
      <span className="ai-owned-lab"><span>{lab.tag}</span><strong>{lab.name}</strong><small>{lab.why}</small></span>
      <span className="ai-owned-caret" aria-hidden="true"/>
    </summary>
    <div className="ai-owned-detail"><p>{lab.detail}</p>{citations(lab.refs)}</div>
  </details>)}</div>;
  return <section className="ai-owned" aria-label="Company-owned labs">
    <header className="ai-owned-intro"><h3>Which companies build AI in-house?</h3><p>Follow a company to its lab, then open the row for details and sources. These links show company structure, not outside investments.</p></header>
    <div className="ai-owned-group"><h4>In-house research and model teams</h4>{rows(companyLabs,true)}</div>
    <div className="ai-owned-group"><h4>Acquired companies</h4>{rows(acquiredLabs)}</div>
    <Caption>Selected labs and teams. A parent company’s market cap is not a lab valuation. Internal teams do not get a share percentage. Acquisition percentages are shown only where the filings support them.</Caption>
  </section>;
}
