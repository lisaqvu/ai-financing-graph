import {nodes,source} from './data';
import type {Relation} from './network';

const add=(id:string,label:string,url:string)=>{source[id]={label,url};};
add('antissuer','Anthropic announcement: placement closed','https://www.anthropic.com/news/ipo-close');
add('antalloc','Placement allocations and filing reconciliation','https://compute-monitor.com/deals/anthropic-placement');
add('anth','Anthropic announcement: closed Series H','https://www.anthropic.com/news/series-h');
add('oafoundation','OpenAI: ownership at 2025 recapitalization','https://openai.com/our-structure/');
add('oafirst','Reuters: reported November first close','https://www.streetinsider.com/Reuters/OpenAI+gets+%2411+billion+funding+at+%241.25+trillion+valuation%2C+source+says/27307823.html');
add('oahistory','Reuters: October 2024 convertible financing','https://www.reuters.com/technology/artificial-intelligence/openai-closes-66-billion-funding-haul-valuation-157-billion-with-investment-2024-10-02/');
add('oapai','March 2026 round closing and second tranche report','https://www.marketscreener.com/news/openai-l-l-c-announced-that-it-has-received-122-billion-in-funding-from-a-group-of-investors-ce7e51dfdb8cf421');
add('mgxi','MGX investment announcements','https://www.mgx.ae/news-insights');
add('dtfund','Deutsche Telekom: €100M invested in Mistral','https://www.telekom.com/en/newsroom/latest-updates/media-information/2026/11/deutsche-telekom-advances-sovereign-ai-in-germany');
add('dtcap','Deutsche Telekom market cap at the Dec 17 close','https://stockanalysis.com/quote/etr/DTE/market-cap/');
add('dtfx','Dec 17 ECB euro reference rate','https://eur-lex.europa.eu/eli/C/2026/6428/oj/eng');
add('ciscoseries','Cohere transaction counsel: closed Series D','https://www.osler.com/en/about-us/representative-work/cohere-2/');
add('avcap','Broadcom Dec 17 market cap','https://stockanalysis.com/stocks/avgo/market-cap/');
add('caps2','Dec 17 market caps: Micron and Cisco','https://stockanaliz.com/stock-market-today/');
add('tsmmark','TSMC ADR-implied market cap','https://companiesmarketcap.com/tsmc/marketcap/');
add('tsmquote','TSMC ADR price and equivalent share count','https://www.cnbc.com/quotes/TSM');
add('nowcap','ServiceNow Dec 17 market cap','https://juststockquotes.com/stocks/NOW');
add('dslegal','Lead investors’ counsel on the closed seed','https://www.fenwick.com/insights/experience/fenwick-represents-radical-ventures-and-khosla-ventures-discovery-loops-12b');

const node=(id:string,name:string,b:number|null,basis:string,refs:string[],short?:string,display?:string)=>{nodes[id]={name,b,x:0,y:0,kind:b===null?'unknown':'public',basis,refs,short,display};};
node('broadcom','Broadcom',1860,'Approximate market cap at the Dec 17, 2026 U.S. close.',['avcap']);
node('micron','Micron Technology',950.7,'Approximate market cap at the Dec 17, 2026 U.S. close.',['caps2'],'Micron');
node('tsmc','TSMC',1851,'Market-data estimate implied by the U.S. ADR close of $357.07 on Dec 17, 2026 and roughly 5.19B ADR-equivalent shares. Local-market capitalization can differ. The Anthropic buyer was subsidiary TSMC Partners, Ltd.',['tsmmark','tsmquote','antclose']);
node('cisco','Cisco',490.4,'Approximate market cap at the Dec 17, 2026 U.S. close.',['caps2']);
node('servicenow','ServiceNow',78.8,'Approximate market cap at the Dec 17, 2026 U.S. close.',['nowcap']);
node('telekom','Deutsche Telekom',139.082335,'Approximate Dec 17, 2026 Xetra market cap of €129.85B × $1.0711 per euro. The Mistral investment was made by its strategic arm, T.Capital.',['dtcap','dtfx','dtfund'],'Telekom','€129.85B');
node('oaf','OpenAI Foundation',null,'The nonprofit is distinct from OpenAI Group. The disclosed value of its equity interest at the Oct 2025 recapitalization is not a valuation of the Foundation.',['oafoundation'],'OA Foundation');
node('a16z','Andreessen Horowitz',null,'No comparable firm valuation is plotted. Fund size and assets under management are not the firm’s valuation.',['oaround','tmlseed'],'a16z');
node('mgx','MGX',null,'No comparable firm valuation is plotted. Commitments to an MGX-managed fund are not the firm’s valuation.',['mgxi']);
node('sequoia','Sequoia Capital',null,'No comparable firm valuation is plotted. Fund size is not a firm valuation.',['anth','oaround'],'Sequoia');
node('radical','Radical Ventures',null,'No comparable firm valuation is plotted. Fund size is not a firm valuation.',['dslegal'],'Radical');
node('khosla','Khosla Ventures',null,'No comparable firm valuation is plotted. Fund size is not a firm valuation.',['dslegal'],'Khosla');
node('lightspeed','Lightspeed Venture Partners',null,'No comparable firm valuation is plotted. Fund size is not a firm valuation.',['ds','anth','mistral'],'Lightspeed');

export const investment=(id:string,from:string,to:string,label:string,detail:string,refs:string[],bend=0):Relation=>({id,from,to,kind:'investment',label,detail,refs,bend});
const ipo=(id:string,from:string,amount:string,shares:string,extra='')=>investment(id,from,'anthropic',`${amount} IPO placement`,`On Nov 20, 2026 Anthropic completed a seven-buyer private placement alongside its IPO. The final prospectus allocated ${shares} nonvoting Class N shares at $83 per share (${amount}) to ${from==='tsmc'?'TSMC Partners, Ltd.':from==='amd'?'Advanced Micro Devices, Inc.':nodes[from].name}. ${extra} This allocation is not the investor’s verified total ownership. The closing filing confirms each buyer and the aggregate issuance, not a new buyer-by-buyer table.`,['antclose','ant','antalloc']);
export const issuedCore:Relation[]=[
  ipo('ms-a','microsoft','$1B','12,048,192'),ipo('nv-a','nvidia','$10B','120,481,927'),
  ipo('amd-a','amd','$2.5B','30,120,481','This applies toward AMD’s earlier up-to-$5B investment commitment, not on top of it.'),
  ipo('avgo-a','broadcom','$1B','12,048,192'),ipo('mu-a','micron','$1B','12,048,192'),ipo('tsm-a','tsmc','$500M','6,024,096'),
  investment('sequoia-a','sequoia','anthropic','Series H lead','Anthropic named Sequoia a lead investor in the completed $65B Series H, announced May 28, 2026. Its individual check and total stake were not disclosed.',['anth']),
  investment('mgx-a','mgx','anthropic','Series G and H participation','MGX says it co-led Anthropic’s February 2026 Series G. Anthropic also named MGX a significant investor in its completed May 2026 Series H. Its check sizes and total stake were not disclosed.',['mgxi','anth']),
  investment('lsp-a','lightspeed','anthropic','Series H participation','Anthropic named Lightspeed Venture Partners a significant investor in the completed $65B Series H on May 28, 2026. Its individual check and stake were not disclosed.',['anth']),
  investment('a16z-o','a16z','openai','March 2026 co-lead','OpenAI named Andreessen Horowitz a co-lead in the March 31, 2026 round of $122B in committed capital. Reporting identified a16z as a second-tranche co-lead in the capital already received. Its check and ownership percentage were not disclosed.',['oaround','oapai']),
  investment('mgx-o','mgx','openai','March 2026 co-lead','OpenAI named MGX a co-lead in its March 31, 2026 round. Reporting identifies MGX among second-tranche co-leads in capital already received. Reuters separately reported MGX participated in the November 2026 first close, not that the full November round closed. No individual check or total percentage was disclosed.',['oaround','oapai','oafirst']),
  investment('sequoia-o','sequoia','openai','March 2026 participation','OpenAI named Sequoia among the significant participants in its March 31, 2026 round, and transaction reporting names it among the investors in the tranche already received. Its check and total stake were not disclosed. The $122B figure was the full round’s committed capital.',['oaround','oapai']),
  investment('radical-d','radical','discovery','Seed co-lead','Discovery Loop and the investors’ counsel named Radical Ventures as one of the leads in the closed $1.2B seed, announced Dec 2, 2026. Its check and stake were not disclosed.',['ds','dslegal']),
  investment('khosla-d','khosla','discovery','Seed co-lead','Discovery Loop and the investors’ counsel named Khosla Ventures as one of the leads in the closed $1.2B seed, announced Dec 2, 2026. Its check and stake were not disclosed.',['ds','dslegal']),
  investment('lsp-d','lightspeed','discovery','Seed participation','Discovery Loop named Lightspeed in the closed $1.2B seed, announced Dec 2, 2026. Its check and stake were not disclosed.',['ds']),
];
export const historicalEquity:Relation={id:'oaf-o',from:'oaf',to:'openai',kind:'equity',pct:26,label:'26% · 2025',detail:'OpenAI disclosed a 26% equity stake for its nonprofit Foundation at the Oct 28, 2025 recapitalization. This is a historical equity stake, excluding a separate contingent warrant, not the Foundation’s updated ownership percentage or a cash investment.',refs:['oafoundation'],labelOffset:[2,-10]};
export const issuedLabs:Relation[]=[
  investment('dt-m','telekom','mistral','€100M Series D investment','Deutsche Telekom confirmed on Nov 19, 2026 that its T.Capital Tech Fund had invested €100M in Mistral’s Series D. No stake was disclosed. A future commercial partnership was described separately, not as a contracted sale.',['dtfund']),
  investment('a16z-m','a16z','mistral','Series D participation','Mistral named a16z as a returning investor in the completed Sept 8, 2026 Series D. Its individual check and total stake were not disclosed.',['mistral']),
  investment('lsp-m','lightspeed','mistral','Series D participation','Mistral named Lightspeed as a returning investor in the completed Sept 8, 2026 Series D. Its check and stake were not disclosed.',['mistral']),
  investment('cisco-t','cisco','thinking','Seed participation','A company spokesperson named Cisco in Thinking Machines Lab’s closed July 2025 seed. The company did not disclose Cisco’s check or stake.',['tmlseed']),
  investment('now-t','servicenow','thinking','Seed participation','A company spokesperson named ServiceNow in Thinking Machines Lab’s closed July 2025 seed. The company did not disclose ServiceNow’s check or stake.',['tmlseed']),
  investment('a16z-t','a16z','thinking','Seed lead','Thinking Machines Lab confirmed Andreessen Horowitz led the closed July 2025 seed round. The $2B is the entire round, not its check. Its stake was not disclosed.',['tmlseed']),
  investment('a16z-bfl','a16z','bfl','Returning Series B investor','Black Forest Labs named a16z among existing partners in its Dec 1, 2025 Series B announcement. Its check and ownership percentage were not disclosed.',['bfl']),
  investment('cisco-c','cisco','cohere','Series D participation','Cohere’s transaction counsel confirmed Cisco invested in the closed July 2024 Series D. Its check and stake were not disclosed.',['ciscoseries']),
  investment('radical-c','radical','cohere','August 2025 round lead','Cohere named Radical Ventures a lead investor in its announced $500M August 2025 funding. Its check and stake were not disclosed.',['cohereaug']),
];
add('cohereaug','Cohere August 2025 financing announcement','https://cohere.com/blog/august-2025-funding-round');
