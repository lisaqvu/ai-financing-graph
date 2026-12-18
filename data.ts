type Source = {label:string, url:string};
export const source:Record<string,Source> = {
  ant:{label:'Anthropic IPO prospectus',url:'https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm'},
  antclose:{label:'Anthropic IPO closing filing',url:'https://www.sec.gov/Archives/edgar/data/2130357/000162828026075973/ant-20261119.htm'},
  ms:{label:'Microsoft quarterly filing',url:'https://www.sec.gov/Archives/edgar/data/789019/000119312526436133/msft-20260930.htm'},
  msdeal:{label:'Microsoft–OpenAI amended agreement',url:'https://openai.com/index/next-phase-of-microsoft-partnership/'},
  soft:{label:'SoftBank final tranche notice',url:'https://group.softbank/en/news/press/20261001'},
  softcap:{label:'Tokyo close and market cap',url:'https://kabukabu.work/en/jxp_stock/9984'},
  fx:{label:'USD/JPY history',url:'https://twelvedata.com/markets/100641/forex/usd-jpy/historical-data'},
  nv:{label:'NVIDIA September holdings filing',url:'https://www.sec.gov/Archives/edgar/data/1045810/000104581026000084/0001045810-26-000084.txt'},
  cw:{label:'CoreWeave quarterly filing',url:'https://www.sec.gov/Archives/edgar/data/1769628/000176962826000465/crwv-20260930.htm'},
  cwcap:{label:'CoreWeave Dec 17 closing quote',url:'https://stockanalysis.com/stocks/crwv/'},
  cwback:{label:'CoreWeave capacity order filing',url:'https://www.sec.gov/Archives/edgar/data/1769628/000176962825000047/crwv-20250909.htm'},
  cwdeal:{label:'CoreWeave first OpenAI contract',url:'https://www.sec.gov/Archives/edgar/data/1769628/000176962825000014/crwv-20250331.htm'},
  cwup:{label:'September 2025 order filing',url:'https://www.sec.gov/Archives/edgar/data/1769628/000119312525216497/d17274d8k.htm'},
  cwmay:{label:'CoreWeave annual filing',url:'https://www.sec.gov/Archives/edgar/data/1769628/000176962826000104/crwv-20251231.htm'},
  cwstock:{label:'NVIDIA stock purchase filing',url:'https://www.sec.gov/Archives/edgar/data/1769628/000176962826000044/crwv-20260123.htm'},
  market:{label:'Dec 17 U.S. close and market caps',url:'https://flashfinanceusa.com/largest-companies-by-market-cap/'},
  antquote:{label:'Anthropic closing price history',url:'https://stockanalysis.com/stocks/ant/history/'},
  oaround:{label:'OpenAI March round close',url:'https://openai.com/index/accelerating-the-next-phase-ai/'},
  oafeb:{label:'OpenAI February round announcement',url:'https://openai.com/index/scaling-ai-for-everyone/'},
  oapress:{label:'Bloomberg on the November round',url:'https://www.bloomberg.com/news/articles/2026-11-06/openai-completes-11-billion-portion-of-funding-at-1-25-trillion-value'},
  oafortune:{label:'Fortune, Dec 16 update',url:'https://fortune.com/2026/12/16/openai-struggles-to-close-funding-round-investors-anthropic-ipo/'},
  aws:{label:'Amazon quarterly investment note',url:'https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/R9.htm'},
  awsdeal:{label:'OpenAI–Amazon announcement',url:'https://openai.com/index/amazon-partnership/'},
  nvguar:{label:'NVIDIA guarantees filing',url:'https://www.sec.gov/Archives/edgar/data/1045810/000104581026000101/R17.htm'},
  nvletter:{label:'September 2025 NVIDIA letter of intent',url:'https://openai.com/index/openai-nvidia-systems-partnership/'},
  nvrepi:{label:'Financial Times on the unfinished proposal',url:'https://www.financialpost.com/financial-times/nvidia-openai-abandon-unfinished-deal'},
  ds:{label:'Discovery Loop seed announcement',url:'https://www.discoveryloop.com/blog/our-seed-round/'},
  dsreport:{label:'Axios on the cloud deal',url:'https://www.axios.com/2026/12/02/discovery-loop-google-jeff-dean'},
  dstalk:{label:'Business Insider on fundraising talks',url:'https://www.businessinsider.com/jeff-deans-discovery-loop-closing-in-on-22-billion-valuation-2026-12'},
  amd:{label:'AMD warrant and purchase filing',url:'https://www.sec.gov/Archives/edgar/data/2488/000119312525230895/d28189d8k.htm'},
  amdq:{label:'AMD September quarterly filing',url:'https://ir.amd.com/financial-information/sec-filings/content/0000002488-26-000191/0000002488-26-000191.pdf'},
};

type Node = {name:string,b:number|null, x:number, y:number, display?:string, short?:string, kind:'public'|'private'|'unknown', basis:string,refs:string[]};
const dec = 'Market cap at the Dec 17, 2026 U.S. close.';
export const nodes:Record<string,Node> = {
  amazon:{name:'Amazon',b:2810,x:65,y:34,kind:'public',basis:dec,refs:['market']},
  alphabet:{name:'Alphabet',b:3440,x:215,y:34,kind:'public',basis:`${dec} Alphabet is shown as the parent of the Google LLC stake.`,refs:['market','ant']},
  anthropic:{name:'Anthropic',b:1838,x:140,y:154,kind:'public',basis:'Approximate market cap at the Dec 17, 2026 U.S. close: $137.50 × 13.367B assumed shares as of the IPO close, including the fully exercised underwriters\' option. A later change in share count would change this estimate.',refs:['antquote','ant','antclose']},
  microsoft:{name:'Microsoft',b:3260,x:65,y:246,kind:'public',basis:dec,refs:['market']},
  softbank:{name:'SoftBank Group',b:148,x:215,y:246,kind:'public',basis:'Approximate market cap at the Dec 17, 2026 Tokyo close: ¥23.93T, converted to U.S. dollars at the Dec 17 close of ¥161.4588 per U.S. dollar.',refs:['softcap','fx']},
  openai:{name:'OpenAI',b:852,x:140,y:353,kind:'private',basis:'Company-confirmed private post-money valuation at the March 31, 2026 round close. Bloomberg reported a subsequent $1.25T valuation tied to an initial November close; the graph does not size it on that report.',refs:['oaround','oapress','oafortune']},
  nvidia:{name:'NVIDIA',b:3310,x:65,y:444,kind:'public',basis:dec,refs:['market']},
  coreweave:{name:'CoreWeave',b:28.7,x:215,y:444,kind:'public',basis:'Approximate market cap at the Dec 17, 2026 U.S. close: $51.61 × 556.13M Class A and B shares outstanding as of Oct 30.',refs:['cwcap','cw']},
  discovery:{name:'Discovery Loop',b:null,x:34,y:526,kind:'unknown',basis:'No confirmed valuation or named investor stake in the Dec 2, 2026 company announcement. The $1.2B is the amount raised; ~$22B pre-money is a reported target, not a closed valuation.',refs:['ds','dstalk']},
};
export const fmt = (b:number|null) => b === null ? 'Undisclosed' : b >= 1000 ? `$${(b/1000).toFixed(2)}T` : `$${b}B`;
export const radius = (b:number|null) => b === null ? 10 : 11.3 * Math.sqrt(Math.log1p(b/10));

export const edges = [
  {from:'amazon',to:'anthropic',pct:14.5,label:'14.5%',lx:69,ly:119,side:false,basis:'Nov 20, 2026 IPO close. 1.936B nonvoting Class N shares ÷ 13.367B total pro forma outstanding capital shares, including the extra 147M Class A shares confirmed at close. Excludes unconverted notes from the numerator. Amazon’s September filing separately confirms $5B invested into each of Anthropic Series G and H in Q2 2026. The remaining facility is not funded equity.',refs:['ant','antclose','aws']},
  {from:'alphabet',to:'anthropic',pct:13.3,label:'13.3%',lx:211,ly:119,side:false,basis:'Nov 20, 2026 IPO close. Google LLC\'s 1.775B nonvoting Class N shares ÷ the same 13.367B company-wide denominator, after the private placement and extra IPO shares. Google’s $10B placement purchase (120,481,927 shares at $83) exercised an earlier investment option and is included in the numerator. The 14.6% and 13.4% prospectus figures exclude the extra IPO shares.',refs:['ant','antclose']},
  {from:'microsoft',to:'openai',pct:24,label:'~24%',lx:69,ly:327,side:false,basis:'Sept 30, 2026. Approximate as-converted equity interest in OpenAI Group PBC disclosed by Microsoft. This is not a measure of board control or voting power.',refs:['ms']},
  {from:'softbank',to:'openai',pct:13,label:'~13%',lx:211,ly:327,side:false,basis:'Oct 1, 2026 Japan time, after SoftBank\'s final tranche through Vision Fund 2. SoftBank confirmed the last $10B tranche, completing its $30B follow-on and bringing its reported cumulative investment to $64.6B. The 13% is its approximate group ownership, not voting power; the notice does not specify a dilution basis.',refs:['soft']},
  {from:'nvidia',to:'coreweave',pct:8.5,label:'~8.5%',lx:146,ly:434,side:true,basis:'Sept 30, 2026. Approximate company-wide economic stake: 47.213M Class A shares in NVIDIA\'s 13F, divided by about 554M outstanding Class A and B shares from CoreWeave\'s balance sheet (shares rounded in the filing). Not the Class A-only percentage or voting power.',refs:['nv','cw']},
];

export const deals:{name:string,tag:string,legs:string[][],sources:string[]}[] = [
  {name:'Discovery Loop and Alphabet',tag:'Closed seed · reported cloud deal',legs:[
    ['Alphabet → Discovery Loop','The Dec 2, 2026 announcement confirmed a closed $1.2B seed round, led by Radical Ventures and Khosla Ventures. Alphabet participated, but its check size and ownership were not disclosed.'],
    ['Discovery Loop → Google','Axios reported a signed long-term cloud and compute partnership. There are no verified purchase amounts, payments or ownership percentages in the disclosures reviewed.'],
    ['Reported valuation, not sized','Business Insider reported talks around a ~$22B pre-money target. That is not the disclosed price of the seed round or a confirmed close.'],
  ],sources:['ds','dsreport','dstalk']},
  {name:'Anthropic and its cloud investors',tag:'Closed equity · purchase commitments',legs:[
    ['Amazon and Google → Anthropic','Both held nonvoting shares at the Nov 20 IPO close. In the concurrent $26B placement, Google bought $10B of stock, exercising an option under an earlier commitment. Six additional buyers were Microsoft ($1B), NVIDIA ($10B), AMD ($2.5B), Broadcom ($1B), Micron ($1B) and TSMC Partners ($500M). The closing filing names the seven buyers and states aggregate issuance. The check sizes come from allocations in the final prospectus and are not each buyer’s complete stake.'],
    ['Anthropic → Amazon, Google and Microsoft','The Nov 19 final prospectus shows at least $110B for Amazon (May 2026–Apr 2036), about $121.3B minimum for Google (Apr 2026–Jul 2033), and $47.2B minimum to $49.2B for Microsoft (Nov 2026–Jun 2033). The Microsoft range updates the earlier $30B announcement. These are multi-year spend obligations subject to contract terms, not cash paid.'],
    ['Recognized cost, not traced cash','Anthropic reported $18.8B in total compute and infrastructure expense for the nine months ended Sept 30, 2026. That aggregate expense includes more than cloud fees; it does not allocate cash paid to each vendor.'],
  ],sources:['ant','antclose','antalloc']},
  {name:'OpenAI and Microsoft',tag:'Equity · recorded revenue',legs:[
    ['Microsoft → OpenAI','Microsoft held about 24% as converted at Sept 30, 2026.'],
    ['OpenAI → Microsoft','Azure remains its primary cloud partner under the April 2026 amendment; OpenAI\'s revenue-share payments continue through 2030, subject to a cap. Microsoft recognized $10.0B in commercial revenue from OpenAI for the Sept 2026 quarter, including revenue share. This is recognized revenue, not all Azure spending or a cash receipt total.'],
  ],sources:['ms','msdeal']},
  {name:'OpenAI and Amazon',tag:'Funded equity · cloud commitment',legs:[
    ['Amazon → OpenAI','Amazon reported the full $50B invested by Sept 30, 2026: $15B, $13.7B and $21.3B across three quarters. I did not find a verified company-wide stake percentage.'],
    ['OpenAI → AWS','The Feb 2026 deal expanded the existing $38B agreement by $100B over eight years. Those figures are contract amounts, not spending to date.'],
  ],sources:['aws','awsdeal']},
  {name:'OpenAI, NVIDIA and SB Energy',tag:'Equity commitment · credit guarantee',legs:[
    ['NVIDIA → OpenAI','OpenAI named NVIDIA for $30B in its Feb 2026 round announcement. OpenAI closed the wider $122B round in committed capital in March; the two figures overlap. The 2025 proposal for up to $100B was a letter of intent, reported abandoned, not additional funded equity. NVIDIA\'s OpenAI stake percentage was not verified.'],
    ['NVIDIA → SB Energy entities','NVIDIA disclosed up to $105B in credit support for an OpenAI affiliate\'s Ohio data center leases. This is maximum contingent exposure, triggered by certain defaults after leases start, not cash spent. NVIDIA reported no payments under its guarantees in the filing.'],
    ['Compute link back to NVIDIA','OpenAI announced plans to deploy NVIDIA inference systems. The hardware plans are separate from the credit guarantee and do not establish an equal dollar amount of NVIDIA sales.'],
  ],sources:['oafeb','oaround','nvguar','nvletter','nvrepi']},
  {name:'CoreWeave and NVIDIA',tag:'Funded equity · capacity backstop · supplier',legs:[
    ['NVIDIA → CoreWeave','NVIDIA agreed to a $2B share purchase in Jan 2026; CoreWeave later reported aggregate gross proceeds of roughly $2B. The Sept 2025 $6.3B initial-value order was a separate obligation to buy qualifying unsold compute capacity through Apr 2032, subject to delivery and other conditions. It was not $6.3B in cash paid or a loan guarantee.'],
    ['CoreWeave → NVIDIA','The filing identifies NVIDIA as a supplier of GPUs to CoreWeave. The share purchase and capacity order do not establish the amount paid for GPUs.'],
  ],sources:['cwstock','cw','cwback']},
  {name:'CoreWeave and OpenAI',tag:'Shares issued as part of a cloud contract',legs:[
    ['CoreWeave → OpenAI','CoreWeave issued 8.75M Class A shares to OpenAI in March 2025, worth $350M at the IPO price. No current ownership percentage was verified. The shares were issued as part of the commercial agreement, not a $350M cash investment by OpenAI.'],
    ['OpenAI → CoreWeave','The March 2025 contract committed OpenAI to pay up to $11.9B through Oct 2030, subject to service delivery and availability. Further contracts followed in May and September. The first headline number is not a current total or cash paid.'],
  ],sources:['cwdeal','cwmay','cwup']},
  {name:'OpenAI and AMD',tag:'Warrant · binding initial order',legs:[
    ['AMD → OpenAI','AMD issued OpenAI a warrant in Oct 2025 to buy up to 160M AMD shares at $0.01 each, dependent on purchase, delivery and other milestones. A warrant is not issued AMD equity and is omitted from the ownership graph.'],
    ['OpenAI → AMD','OpenAI made a binding commitment for the first 1 GW of AMD GPUs. The 6 GW figure describes the full deal scope and warrant milestones, not 6 GW already delivered or the same binding initial order.'],
  ],sources:['amd','amdq']},
];
