import { deals, edges, nodes, source } from './data';
import { historicalEquity, issuedCore, issuedLabs } from './finance';
import { auditCorporate } from './audit';
import { moreLabIds,moreLabRelations } from './expanded';
const focusCoreIds=['anthropic','openai','discovery','coreweave'];
export const coreFocusIds=focusCoreIds;

export type Position = [number, number];
export type Relation = {id:string; from:string; to:string; label:string; kind:'equity'|'investment'|'commercial'|'context'; pct?:number; graphDate?:string; channel?:string; detail:string; refs:string[]; bend?:number; mobileBend?:number; labelOffset?:Position};
source.amdcap = {label:'AMD Dec 17 close and market cap',url:'https://www.marketbeat.com/stocks/NASDAQ/AMD/chart/'};
nodes.amd = {name:'AMD',b:840.05,x:0,y:0,kind:'public',basis:'MarketBeat reports a $840.05B market cap at the Dec 17, 2026 U.S. close ($507.18 per share).',refs:['amdcap']};
nodes.sbenergy = {name:'SB Energy',b:null,x:0,y:0,kind:'unknown',basis:'The data center guarantee names SB Energy entities. No verified company valuation is plotted here. The size of the guarantee is not a valuation.',refs:['nvguar']};

export const equity:Relation[] = edges.map((e,i)=>({id:`e${i}`,from:e.from,to:e.to,label:e.label,pct:e.pct,kind:'equity',detail:e.basis,refs:e.refs,labelOffset: i===4 ? [0,-11] : i===0 || i===2 ? [-13,1] : [14,0],bend:i===2 ? 10 : 0}));
const other = (id:string,from:string,to:string,kind:Relation['kind'],label:string,deal:number,leg:number,bend=0,mobileBend=bend):Relation => ({id,from,to,kind,label,detail:deals[deal].legs[leg][1],refs:deals[deal].sources,bend,mobileBend});
export const coreOther:Relation[] = [
  other('d-seed','alphabet','discovery','investment','Seed participation',0,0,-14,-19),
  other('d-cloud','discovery','alphabet','commercial','Reported Google cloud deal',0,1,-14,-23),
  other('a-aws','anthropic','amazon','commercial','AWS minimum spend',1,1,36,26),
  other('a-gcp','anthropic','alphabet','commercial','Google Cloud minimum spend',1,1,-37,-32),
  other('a-azure','anthropic','microsoft','commercial','Azure minimum spend',1,1,-24,23),
  ...issuedCore,
  ...auditCorporate.filter(r=>focusCoreIds.includes(r.to)),
  other('o-azure','openai','microsoft','commercial','Azure and revenue share',2,1,35,-35),
  other('aws-o','amazon','openai','investment','Funded equity; undisclosed %',3,0,103,129),
  other('o-aws','openai','amazon','commercial','AWS purchase commitment',3,1,103,129),
  {id:'nv-o',from:'nvidia',to:'openai',kind:'investment',label:'Round participation; $30B funding not verified',detail:'OpenAI named NVIDIA as an anchor in its March 31, 2026 close. Transaction reporting names NVIDIA among participants in a tranche already received, but its own funded amount and ownership percentage were not verified. The $30B announced in February was its commitment, not a verified paid total. The abandoned 2025 letter of intent for up to $100B is not additive.',refs:['oaround','oapai','oafeb','nvrepi'],bend:-21,mobileBend:-29},
  other('nv-sb','nvidia','sbenergy','commercial','Contingent credit guarantee',4,1,110,-45),
  other('o-nv','openai','nvidia','commercial','Hardware deployment plan',4,2,-28,-29),
  other('nv-cw','nvidia','coreweave','commercial','Capacity backstop order',5,0,-30,-32),
  other('cw-nv','coreweave','nvidia','commercial','GPU supply',5,1,-35,-36),
  other('cw-o','coreweave','openai','commercial','Shares issued under cloud contract',6,0,-25,24),
  other('o-cw','openai','coreweave','commercial','Compute purchase commitment',6,1,-26,25),
  other('amd-o','amd','openai','commercial','Conditional AMD warrant',7,0,-24,-28),
  other('o-amd','openai','amd','commercial','Initial GPU purchase commitment',7,1,-24,-28),
];

export const coreDesktop:Record<string,Position> = {
  amazon:[76,70],alphabet:[261,70],discovery:[454,70],softbank:[683,70],anthropic:[159,216],microsoft:[368,215],openai:[579,214],nvidia:[113,362],coreweave:[349,362],sbenergy:[531,365],amd:[694,364],
};
export const coreMobile:Record<string,Position> = {
  amazon:[51,44],alphabet:[160,44],discovery:[270,44],anthropic:[99,192],microsoft:[252,193],softbank:[46,332],openai:[165,329],amd:[270,330],nvidia:[48,462],coreweave:[164,462],sbenergy:[267,462],
};

export { historicalEquity };
import {labIds as baseLabIds,labRelations as baseLabs} from './smaller';
export const labIds=[...baseLabIds,...moreLabIds];
export const labRelations=[...baseLabs,...issuedLabs,...auditCorporate.filter(r=>!focusCoreIds.includes(r.to)),...moreLabRelations.filter(r=>r.to!=='worldlabs')];
export const acquiredLabFundings=moreLabRelations.filter(r=>r.to==='worldlabs');
export function focusLayout(mobile:boolean,target:string,visible:Relation[]) {
  const ids=[...new Set(visible.flatMap(r=>[r.from,r.to]).filter(id=>id!==target))];
  const xy:Record<string,Position>={};
  const w=mobile?324:780;
  const n=ids.length;
  const centerY=mobile?(n>8?250:n>3?183:166):(n>1?210:170);
  const row=(y:number,count:number)=>Array.from({length:count},(_,j)=>[w*(j+.5)/count,y] as Position);
  const sides=(y:number,count:number)=>Array.from({length:count},(_,j)=>[j===0?51:w-51,y] as Position);
  let slots:Position[];
  if(mobile&&n>8){
    slots=[...row(44,3),...sides(145,2),...sides(237,Math.min(2,n-8)),...sides(340,2),...row(444,Math.min(3,n-7))];
  }else if(mobile&&n>3){
    slots=[...row(44,Math.min(3,n)),...sides(166,Math.max(0,n-6)),...row(309,Math.min(3,n-3))];
  }else if(!mobile&&n>6){
    slots=[...row(49,Math.min(5,Math.ceil(n/2))),...sides(168,Math.max(0,n-10)),...row(375,Math.min(5,Math.floor(n/2)))];
  }else{
    slots=row(49,n);
  }
  ids.forEach((id,i)=>{xy[id]=slots[i]??[w/2,532+(i-slots.length)*105];});
  xy[target]=[w/2,centerY];
  return {xy,w,h:Math.max(...Object.values(xy).map(p=>p[1]))+80};
}
