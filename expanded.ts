import {nodes,source} from './data';
import type {Relation} from './network';

const ref=(id:string,label:string,url:string)=>{source[id]={label,url};};
ref('dm2023','Google DeepMind: 2023 merger of teams','https://deepmind.google/blog/announcing-google-deepmind/');
ref('dmabout','Google DeepMind: about the lab','https://deepmind.google/about/');
ref('dmregister','UK register: DeepMind Technologies Ltd.','https://find-and-update.company-information.service.gov.uk/company/07386350/persons-with-significant-control');
ref('dmacquired','BBC: Google’s 2014 DeepMind acquisition','https://www.bbc.com/news/technology-25908379');
ref('metalabs','The Verge: how Meta arranged its AI division','https://www.theverge.com/ai-artificial-intelligence/767746/meta-ai-superintelligence-lab-departures-scale-zuckerberg-memo');
ref('metamuse','Meta: Muse research and models','https://ai.meta.com/research/');
ref('metafair','Meta: Fundamental AI Research','https://ai.meta.com/blog/fair-10-year-anniversary-open-science-meta/');
ref('maiteam','Microsoft: MAI Superintelligence Team','https://microsoft.ai/news/towards-humanist-superintelligence/');
ref('amznnova','Amazon AGI: Nova 2 research','https://www.amazon.science/publications/amazon-nova-2-multimodal-reasoning-and-generation-models');
ref('amznsf','GeekWire: Amazon confirms SF closure and continuing model work','https://www.geekwire.com/2026/amazon-confirms-its-closing-key-ai-site-in-san-francisco-but-says-work-on-its-top-models-continues/');
ref('qwenorg','Qwen: research team','https://qwenlm.github.io/about/');
ref('aliyunq','Alibaba: Qwen model family','https://www.alibabagroup.com/en-US/ai-governance/qwen');
ref('seedresearch','ByteDance Seed: research and releases','https://seed.bytedance.com/en/research');
ref('appleml','Apple: machine learning research','https://machinelearning.apple.com/');
ref('ibmgranite','IBM Research: Granite and its model-building team','https://research.ibm.com/blog/research-annual-letter-2024');
ref('spcxmergers','SpaceX September 2026 SEC filing: completed acquisitions','https://www.sec.gov/Archives/edgar/data/1181412/000162828026066880/R10.htm');
ref('spcxai','SpaceX prospectus: the AI segment and Grok','https://www.sec.gov/Archives/edgar/data/1181412/000162828026042639/spaceexplorationtechnologi.htm');
ref('amdworldclose','AMD: World Labs acquisition completed','https://ir.amd.com/news-events/press-releases/detail/1306/amd-completes-acquisition-of-world-labs');
ref('amdworld8k','AMD SEC filing: all equity acquired on Nov 13','https://ir.amd.com/financial-information/sec-filings/content/0001193125-26-462340/d105780d8ka.htm');
ref('worldissuer','World Labs: February 2026 funding','https://worldlabs.ai/blog/funding-2026');
ref('worldadsk','Autodesk: its $200M investment','https://adsknews.autodesk.com/en/news/autodesk-invests-in-world-labs/');
ref('worldpress','Reuters: no disclosed 2026 valuation','https://www.reuters.com/business/ai-pioneer-fei-fei-lis-world-labs-raises-1-billion-funding-2026-02-18/');
ref('moonsec','Alibaba SEC filing: fiscal 2024 Moonshot stake','https://www.sec.gov/Archives/edgar/data/1577552/000119312526231755/R75.htm');
ref('moonreuters','Reuters: Moonshot and its investors','https://www.reuters.com/5f374b32b07b/world/asia-pacific/chinese-ai-firm-moonshot-files-confidentially-hong-kong-ipo-sources-say-2026-09-03/');
ref('moonbb','Bloomberg via The Japan Times: October 2026 financing','https://www.japantimes.co.jp/business/2026/10/06/moonshot-ai-ipo-plans/');
ref('deepjuly','Reuters: July 2026 investor filings','https://www.reuters.com/world/asia-pacific/chinese-filing-implies-deepseek-valuation-around-52-billion-2026-07-16/');
ref('deepdec','Reuters via Investing.com: later round and IPO target','https://www.investing.com/news/stock-market-news/exclusivedeepseek-weighs-250-billion-ipo-valuation-filing-by-early-february-people-say-5078482');
ref('deepvehicles','Yicai: November registry changes and indirect holders','https://www.yicaiglobal.com/news/chinas-deepseek-adds-multiple-industrial-financial-investors-in-new-fundraiser');
ref('hkailabs','HKEX: MiniMax and Zhipu public listings','https://www.hkexgroup.com/Media-Centre/Insight/Insight/2026/Johnson-Chui/AI-IPOs-Drive-a-Strong-Start-to-2026?sc_lang=en');

ref('desertseed','Desert Ant Labs: December 2026 seed round','https://desertant.com/blog/21m-seed-round');

type CompanyLab={id:string;parent:string;name:string;tag:string;why:string;detail:string;refs:string[]};
export const companyLabs:CompanyLab[]=[
  {id:'deepmind',parent:'Alphabet / Google',name:'Google DeepMind',tag:'Combined research unit',why:'Gemini and AI research',detail:'Google acquired the original DeepMind in 2014, then combined it with Google Brain in April 2023 to form the broader Google DeepMind research unit. A UK register entry for DeepMind Technologies Ltd. covers that legal entity, not the whole combined lab. No separate lab stake or valuation is plotted.',refs:['dm2023','dmabout','dmacquired','dmregister']},
  {id:'meta-ai',parent:'Meta',name:'Meta Superintelligence Labs',tag:'Internal AI division',why:'Muse models and AI research',detail:'Meta organized its internal AI work under Meta Superintelligence Labs. The division includes distinct teams; Meta also publishes fundamental research under FAIR. The company’s Muse research is not a separately valued investment.',refs:['metalabs','metamuse','metafair']},
  {id:'mai',parent:'Microsoft',name:'Microsoft AI / MAI',tag:'Internal AI organization',why:'In-house model development',detail:'Microsoft formed its MAI Superintelligence Team inside Microsoft AI. Its own model research is separate from Microsoft’s external investment in OpenAI.',refs:['maiteam']},
  {id:'amazon-agi',parent:'Amazon',name:'Amazon AGI / Nova team',tag:'Internal model team',why:'Nova foundation models',detail:'Amazon Artificial General Intelligence developed Nova 2. Amazon said model work would continue after it confirmed the closure of its separate San Francisco AGI site in July 2026. This entry refers to the broader model team, not the closed site.',refs:['amznnova','amznsf']},
  {id:'qwen',parent:'Alibaba',name:'Qwen team',tag:'Internal model team',why:'Qwen language and multimodal models',detail:'Alibaba develops Qwen in-house. That team is separate from Alibaba’s historical minority investment in Moonshot AI, which is shown in the investor index.',refs:['qwenorg','aliyunq','moonsec']},
  {id:'seed',parent:'ByteDance',name:'ByteDance Seed',tag:'Internal research team',why:'Seed models for language, media and 3D',detail:'ByteDance Seed publishes foundation-model research and releases across language, images, audio, video and 3D. The entry refers to the research team, not a separate financing entity.',refs:['seedresearch']},
  {id:'apple-ml',parent:'Apple',name:'Apple Machine Learning Research',tag:'Internal research program',why:'Machine learning and on-device AI research',detail:'Apple publishes research through Apple Machine Learning Research. This is a research program, not a separately financed company or a claim that Apple matches independent frontier labs in scale.',refs:['appleml']},
  {id:'ibm-research',parent:'IBM',name:'IBM Research / Granite team',tag:'Internal research organization',why:'Granite models for enterprise AI',detail:'IBM Research identifies its Data and Model Factory as the team that designed and trained Granite 3.0 models. The organization and model team have no separately plotted stake or valuation.',refs:['ibmgranite']},
];
export const acquiredLabs:CompanyLab[]=[
  {id:'amd-worldlabs',parent:'AMD',name:'World Labs',tag:'Wholly owned subsidiary',why:'Marble and spatial models',detail:'AMD closed its acquisition of all World Labs equity on Nov 13, 2026 (100%). AMD’s filings give an approximately $8.2B announced purchase price in stock, not a current standalone lab valuation. The investor index lists prior World Labs funding separately.',refs:['amdworld8k','amdworldclose']},
  {id:'xai',parent:'SpaceX',name:'xAI',tag:'Wholly owned subsidiary',why:'Grok and AI infrastructure',detail:'SpaceX says the February 2, 2026 merger closed and X.AI Holdings became its wholly owned subsidiary (100%). This is ownership of the acquired company, not an ownership percentage for an internal team. SpaceX’s market cap is not an xAI valuation.',refs:['spcxmergers','spcxai']},
];

export const moreLabIds=['deepseek','moonshot','desertant'];
const privateLab=(id:string,name:string,short:string,basis:string,refs:string[])=>{nodes[id]={name,short,b:null,kind:'unknown',x:0,y:0,basis,refs};};
privateLab('deepseek','DeepSeek','DeepSeek','Investor filings imply an equity value of about $52B for the June 2026 transaction, Reuters calculated in July. Reuters later reported a closed October round at over $90B and a separate $250B IPO target. The implied mark, reported later financing and IPO target are not used to size the circle.', ['deepjuly','deepdec']);
privateLab('moonshot','Moonshot AI','Moonshot AI','Developer of Kimi. Bloomberg reported an October 2026 private round closed at about $50B. The company did not confirm that valuation in the sources reviewed, so it is not used to size the circle.', ['moonbb','moonreuters']);
privateLab('worldlabs','World Labs','World Labs','AMD acquired all of World Labs on Nov 13, 2026. The preceding $1B February round was funding, not a valuation.', ['amdworld8k','worldissuer','worldpress']);
privateLab('desertant','Desert Ant Labs','Desert Ant','Builds specialized on-device models for audio, vision and text. The company announced a €21M seed round on Dec 21, 2026, co-led by Plural and Relentless. The €21M is the round total, not a valuation. No valuation was disclosed.', ['desertseed']);
const unpriced=(id:string,name:string,refs:string[],short?:string)=>{nodes[id]={name,short,b:null,x:0,y:0,kind:'unknown',basis:'No standalone valuation is plotted for this backer.',refs};};
unpriced('alibaba','Alibaba',['moonsec']);
unpriced('tencent','Tencent',['moonreuters','deepvehicles']);
unpriced('meituan','Meituan',['moonreuters']);
unpriced('chinamo','China Mobile',['moonreuters','deepvehicles']);
unpriced('anhui','Anhui Korrun',['deepjuly'],'Korrun');
unpriced('jiuan','Jiuan Medical',['deepjuly']);
unpriced('autodesk','Autodesk',['worldadsk']);
unpriced('sea','Sea Limited',['worldissuer']);
const desertBackers=[['plural','Plural','co-led'],['relentless','Relentless','co-led'],['speedinvest','Speedinvest','participated in'],['nphard','NP-Hard Ventures','participated in'],['tqventures','TQ Ventures','participated in'],['pointnine','Point Nine','participated in']] as const;
const desertGraphLabels:Record<string,string>={nphard:'NP-Hard',tqventures:'TQ'};
for(const [id,name] of desertBackers)unpriced(id,name,['desertseed'],desertGraphLabels[id]);
export const desertBackerIds=desertBackers.map(([id])=>id);
export const moreBackerIds=['alibaba','tencent','meituan','chinamo','anhui','jiuan','autodesk','sea',...desertBackerIds];
const invested=(from:string,to:string,label:string,detail:string,refs:string[],channel?:string):Relation=>({id:`more-${from}-${to}`,from,to,kind:'investment',label,detail,refs,channel});
export const moreLabRelations:Relation[]=[
  ...desertBackers.map(([id,name,role])=>invested(id,'desertant',role==='co-led'?'Seed co-lead':'Seed participation',`${name} ${role} Desert Ant Labs’ €21M seed round announced Dec 21, 2026. The company did not disclose individual checks or stakes.`,['desertseed'])),
  {id:'more-alibaba-moonshot',from:'alibaba',to:'moonshot',kind:'equity',pct:36,label:'36%',graphDate:'FY2024',labelOffset:[31,-12],detail:'Alibaba reported it invested $800M for approximately 36% equity interest in fiscal 2024. This is the percentage originally acquired, not a current holding; subsequent financing may have changed the denominator.',refs:['moonsec']},
  invested('tencent','moonshot','Prior investor','Reuters names Tencent among Moonshot’s investors as of its September 2026 report; no total stake was verified. The report does not establish Tencent’s participation in the October round.',['moonreuters']),
  invested('meituan','moonshot','May 2026 financing','A fundraising document seen by Reuters names Meituan in Moonshot’s May 2026 raise. Its total ownership was not disclosed.',['moonreuters']),
  invested('chinamo','moonshot','May 2026 financing','A fundraising document seen by Reuters names China Mobile in Moonshot’s May 2026 raise. Its total ownership was not disclosed.',['moonreuters']),
  invested('anhui','deepseek','Indirect stake through a fund','As reported by Reuters from a July 2026 investor filing, Korrun’s subsidiary invested RMB 40M through a Monolith-managed fund, for a 0.0114% indirect interest at that transaction. Its current stake after later rounds is not verified.',['deepjuly'],'Ningbo Purun / Monolith-managed fund'),
  invested('jiuan','deepseek','Indirect stake through a fund','As reported by Reuters from a July 2026 investor filing, Jiuan’s Hong Kong subsidiary invested RMB 750M through a vehicle for an approximately 0.21% indirect stake at that transaction. Its current stake after later rounds is not verified.',['deepjuly'],'Shixiang Capital vehicle'),
  invested('autodesk','worldlabs','$200M in February 2026','Autodesk and World Labs disclosed Autodesk’s $200M investment in the February 2026 round, before AMD bought all World Labs equity in November. Autodesk’s percentage at the financing was not disclosed.',['worldadsk','worldissuer','amdworld8k']),
  invested('amd','worldlabs','February 2026 funding','World Labs named AMD in its February 2026 funding, without a check size or percentage. AMD separately acquired all of World Labs in November.',['worldissuer','amdworld8k']),
  invested('nvidia','worldlabs','February 2026 funding','World Labs named NVIDIA in its February 2026 funding, before AMD acquired all World Labs equity in November. NVIDIA’s percentage at the financing was not disclosed.',['worldissuer','amdworld8k']),
  invested('sea','worldlabs','February 2026 funding','World Labs named Sea in its February 2026 funding, before AMD acquired all World Labs equity in November. Sea’s percentage at the financing was not disclosed.',['worldissuer','amdworld8k']),
];
export const moreLabLeads=[
 {names:'DeepSeek · later financing and indirect backers',status:'Reported; not company-confirmed',detail:'Reuters reported a closed October 2026 round that valued DeepSeek at over $90B. Yicai reported November registry changes for an investment vehicle with a 17.3% stake and linked investors including Tencent, CATL and several others. The vehicle’s percentage is not any single backer’s stake. A separate $250B IPO target is not a completed valuation.',refs:['deepdec','deepvehicles']},
 {names:'Moonshot AI · October financing',status:'Reported closed valuation',detail:'Bloomberg reported the October 2026 round closed at about $50B. The company did not confirm that figure in the sources reviewed; its prior named backers and Alibaba’s dated filing are kept separate.',refs:['moonbb','moonreuters','moonsec']},
 {names:'World Labs · valuation',status:'No 2026 valuation disclosed',detail:'The February round disclosed $1B raised, not a valuation. AMD later closed its purchase of all World Labs equity after announcing an approximately $8.2B stock purchase price. The acquisition price and February round size are not the same measure.',refs:['worldissuer','worldpress','amdworld8k']},
];
