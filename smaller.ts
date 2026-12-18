import {nodes,source} from './data';
import type {Relation} from './network';

const add = (id:string,label:string,url:string)=>{source[id]={label,url};};
add('mistral','Mistral Series D announcement','https://mistral.ai/news/mistral-makes-sovereign-open-weight-ai-to-frontier/');
add('mfx','Sept 8 euro reference rate','https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ%3AC_202604602');
add('asmlstake','ASML annual filing, equity investments','https://www.sec.gov/Archives/edgar/data/937966/000162828026011378/R21.htm');
add('asmlai','ASML strategic partnership','https://investor.asml.com/news-releases/news-release-details/asml-mistral-ai-enter-strategic-partnership');
add('samsungai','Samsung semiconductor partnership','https://news.samsung.com/global/samsung-and-mistral-ai-announce-strategic-partnership-for-intelligence-driven-semiconductor-infrastructure');
add('mistralnv','Mistral Compute announcement','https://mistral.ai/news/mistral-compute/');
add('mistralms','UK CMA decision on Microsoft and Mistral','https://assets.publishing.service.gov.uk/media/664c6cfd993111924d9d389f/Full_text_decision.pdf');
add('mistralazure','Microsoft Azure announcement','https://azure.microsoft.com/en-us/blog/microsoft-and-mistral-ai-announce-new-partnership-to-accelerate-ai-innovation-and-introduce-mistral-large-first-on-azure/');
add('asmlcap','ASML Dec 17 market cap','https://companiesmarketcap.com/asml/marketcap/');
add('samsungcap','Korean listed common shares, Dec 17 close','https://aikstockdata.com/s/005930');
add('samsungfx','Dec 17 Seoul USD/KRW close','https://www.news1.kr/finance/market-exr/6390544');
add('crmc','Salesforce closing quote and market cap','https://www.fool.com/quote/nyse/crm/');
add('tmlseed','TechCrunch, seed valuation from a company spokesperson','https://techcrunch.com/2025/07/15/mira-muratis-thinking-machines-lab-is-worth-12b-in-seed-round/');
add('tmlpress','TechCrunch, Dec 17 fundraising status','https://techcrunch.com/2026/12/17/thinking-machines-launches-its-real-time-ai-model-in-limited-preview-about-seven-months-after-first-showing-it/');
add('tmlnv','Thinking Machines and NVIDIA partnership','https://thinkingmachines.ai/news/nvidia-partnership/');
add('tmlgcp','Google Cloud compute agreement','https://www.googlecloudpresscorner.com/2026-04-22-Thinking-Machines-Expands-Use-of-Google-Cloud-AI-Hypercomputer');
add('bfl','Black Forest Labs Series B announcement','https://bfl.ai/blog/our-300m-series-b');
add('cohere','Cohere September 2025 round close','https://cohere.com/blog/september-2025-funding-round');
add('cohereE','Cohere Series E initial close and target','https://www.prnewswire.com/news-releases/cohere-announces-series-e-fundraise-targeting-cad-7-billion-to-meet-surging-global-demand-for-secure-sovereign-ai-302924051.html');
add('cohereAmd','AMD and Cohere partnership','https://newsroom.amd.com/news/amd-and-cohere-expand-global-ai-collaboration-to-p/');
add('ssinv','NVIDIA announcement on Safe Superintelligence','https://nvidianews.nvidia.com/news/ilya-sutskevers-safe-superintelligence-inc-and-nvidia-announce-long-term-strategic-partnership');
add('ssigcp','Reuters on investment and confirmed Google Cloud tie','https://www.reuters.com/technology/artificial-intelligence/alphabet-nvidia-invest-openai-co-founder-sutskevers-ssi-source-says-2025-04-12/');

const node=(id:string,name:string,b:number|null,kind:'public'|'private'|'unknown',basis:string,refs:string[],short?:string,display?:string)=>{nodes[id]={name,b,x:0,y:0,kind,basis,refs,short,display};};
node('mistral','Mistral AI',24.3894,'private','More than €21B post-money at the completed €3B Series D announced Sept 8, 2026. At the Sept 8 official rate ($1.1614 per euro), that is more than approximately $24.4B. Circle size uses the lower bound.',['mistral','mfx'],undefined,'>€21B');
node('thinking','Thinking Machines Lab',12,'private','A company spokesperson confirmed a $12B valuation at the $2B seed close in July 2025. The roughly $40B figure in Dec 2026 reporting is a fundraising target, not a confirmed close.',['tmlseed','tmlpress'],'Thinking Machines');
node('bfl','Black Forest Labs',3.25,'private','Private post-money valuation at the $300M Series B announced Dec 1, 2025.',['bfl']);
node('cohere','Cohere',7,'private','About $7B at the Sept 24, 2025 funding close. The Oct 29, 2026 Series E had an initial close, but CAD 35.7B refers to the valuation if its up-to-CAD 7B funding target is met. It is not the confirmed value at the initial close.',['cohere','cohereE'],undefined,'~$7B');
node('ssi','Safe Superintelligence',null,'unknown','No verified company valuation is plotted here. NVIDIA confirmed a new investment and a hardware partnership in July 2026, without disclosing an amount or stake.',['ssinv','ssigcp'],'Safe Superintelligence');
node('asml','ASML',538.12,'public','$538.12B market cap reported for Dec 17, 2026.',['asmlcap']);
node('samsung','Samsung Electronics',778.17,'public','Approximate listed common-share market cap at the Dec 17, 2026 Korea Exchange close: KRW 1,046.48T divided by the Seoul close of KRW 1,344.8 per U.S. dollar. Excludes separate preferred shares.',['samsungcap','samsungfx'],'Samsung');
node('salesforce','Salesforce',126.76,'public','Market cap based on publicly traded shares at the Dec 17, 2026 U.S. close. The links refer to investments by Salesforce Ventures.',['crmc']);

export const labIds=['mistral','thinking','bfl','cohere','ssi'];
const rel=(id:string,from:string,to:string,kind:Relation['kind'],label:string,detail:string,refs:string[],bend=28,pct?:number):Relation=>({id,from,to,kind,label,detail,refs,bend,pct});
export const labRelations:Relation[]=[
  {...rel('asml-m','asml','mistral','equity','11.1% · 2025','ASML reported 11.1% of Mistral AI on a fully diluted basis as of Dec 31, 2025, after a €1.3B investment. Mistral confirmed ASML participated again in Sept 2026; this filed percentage is not a post-Series D figure.',['asmlstake','mistral'],0,11.1),labelOffset:[29,1]},
  rel('m-asml','mistral','asml','commercial','Lithography partnership','In Sept 2025, ASML and Mistral announced a separate agreement to explore use of Mistral models in ASML products, R&D and operations. The arrow shows the model relationship; payments were not disclosed.',['asmlai']),
  rel('samsung-m','samsung','mistral','investment','Series D lead investor','Samsung Electronics led the completed €3B Series D announced Sept 8, 2026. Its own invested amount and stake were not disclosed in the round announcement.',['mistral']),
  rel('m-samsung','mistral','samsung','commercial','Semiconductor agreement','The Sept 2026 agreement covers integration of Mistral models and services in Samsung chip operations. The arrow indicates model supply, not cash. No price was disclosed.',['samsungai']),
  rel('nv-m','nvidia','mistral','investment','Series D participation','NVIDIA participated in Mistral\'s completed Sept 2026 Series D. The announcement did not disclose NVIDIA\'s stake.',['mistral']),
  rel('m-nv','mistral','nvidia','commercial','NVIDIA hardware for Mistral Compute','Mistral announced a computing infrastructure partnership using NVIDIA hardware on June 11, 2025. No price or paid amount was disclosed.',['mistralnv']),
  rel('crm-m','salesforce','mistral','investment','Salesforce Ventures participation','Salesforce Ventures participated in the completed Sept 2026 Series D. Its stake was not disclosed.',['mistral']),
  rel('ms-m','microsoft','mistral','commercial','Convertible financing','The UK CMA records Microsoft subscribing €15M of Mistral convertible bonds in 2024. The reported "less than 1%" was a hypothetical conversion outcome, not verified equity ownership.',['mistralms']),
  rel('m-ms','mistral','microsoft','commercial','Azure capacity and model distribution','The 2024 arrangement included a capacity commitment and model distribution. Microsoft confirmed Mistral Large became available on Azure in Feb 2024.',['mistralms','mistralazure']),
  rel('nv-t','nvidia','thinking','investment','Seed and later investment','NVIDIA participated in the July 2025 seed and was named as making an additional significant investment in the later partnership announcement. No later check size or ownership percentage was disclosed. Cisco and ServiceNow also participated in the seed.',['tmlseed','tmlnv']),
  rel('t-nv','thinking','nvidia','commercial','Vera Rubin deployment plan','The multi-year partnership targets at least 1 GW of NVIDIA Vera Rubin compute, starting in early 2027. That was a planned deployment, not installed capacity or a disclosed spend total.',['tmlnv']),
  rel('amd-t','amd','thinking','investment','Seed participation','AMD participated in the July 2025 seed. Its stake percentage was not disclosed.',['tmlseed']),
  rel('t-google','thinking','alphabet','commercial','Signed Google Cloud expansion','Google Cloud confirmed a signed infrastructure expansion on Apr 22, 2026, including NVIDIA GB300 systems, building on work since 2025. Google did not disclose a contract value.',['tmlgcp']),
  rel('crm-bfl','salesforce','bfl','investment','Salesforce Ventures co-led','Salesforce Ventures co-led the $300M Dec 2025 Series B with AMP. Canva and Figma Ventures participated. No investor percentages were disclosed.',['bfl']),
  rel('nv-bfl','nvidia','bfl','investment','Returning Series B investor','NVIDIA was a returning investor in the Dec 2025 Series B. Its stake was not disclosed.',['bfl']),
  rel('bfl-ms','bfl','microsoft','commercial','FLUX model integration','Black Forest Labs says Microsoft, Adobe, Canva and Meta build on its FLUX models. This arrow shows a product tie, not a disclosed payment or equity stake.',['bfl']),
  rel('amd-c','amd','cohere','investment','AMD Ventures participated','AMD Ventures participated in the Sept 2025 round. Its stake was not disclosed.',['cohere']),
  rel('c-amd','cohere','amd','commercial','Compute and model collaboration','The partners announced support for Cohere models on AMD Instinct and plans for AMD to integrate Cohere North internally. No price or payment was disclosed.',['cohereAmd']),
  rel('nv-c','nvidia','cohere','investment','Returning investor','NVIDIA participated in the Sept 2025 financing and returned in the Oct 2026 Series E. Its stake was not disclosed. The announced Series E target is not the amount confirmed raised.',['cohere','cohereE']),
  rel('crm-c','salesforce','cohere','investment','Salesforce Ventures participation','Salesforce Ventures participated in the Sept 2025 round. Its stake was not disclosed.',['cohere']),
  rel('nv-ssi','nvidia','ssi','investment','Confirmed investment','NVIDIA confirmed it made a new investment in July 2026. No official amount or stake percentage was given.',['ssinv']),
  rel('ssi-nv','ssi','nvidia','commercial','Long-term Vera Rubin partnership','NVIDIA announced plans for an order-of-magnitude compute expansion with Vera Rubin. That is a goal, not a disclosed spend or already installed capacity.',['ssinv']),
  rel('abc-ssi','alphabet','ssi','context','Reported investment','Reuters cited sources for Alphabet backing Safe Superintelligence in Apr 2025. It did not establish an ownership percentage.',['ssigcp']),
  rel('ssi-abc','ssi','alphabet','commercial','Google Cloud TPU supply','Google Cloud confirmed the TPU supply relationship in Apr 2025. This is separate from the reported Alphabet investment; the price was not disclosed.',['ssigcp']),
];
