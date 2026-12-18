import {nodes,source} from './data';
import type {Relation} from './network';

const ref=(id:string,label:string,url:string)=>{source[id]={label,url};};
ref('sapfund','SAP: direct investment announcement','https://news.sap.com/2023/07/generative-ai-investments-aleph-alpha-anthropic-cohere/');
ref('zoomfund','Anthropic: Zoom Ventures investment','https://www.anthropic.com/news/zoom-partnership-and-investment');
ref('skfund','SK Telecom: Anthropic investment','https://news.sktelecom.com/en/699');
ref('sklatest','NewsPim: Dec 2026 ratings report','https://global.newspim.com/news/view/20261218000864');
ref('salesant','Salesforce Ventures: investment history','https://salesforceventures.com/perspectives/behind-the-investment-anthropic/');
ref('nttant','NTTVC: Anthropic portfolio entry','https://nttvc.com/portfolio/anthropic/');
ref('nttstructure','NTTVC: fund structure','https://nttvc.com/fund-press/');
ref('coherec','Cohere: Series C investor list','https://cohere.com/blog/announcement');
ref('coherefounder','Cohere: Series E initial close','https://cohere.com/blog/who-gets-to-build-the-frontier-for-ai');
ref('aramcoc','Aramco Ventures: Cohere investment','https://aramcoventures.com/news/who-gets-to-build-the-frontier-for-ai/');
ref('sentco','SentinelOne: S Ventures investment','https://www.sentinelone.com/lp/s-ventures-cohere/');
ref('figmav','Figma: venture arm','https://www.figma.com/ventures/');
ref('seedtml','Cisco’s counsel: seed round participants','https://www.fenwick.com/insights/experience/fenwick-represents-cisco-in-thinking-machines-labs-2b-seed-funding');
ref('ciscom','Cisco Investments: Mistral portfolio','https://www.ciscoinvestments.com/portfolio/mistral-ai');
ref('mistral24','TechCrunch: closed Mistral Series B','https://techcrunch.com/2024/06/11/paris-based-ai-startup-mistral-ai-raises-640-million/');
ref('mistral23','TechCrunch: closed Mistral Series A','https://techcrunch.com/2023/12/11/mistral-ai-a-paris-based-openai-rival-closed-its-415-million-funding-round/');
ref('cmapart','CMA CGM: Mistral commercial partnership','https://www.cmacgm-group.com/en/news-media/cma-cgm-group-adopts-custom-designed-ai-solutions-mistral-ai');
ref('asmlq3','ASML Q3 2026 earnings call','https://investor.asml.com/static-files/40c56a6b-1460-4f69-9340-6a869560d24b');
ref('asmlrep','Techzine: reported Series D stake estimate','https://www.techzine.eu/news/applications/144205/asml-maintains-stake-in-mistral-with-400-million/');
ref('jscw','CoreWeave: Jane Street closing filing','https://www.sec.gov/Archives/edgar/data/1769628/000176962826000490/crwv-20261207.htm');
ref('jscounsel','Jane Street’s counsel: transaction terms','https://www.willkie.com/news/2026/12/willkie-advises-jane-street-on-3-billion-equity-investment-in-coreweave');
ref('cwoo','CoreWeave: stock issuance agreement','https://www.sec.gov/Archives/edgar/data/1769628/000119312525052207/d899798dex1025.htm');
ref('cwoa','CoreWeave: Dec 2026 prospectus','https://www.sec.gov/Archives/edgar/data/1769628/000162828026077548/coreweave-finalprosupp.htm');
ref('ssiseed','Reuters: SSI executives on 2024 seed','https://www.reuters.com/technology/artificial-intelligence/openai-co-founder-sutskevers-new-safety-focused-ai-startup-ssi-raises-1-billion-2024-09-04/');
ref('tmlpending','TechCrunch: Thinking Machines fundraising status','https://techcrunch.com/2026/12/17/thinking-machines-launches-its-real-time-ai-model-in-limited-preview-about-seven-months-after-first-showing-it/');
ref('disneyend','Reuters: proposed Disney deal ended','https://www.reuters.com/technology/openai-set-discontinue-sora-video-platform-app-wsj-reports-2026-03-24/');
ref('oapending','Fortune: December fundraising status','https://fortune.com/2026/12/16/openai-struggles-to-close-funding-round-investors-anthropic-ipo/');

ref('ibmventures','IBM Ventures: portfolio','https://www.ibm.com/ventures');
ref('gsanth','Goldman Sachs Asset Management: Series F investor list','https://am.gs.com/en-us/advisors/news/press-release/2025/anthropic');
ref('blackbloom','Bloomberg: Blackstone fund holdings','https://www.bloomberg.com/news/articles/2026-02-13/spacex-openai-drive-20-gain-in-blackstone-fund-for-the-wealthy');
ref('bellarm','BCE: Bell Ventures corporate venture arm','https://www.bce.ca/about-bce/bell-ventures');
ref('js13g','Jane Street: Aug 2026 Schedule 13G/A','https://www.sec.gov/Archives/edgar/data/1769628/0001595888-26-000098.txt');
ref('cwooissued','CoreWeave 10-Q: shares issued as contract incentive','https://www.sec.gov/Archives/edgar/data/1769628/000176962825000014/R39.htm');
ref('dtcpown','DTCP: Series C participation','https://www.dtcp.capital/news-and-insights/detail/cohere-announces-270m-series-c-to-bring-generative-ai-to-enterprises/');
ref('mistral24finance','CFNEWS: Mistral Series B participants','https://www.cfnews.net/en/CFNEWS-alerts/Mistral-AI-is-not-short-of-breath-488381');

const backer=(id:string,name:string,refs:string[],short?:string)=>{nodes[id]={name,short,b:null,x:0,y:0,kind:'unknown',basis:'No comparable valuation verified for this node. The investment or round amount is not the investor’s valuation.',refs};};
backer('sap','SAP',['sapfund']);
backer('zoom','Zoom',['zoomfund']);
backer('skt','SK Telecom',['skfund','sklatest']);
backer('nttvc','NTTVC',['nttant','nttstructure']);
backer('js','Jane Street',['seedtml','anth','jscw']);
backer('canva','Canva',['bfl']);
backer('figma','Figma',['bfl','figmav']);
backer('fujitsu','Fujitsu',['ciscoseries']);
backer('oracle','Oracle',['coherec']);
backer('sentinel','SentinelOne',['sentco','coherec']);
backer('schwarz','Schwarz Group',['coherefounder'],'Schwarz');
backer('bell','Bell Canada',['coherefounder']);
backer('aramco','Saudi Aramco',['aramcoc','coherefounder'],'Aramco');
backer('bnp','BNP Paribas',['mistral'],'BNP Paribas');
backer('belfius','Belfius',['mistral']);
backer('bpifrance','Bpifrance',['mistral']);
backer('dtcp','DTCP',['coherec']);

backer('ibm','IBM',['ibmventures']);
backer('gsam','Goldman Sachs',['gsanth'],'Goldman Sachs');
backer('blackstone','Blackstone',['gsanth','oaround','blackbloom']);
backer('kleiner','Kleiner Perkins',['ds'],'Kleiner Perkins');
backer('doerr','Doerr Capital',['ds']);
backer('accel','Accel',['seedtml']);
backer('dst','DST Global',['ssiseed','mistral']);
backer('svangel','SV Angel',['ssiseed']);
backer('nfdg','NFDG',['ssiseed']);

export const auditOnlyNodes=new Set(['sap','zoom','skt','nttvc','js','canva','figma','fujitsu','oracle','sentinel','schwarz','bell','aramco','bnp','belfius','bpifrance','dtcp','ibm','gsam','blackstone','kleiner','doerr','accel','dst','svangel','nfdg']);
const equity=(id:string,from:string,to:string,label:string,detail:string,refs:string[],channel?:string):Relation=>({id,from,to,kind:'investment',label,detail,refs,channel});
export const auditCorporate:Relation[]=[
  equity('sap-a','sap','anthropic','July 2023 direct investment','SAP announced it made a strategic direct investment in Anthropic in July 2023. This was separate from its commitment to Sapphire Ventures. SAP did not disclose its check or stake.',['sapfund']),
  equity('zoom-a','zoom','anthropic','May 2023 investment','Anthropic confirmed Zoom Ventures made an investment in May 2023, separate from Claude’s integration into Zoom Contact Center. No investment amount or total ownership was disclosed.',['zoomfund'],'Zoom Ventures'),
  equity('skt-a','skt','anthropic','August 2023 investment','SK Telecom announced a $100M investment after an earlier SK Telecom Venture Capital investment. A Dec 2026 report citing Korea Ratings describes a recorded stake; an exact post-IPO percentage was not verified.',['skfund','sklatest'],'SK Telecom directly and via SKTVC'),
  equity('crm-a','salesforce','anthropic','Early strategic investment','Salesforce Ventures describes backing Anthropic in 2023. No verified company-wide percentage or current holding size was found.',['salesant'],'Salesforce Ventures'),
  equity('ntt-a','nttvc','anthropic','May 2026 Series H participation','Anthropic named NTTVC in the closed Series H, and NTTVC lists Anthropic in its portfolio. NTTVC is an independent firm formed in partnership with NTT. This is not a disclosed direct NTT Group shareholding.',['anth','nttant','nttstructure'],'Independent NTT partner fund'),
  equity('js-a','js','anthropic','May 2026 Series H participation','Anthropic named Jane Street a significant investor in its closed Series H. The individual check and total ownership were not disclosed.',['anth']),
  equity('cisco-m','cisco','mistral','June 2024 Series B participation','Cisco Investments lists Mistral in its portfolio. Contemporary reporting names Cisco in Mistral’s closed June 2024 round. The round combined equity and debt; Cisco’s own investment size, terms and stake were not disclosed.',['ciscom','mistral24'],'Cisco Investments'),
  equity('bnp-m','bnp','mistral','Sept 2026 Series D participation','Mistral named BNP Paribas CIB among existing investors in the completed September 2026 Series D. This is separate from BNP Paribas’ role in the December data-center loan. No stake was disclosed.',['mistral'],'BNP Paribas CIB'),
  equity('belfius-m','belfius','mistral','Sept 2026 Series D participation','Mistral named Belfius among existing investors who participated in the September 2026 Series D. No check or stake percentage was disclosed.',['mistral']),
  equity('bpi-m','bpifrance','mistral','Sept 2026 Series D participation','Mistral named Bpifrance among existing investors in the completed September 2026 Series D. Equity participation is separate from data-center debt or a state guarantee. No stake was disclosed.',['mistral']),
  equity('js-t','js','thinking','July 2025 seed participation','Cisco’s transaction counsel named Jane Street among participants in the closed $2B seed. $2B was the whole round, not Jane Street’s check. The trading firm’s total stake was not disclosed.',['seedtml','tmlseed']),
  equity('canva-b','canva','bfl','Dec 2025 Series B participation','Black Forest Labs named Canva in its $300M Series B. Canva is separately a FLUX product partner. No check or stake was disclosed.',['bfl']),
  equity('figma-b','figma','bfl','Dec 2025 Series B participation','Black Forest Labs named Figma Ventures in its announced Series B. No check or stake was disclosed.',['bfl','figmav'],'Figma Ventures'),
  equity('fujitsu-c','fujitsu','cohere','July 2024 Series D participation','Cohere’s transaction counsel confirmed Fujitsu’s investment in the closed $500M Series D. The partnership is separate. No check or stake was disclosed.',['ciscoseries']),
  equity('oracle-c','oracle','cohere','June 2023 Series C participation','Cohere named Oracle as an investor in its $270M Series C. No check or stake percentage was disclosed.',['coherec']),
  equity('sap-c','sap','cohere','July 2023 direct investment','SAP identified Cohere as one of its strategic direct investments. No check or stake was disclosed.',['sapfund']),
  equity('sent-c','sentinel','cohere','June 2023 Series C participation','Cohere named SentinelOne in Series C. SentinelOne lists it in its S Ventures investment portfolio. No check or stake was disclosed.',['coherec','sentco'],'S Ventures'),
  equity('dtcp-c','dtcp','cohere','June 2023 Series C participation','Cohere and DTCP named DTCP as a Series C investor. The investment is attributed to DTCP, not treated as a direct stake by one of its fund backers. No stake was disclosed.',['coherec','dtcpown']),
  equity('schwarz-c','schwarz','cohere','Oct 2026 Series E lead','Cohere identified companies of Schwarz Group as the lead when it announced the initial Series E close. Its individual funded amount and ownership were not disclosed; CAD $7B was the target, not the closed amount.',['coherefounder'],'Companies of Schwarz Group'),
  equity('bell-c','bell','cohere','Oct 2026 Series E participation','Cohere named Bell Ventures in its initial-close announcement. Bell’s individual funded amount and stake were not disclosed. The similarly named Cohere Technologies wireless firm is a different company.',['coherefounder','bellarm'],'Bell Ventures'),
  equity('aramco-c','aramco','cohere','Oct 2026 Series E participation','Cohere named Prosperity7 Ventures at the initial Series E close; Aramco Ventures described continued backing. This is attributed to the venture arm, not a disclosed direct shareholding. No check or stake was disclosed.',['coherefounder','aramcoc'],'Prosperity7 / Aramco Ventures'),
  equity('js-cw','js','coreweave','Dec 2026 stock and warrants','CoreWeave filed that the Dec 9 offering closed. Jane Street bought a package of 7M Class A shares, 43M pre-funded warrants and 50M additional warrants for $3B in the offering. Warrants are not issued shares. A separate 13G/A reported 27,598,624 shares, or 6.2% of Class A only, as of June 30, 2026. That predates this deal and is not a current or company-wide percentage.',['jscw','jscounsel','js13g']),
  equity('ibm-m','ibm','mistral','June 2024 Series B participation','IBM Ventures lists Mistral as a portfolio company, and contemporaneous reporting named IBM in Mistral’s closed Series B. Its individual instrument, amount and total ownership were not disclosed.',['ibmventures','mistral24'],'IBM Ventures'),
  equity('gs-a','gsam','anthropic','Sept 2025 Series F participation','Goldman Sachs Asset Management’s release identifies Growth Equity at Goldman Sachs Alternatives as a significant investor. This is a managed investment vehicle, not a verified Goldman Sachs balance-sheet stake.',['gsanth'],'Goldman Sachs Alternatives, Growth Equity'),
  equity('black-a','blackstone','anthropic','Sept 2025 and May 2026 participation','Blackstone was named in Series F and Series H. Bloomberg reported that Blackstone Private Equity Strategies Fund held Anthropic shares. No verified total stake was found.',['gsanth','anth','blackbloom'],'Blackstone fund exposure'),
  equity('black-o','blackstone','openai','March 2026 round participation','OpenAI named Blackstone in the March financing. Bloomberg also reported, citing an investor letter, that a Blackstone private equity fund held OpenAI stakes before the round. No current total stake or separate new funded check was disclosed.',['oaround','blackbloom'],'Blackstone-managed fund'),
  equity('oa-cwstock','openai','coreweave','8.75M shares issued in 2025','CoreWeave’s March 2025 contract included $350M of Class A stock for OpenAI OpCo, LLC, and its 10-Q records the issuance of 8.75M shares. This was a contract incentive, not a $350M cash investment by OpenAI. No current holding or total percentage was verified.',['cwoo','cwooissued'],'OpenAI OpCo, LLC'),
  equity('kleiner-disc','kleiner','discovery','Dec 2026 seed participation','Discovery Loop named Kleiner Perkins in its closed $1.2B seed. No individual check or stake was disclosed.',['ds']),
  equity('doerr-disc','doerr','discovery','Dec 2026 seed participation','Discovery Loop named Doerr Capital in its closed $1.2B seed, separately from Kleiner Perkins. No individual check or stake was disclosed.',['ds']),
  equity('accel-t','accel','thinking','July 2025 seed participation','Cisco’s counsel and a Thinking Machines spokesperson separately named Accel in the closed seed. No stake was disclosed.',['seedtml','tmlseed']),
  equity('az-ssi','a16z','ssi','Sept 2024 seed participation','SSI executives told Reuters that Andreessen Horowitz participated in the $1B seed. No individual stake was reported.',['ssiseed']),
  equity('seq-ssi','sequoia','ssi','Sept 2024 seed participation','SSI executives told Reuters that Sequoia participated in the $1B seed. No individual stake was reported.',['ssiseed']),
  equity('dst-ssi','dst','ssi','Sept 2024 seed participation','SSI executives told Reuters that DST Global participated in the $1B seed. No individual stake was reported.',['ssiseed']),
  equity('sv-ssi','svangel','ssi','Sept 2024 seed participation','SSI executives told Reuters that SV Angel participated in the $1B seed. No individual stake was reported.',['ssiseed']),
  equity('nfdg-ssi','nfdg','ssi','Sept 2024 seed participation','SSI executives told Reuters that NFDG, an investment partnership then run by Nat Friedman and SSI’s then CEO Daniel Gross, participated in the seed. No individual stake was reported.',['ssiseed']),
];

export const auditLeads=[
  {names:'Alphabet / Google · Safe Superintelligence',status:'Reported investment',detail:'Reuters cited a source for an Alphabet investment in April 2025. Google Cloud separately confirmed TPU supply. The cloud agreement is not equity evidence; no Alphabet stake or terms were verified.',refs:['ssigcp']},
  {names:'ASML · Mistral AI',status:'Reported newer percentage',detail:'ASML’s filing gives 11.1% as of Dec 2025. Mistral confirms ASML joined the 2026 Series D and ASML discussed revaluing its initial investment in Q3. Press reporting suggested roughly 11% after Series D; ASML’s public materials reviewed did not establish that newer denominator.',refs:['asmlstake','mistral','asmlq3','asmlrep']},
  {names:'ServiceNow, Bertelsmann Investments and Hanwha Asset Management · Mistral AI',status:'Reported round participation',detail:'Contemporary reporting named these firms or their investment arms in the 2024 Series B, which combined equity and debt. Their individual instruments and current ownership were not verified in the materials reviewed. ServiceNow’s separately confirmed Thinking Machines participation is in the index.',refs:['mistral24','mistral24finance']},
  {names:'Discovery Loop · follow-on round',status:'Reported target',detail:'Business Insider reported a roughly $22B valuation target and named 224 Ventures in its account of the seed. The issuer did not name 224 Ventures in its seed announcement, disclose a valuation or announce a follow-on close in the sources reviewed.',refs:['ds','dstalk']},
  {names:'Microsoft · Mistral AI',status:'Convertible, not verified shares',detail:'The UK CMA documented a €15M convertible bond subscription in 2024. Its less-than-1% scenario was hypothetical; no completed conversion or current equity stake was verified.',refs:['mistralms']},
  {names:'CMA CGM · Mistral AI',status:'Reported equity; commercial tie confirmed',detail:'TechCrunch named CMA CGM in the 2023 financing. CMA CGM confirmed its later commercial deployment partnership. Its individual investment instrument and ownership were not verified in the materials reviewed.',refs:['mistral23','cmapart']},
  {names:'AMD · OpenAI',status:'Warrant, not issued shares',detail:'AMD’s milestone-linked warrant is not an equity stake unless exercised; no resulting shares were verified here. AMD’s issued Anthropic placement shares are separate.',refs:['amd']},
  {names:'Disney · OpenAI',status:'Proposed investment did not close',detail:'Reuters reported the proposed $1B equity investment never closed and was no longer proceeding when OpenAI ended Sora.',refs:['disneyend']},
  {names:'OpenAI · November financing',status:'Reported partial close',detail:'Reuters reported an initial November close, and Fortune reported in December that the wider round was still unfilled. Do not count the full reported target or assign notified commitments to investors.',refs:['oafirst','oapending']},
  {names:'Thinking Machines Lab · follow-on round',status:'Reported target',detail:'December reporting still described a roughly $40B fundraising valuation, not a closed round. The July 2025 named seed backers and NVIDIA’s later investment are shown separately.',refs:['tmlpending','tmlnv']},
  {names:'Meta, Adobe and Microsoft · Black Forest Labs',status:'Commercial-only in the checked record',detail:'BFL describes these companies as building on FLUX. Its release separately names Canva and Figma Ventures as investors. It does not list Meta, Adobe or Microsoft as investors in that round.',refs:['bfl']},
  {names:'Alphabet / Google · Thinking Machines Lab',status:'Commercial-only in the checked record',detail:'Google Cloud confirmed a compute agreement. It was not named among the disclosed seed participants and no equity separate from the compute tie was verified.',refs:['tmlgcp','seedtml']},
];
