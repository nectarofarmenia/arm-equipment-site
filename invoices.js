/* ArmEquipment portal — admin invoices, calendar and partner income.
   Loaded by portal.html; uses its globals (sb, S, t, esc, fmt, $, toast, refresh, render). */
"use strict";
const IT={
 hy:{tInv:"Հաշիվներ",tCal:"Կալենդար",tInc:"Եկամուտ",newInv:"+ Նոր հաշիվ",invNo:"Հաշիվ",num:"Հաշվի համար",repMonth:"Հաշվետու ամիս",line:"Տող",addLine:"+ Տող",split:"Բաշխում",status:"Կարգավիճակ",note:"Նշումներ (ղեկավարի ուղղումներ և այլն)",word:"Excel ֆայլ",copyMail:"Պատճենել նամակի տեքստը",copied:"Պատճենված է",del:"Ջնջել",delQ:"Ջնջե՞լ այս հաշիվը",yes:"Այո, ջնջել",no:"Ոչ",noDate:"Առանց ամսաթվի",noInv:"Դեռ հաշիվ չկա։",
  i_draft:"Սևագիր",i_manager:"Ուղարկված ղեկավարին",i_approved:"Հաստատված",i_accountant:"Ուղարկված հաշվապահին",workDays:"Աշխատանքային օրեր",thisMonth:"այս ամիս",days:"օր",monthWork:"Այս ամսվա աշխատանքները",noWork:"Այս ամիս աշխատանքային օր նշված չէ։",
  yearIncome:"ընդհանուր մուտք",allYears:"Բոլոր տարիները",byMonth:"Ըստ ամիսների",byYear:"Ըստ տարիների",month:"Ամիս",year:"Տարի",sharesT:"Տոկոսների բաշխում",sharesHint:"Տոկոսը հաշվվում է հաշվի ընդհանուր գումարից։ Գումարը պետք է լինի 100%։ Փոփոխությունը վերաբերում է միայն նոր հաշիվներին։",
  person:"Մասնակից",tax:"Հարկ",addPerson:"+ Մասնակից",sum100:"Տոկոսների գումարը պետք է լինի 100%",tplT:"Հաշվի ձևանմուշ",tplClient:"Պատվիրատուի տվյալներ (հաշվի վերևում)",signer:"Ստորագրող",mgrEmail:"Ղեկավարի էլ. հասցե",accEmail:"Հաշվապահի էլ. հասցե",
  fromOrder:"Ստեղծել հաշիվ",undatedNote:"հաշիվ դեռ ամսաթիվ չունի և ամիսների մեջ չի երևում։",needLine:"Ավելացրեք առնվազն մեկ տող",total:"Ընդամենը",orderRef:"Պատվեր",orgs:"Կազմակերպություններ",nInv:"հաշիվ",client:"Կազմակերպություն",allOrgs:"Բոլորը",byClient:"Ըստ կազմակերպությունների",noInvYear:"Այս տարում հաշիվ չկա։",connectDir:"Միացնել համակարգչի պանակը",changeDir:"Փոխել",allowDir:"Թույլատրել",dirOn:"Համակարգչի պանակ",dirOff:"Համակարգչի պանակը միացված չէ",dirHint:"Ընտրեք «Rent Equipment» պանակը։ Հաստատված հաշիվները ինքնաշխատ կպահվեն՝ Կազմակերպություն / Տարի / Ամիս։",dirNo:"Համակարգչի պանակում ուղղակի պահելը աշխատում է Chrome կամ Edge բրաուզերում։ Այստեղ «Պահել պանակում»-ը ֆայլը կներբեռնի։",saveDir:"Պահել պանակում",savedTo:"Պահված է՝ ",dirWrong:"Ընտրեք ընդհանուր «Rent Equipment» պանակը, ոչ թե կազմակերպության պանակը",dirFail:"Չհաջողվեց պահել պանակում",needMonth:"Նշեք հաշվետու ամիսը կամ ամսաթիվը",toMgr:"Միայն այս հաշիվը՝ ղեկավարին",toAcc:"Միայն այս հաշիվը՝ հաշվապահին",noMail:"Լրացրեք էլ. հասցեն «Եկամուտ» → «Հաշվի ձևանմուշ» բաժնում",queued:"Հերթում է, կուղարկվի մի քանի րոպեում",o_queued:"Հերթում",o_sent:"Ուղարկված",o_error:"Սխալ",mailLog:"Նամակներ",emailT:"Email կապ (armequipment@gmail.com)",notifyTo:"Ծանուցումներ ստանալու հասցե",ownerTo:"Հաշվապահին ուղարկված նամակների պատճենը և «ուղարկվեց» ծանուցումը (ձեր անձնական հասցեն)",summaryTo:"Ամսվա ամփոփումը ում ուղարկել (մի քանի հասցե՝ ստորակետով)",nClients:"Նոր գրանցումներ",nOrders:"Նոր պատվերներ",nInq:"Հարցումներ կայքից",gImport:"Gmail-ից հաշիվներ ավելացնել",botOk:"Ռոբոտը աշխատում է, վերջին ստուգում՝ ",botNo:"Ռոբոտը դեռ միացված չէ։ Տեղադրեք Google Apps Script-ը (ուղեցույցը README-ում)։",botSecret:"Ռոբոտի գաղտնաբառ (BOT_SECRET)",copy:"Պատճենել",sumNow:"Ուղարկել ամփոփումը հիմա",tInq:"Հարցումներ",noInq:"Կայքից հարցում դեռ չկա։",reply:"Պատասխանել",mailErr:"չուղարկված նամակ, տե՛ս «Email կապ»",nSaved:"հաշիվ պահվեց համակարգչի պանակում",nWaiting:"հաստատված հաշիվ սպասում է պանակում պահվելու",mgrName:"Ղեկավարի անունը (անգլերեն նամակի համար)",accName:"Հաշվապահի անունը",signerEn:"Ստորագրող (անգլերեն)",wfClient:"Ամսական հաստատման կազմակերպությունը",meAuto:"Ամսվա վերջին օրը (18:00) ինքնաշխատ ուղարկել ղեկավարին",accAuto:"Ղեկավարի պարզ հաստատումից հետո (առանց փոփոխության) ինքնաշխատ ուղարկել հաշվապահին։ Փոփոխված հաշիվները միշտ սպասում են քո հաստատմանը",wfTo:"Ամսվա բոլոր հաշիվները՝ ղեկավարին",wfAcc:"Ամսվա բոլոր հաշիվները՝ հաշվապահին",r_sent_to_manager:"Սպասում է ղեկավարի հաստատմանը",r_needs_review:"Ղեկավարը պատասխանել է, պետք է նայել",r_sent_to_accountant:"Ուղարկված է հաշվապահին",wfQ:"Ամսական նամակը հերթում է",tMail:"Նամակագրություն",unchecked:"Չստուգված",uncheckedN:"հաշիվ ստեղծվել է նամակներից և դեռ չստուգված է։ Բացեք, ստուգեք և պահպանեք։",
  st1:"Հաշիվներ ամսվա ընթացքում",st2:"Ուղարկված Էմմային (հաստատման)",st3:"Էմմայի պատասխանը",st4:"Ուղարկված Հասմիկին (դուրս գրելու)",st5:"Հասմիկի պատասխանը",
  notYet:"Դեռ ոչ",autoAt:"Ինքնաշխատ՝ ",waitDays:"Սպասում ենք՝ օր",fups:"Հիշեցումներ",nextFup:"Հաջորդ հիշեցումը՝ ",sendNow:"Ուղարկել հիմա",remind:"Ուղարկել հիշեցում",markReplied:"Նշել՝ պատասխանել է",
  replied:"Պատասխանել է",mlog:"Պատմություն",prevMonths:"Նախորդ ամիսներ",stage:"Փուլ",openInv:"Բացել հաշիվները",fupDays:"Հիշեցում՝ քանի օր անպատասխան մնալուց հետո",fupMax:"Առավելագույնը քանի հիշեցում",reqDomains:"Պատվերի նամակներ ընդունել այս հասցեներից (դոմեյն)",
  r_done:"Ավարտված է",auto:"Ավտոմատ",back:"Հետ",fwd:"Առաջ",allMonths:"Բոլոր ամիսները",monthsHint:"Կարող եք ընտրել մի քանի ամիս",monthsN:"ամիս",mReset:"Վերսկսել ամիսը",mResetHint:"Փորձարկումից հետո՝ ջնջում է այս ամսվա նամակագրության փուլերը, հաշիվները դառնում են սևագիր",mResetQ:"Ջնջե՞լ այս ամսվա փուլերը և հաշիվները դարձնել սևագիր",yes2:"Այո"},
 en:{tInv:"Invoices",tCal:"Calendar",tInc:"Income",newInv:"+ New invoice",invNo:"Invoice",num:"Invoice number",repMonth:"Reporting month",line:"Line",addLine:"+ Line",split:"Split",status:"Status",note:"Notes (manager's corrections etc.)",word:"Excel file",copyMail:"Copy email text",copied:"Copied",del:"Delete",delQ:"Delete this invoice?",yes:"Yes, delete",no:"No",noDate:"No date",noInv:"No invoices yet.",
  i_draft:"Draft",i_manager:"Sent to manager",i_approved:"Approved",i_accountant:"Sent to accountant",workDays:"Working days",thisMonth:"this month",days:"days",monthWork:"Work this month",noWork:"No working days this month.",
  yearIncome:"total income",allYears:"All years",byMonth:"By month",byYear:"By year",month:"Month",year:"Year",sharesT:"Partner split",sharesHint:"Percentages are taken from each invoice total and must add up to 100%. Changes apply to new invoices only.",
  person:"Partner",tax:"Tax",addPerson:"+ Partner",sum100:"Percentages must add up to 100%",tplT:"Invoice template",tplClient:"Client details (top of the invoice)",signer:"Signed by",mgrEmail:"Manager's email",accEmail:"Accountant's email",
  fromOrder:"Create invoice",undatedNote:"invoice(s) have no date yet and are not shown by month.",needLine:"Add at least one line",total:"Total",orderRef:"Order",orgs:"Organizations",nInv:"invoices",client:"Organization",allOrgs:"All",byClient:"By organization",noInvYear:"No invoices this year.",connectDir:"Connect computer folder",changeDir:"Change",allowDir:"Allow",dirOn:"Computer folder",dirOff:"Computer folder not connected",dirHint:"Choose the “Rent Equipment” folder. Approved invoices are saved automatically to Organization / Year / Month.",dirNo:"Saving straight into a computer folder works in Chrome or Edge. Here “Save to folder” downloads the file.",saveDir:"Save to folder",savedTo:"Saved to ",dirWrong:"Choose the main “Rent Equipment” folder, not an organization folder",dirFail:"Could not save to the folder",needMonth:"Set the reporting month or a date",toMgr:"Only this invoice → manager",toAcc:"Only this invoice → accountant",noMail:"Fill in the email address under Income → Invoice template",queued:"Queued, will be sent within a few minutes",o_queued:"Queued",o_sent:"Sent",o_error:"Error",mailLog:"Emails",emailT:"Email link (armequipment@gmail.com)",notifyTo:"Send notifications to",ownerTo:"Copy of every email to the accountant + «sent» note (your personal address)",summaryTo:"Send the month-end summary to (several addresses, comma-separated)",nClients:"New registrations",nOrders:"New orders",nInq:"Requests from the site",gImport:"Add invoices from Gmail",botOk:"Robot is working, last check: ",botNo:"Robot not connected yet. Install the Google Apps Script (see README).",botSecret:"Robot password (BOT_SECRET)",copy:"Copy",sumNow:"Send summary now",tInq:"Requests",noInq:"No requests from the site yet.",reply:"Reply",mailErr:"unsent email(s), see Email link",nSaved:"invoices saved to the computer folder",nWaiting:"approved invoice(s) waiting to be saved to the folder",mgrName:"Manager\u2019s name (for the English email)",accName:"Accountant\u2019s name",signerEn:"Signed by (English)",wfClient:"Organization for monthly approval",meAuto:"On the last day of the month (18:00) send to the manager automatically",accAuto:"After a plain approval by the manager (no changes), send to the accountant automatically. Changed invoices always wait for your confirmation",wfTo:"All month\u2019s invoices → manager",wfAcc:"All month\u2019s invoices → accountant",r_sent_to_manager:"Waiting for the manager\u2019s approval",r_needs_review:"Manager replied, needs your review",r_sent_to_accountant:"Sent to the accountant",wfQ:"Monthly email queued",tMail:"Correspondence",unchecked:"Unchecked",uncheckedN:"invoice(s) were made from emails and are not checked yet. Open, check and save them.",
  st1:"Invoices during the month",st2:"Sent to Emma (for approval)",st3:"Emma\u2019s reply",st4:"Sent to Hasmik (to issue)",st5:"Hasmik\u2019s reply",
  notYet:"Not yet",autoAt:"Automatically: ",waitDays:"Waiting, days",fups:"Reminders",nextFup:"Next reminder: ",sendNow:"Send now",remind:"Send reminder",markReplied:"Mark as replied",
  replied:"Replied",mlog:"History",prevMonths:"Previous months",stage:"Stage",openInv:"Open invoices",fupDays:"Reminder after how many days without reply",fupMax:"Maximum number of reminders",reqDomains:"Accept request emails from these domains",
  r_done:"Done",auto:"Auto",back:"Back",fwd:"Forward",allMonths:"All months",monthsHint:"You can pick several months",monthsN:"months",mReset:"Restart month",mResetHint:"After testing: clears this month\u2019s stages and sets its invoices back to draft",mResetQ:"Clear this month\u2019s stages and set invoices back to draft?",yes2:"Yes"}
};
const it=k=>(IT[lang][k]??t(k));
const MONTHS={hy:["Հունվար","Փետրվար","Մարտ","Ապրիլ","Մայիս","Հունիս","Հուլիս","Օգոստոս","Սեպտեմբեր","Հոկտեմբեր","Նոյեմբեր","Դեկտեմբեր"],en:["January","February","March","April","May","June","July","August","September","October","November","December"]};
const WD={hy:["Երկ","Երք","Չրք","Հնգ","Ուրբ","Շբթ","Կիր"],en:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"]};
const DEF_SHARES=[{name:"Արմեն",pct:25},{name:"Հարկ",pct:10,tax:true},{name:"Էմմա",pct:20},{name:"Խաչիկ",pct:45}];
const IS={inv:[],shares:null,tpl:{},edit:null,cal:null,dayPick:null,year:new Date().getFullYear(),pyear:"all",pclient:"all",confirmDel:false,client:null,iyear:null,folders:{},dir:null,dirOk:false,dirInit:false,since:null,saved:{},syncing:false,runs:[],mailYm:null,hasChecked:false,outbox:[],bot:null,email:{},inq:[],sumMonth:null};
const FIRST_YEAR=2013;
const cl=v=>v.client||"Hilton";
const pad=n=>String(n).padStart(2,"0");
const isoD=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const todayIso=isoD(new Date());
const curShares=()=>IS.shares&&IS.shares.length?IS.shares:DEF_SHARES;
const invTotal=v=>(v.lines||[]).reduce((a,l)=>a+(+l.price||0)*(+l.qty||0),0);
const invShares=v=>v.shares&&v.shares.length?v.shares:curShares();
/* "G" invoices: the money goes to another person (G); only the tax share is kept */
const isG=v=>(v.shares||[]).some(s=>s.name==="G");
const gShares=()=>{const tx=curShares().filter(s=>s.tax);const tp=tx.reduce((a,s)=>a+(+s.pct||0),0);return [...tx.map(s=>({...s})),{name:"G",pct:100-tp}]};
/* old (2013–2016) imported invoices had no known split; Armen chose: 25 / tax 5 / 20 / 50 */
const UNALLOC_TO=[{name:"Արմեն",pct:25},{name:"Հարկ",pct:5,tax:true},{name:"Էմմա",pct:20},{name:"Խաչիկ",pct:50}];
const NO_EMMA=[{name:"Արմեն",pct:45},{name:"Հարկ",pct:5,tax:true},{name:"Խաչիկ",pct:50}];   // Emma was not part of these — her 20% goes to Armen
const UNALLOC_BY={"OSF Armenia":NO_EMMA,"Congress":NO_EMMA};
const unallocTo=v=>UNALLOC_BY[cl(v)]||UNALLOC_TO;
const sameSh=(a,b)=>JSON.stringify((a||[]).map(x=>[x.name,+x.pct]))===JSON.stringify((b||[]).map(x=>[x.name,+x.pct]));
const needsAlloc=v=>(v.shares||[]).some(x=>x.name==="Չբաշխված")||(UNALLOC_BY[cl(v)]&&(monthOf(v)||"")<"2017"&&sameSh(v.shares,UNALLOC_TO));
const AUTO_RX=/(automatic reply|auto[- ]?reply|out of (the )?office|business trip|on (annual )?leave|on vacation|be responded (to )?with (a )?delay|away (from the office )?until|will be back on|ավտոմատ պատասխան|գործուղման մեջ|արձակուրդում եմ)/i;
function split(v){const tt=invTotal(v),o={};invShares(v).forEach(s=>o[s.name]=(o[s.name]||0)+Math.round(tt*s.pct/100));return o}
function dayList(v){if(!v.start_date)return[];const out=[],a=new Date(v.start_date+"T12:00"),b=new Date((v.end_date||v.start_date)+"T12:00");for(let d=new Date(a);d<=b&&out.length<62;d.setDate(d.getDate()+1))out.push(isoD(d));return out}
const monthOf=v=>v.month||(v.end_date||v.start_date||"").slice(0,7)||null;
function monthLabel(k){if(!k)return it("noDate");const [y,m]=k.split("-");return MONTHS[lang][+m-1]+" "+y}
function dateText(v){if(!v.start_date)return it("noDate");const a=new Date(v.start_date+"T12:00"),b=new Date((v.end_date||v.start_date)+"T12:00"),M=MONTHS[lang];
  if(v.start_date===(v.end_date||v.start_date))return M[a.getMonth()]+" "+a.getDate()+", "+a.getFullYear();
  if(a.getMonth()===b.getMonth()&&a.getFullYear()===b.getFullYear())return M[a.getMonth()]+" "+a.getDate()+"–"+b.getDate()+", "+a.getFullYear();
  return M[a.getMonth()]+" "+a.getDate()+" – "+M[b.getMonth()]+" "+b.getDate()+", "+b.getFullYear()}
function pNames(){const out=[];curShares().forEach(s=>out.includes(s.name)||out.push(s.name));IS.inv.forEach(v=>invShares(v).forEach(s=>out.includes(s.name)||out.push(s.name)));return out}
const isTax=n=>curShares().some(s=>s.name===n&&s.tax)||IS.inv.some(v=>invShares(v).some(s=>s.name===n&&s.tax));
function agg(list){const o={_total:0};list.forEach(v=>{o._total+=invTotal(v);const s=split(v);for(const k in s)o[k]=(o[k]||0)+s[k]});return o}
function years(){const ys=new Set([new Date().getFullYear()]);IS.inv.forEach(v=>{const m=monthOf(v);if(m)ys.add(+m.slice(0,4))});return[...ys].sort((a,b)=>b-a)}
const ipill=s=>`<span class="pill ist-${esc(s)}">${esc(it("i_"+s))}</span>`;

async function fetchAllInvoices(){const out=[];for(let i=0;i<100000;i+=1000){const {data,error}=await sb.from("invoices").select("*").order("id").range(i,i+999);if(error||!data)break;out.push(...data);if(data.length<1000)break}return out}
async function loadInvoiceData(){
  const [inv,{data:st},{data:ob},{data:bc},{data:iq},{data:ar}]=await Promise.all([fetchAllInvoices(),sb.from("settings").select("*"),
    sb.from("outbox").select("id,kind,to_addr,subject,invoice_id,new_status,status,error,created_at,sent_at").order("id",{ascending:false}).limit(300),
    sb.from("bot_config").select("secret,last_seen").maybeSingle(),sb.from("inquiries").select("*").order("id",{ascending:false}).limit(200),sb.from("approval_runs").select("*")]);
  IS.inv=inv;IS.hasChecked=inv.some(v=>"checked" in v);IS.outbox=ob||[];IS.bot=bc||null;IS.inq=iq||[];IS.runs=ar||[];const m={};(st||[]).forEach(r=>m[r.key]=r.value);IS.email=m.email||{};IS.shares=m.shares||null;IS.tpl=m.invoice_template||{};IS.folders=m.client_folders||{};if(Array.isArray(m.menu_order)&&JSON.stringify(m.menu_order)!==JSON.stringify(menuOrder())){try{localStorage.setItem("ae_menu",JSON.stringify(m.menu_order))}catch(e){}}IS.pay=Array.isArray(m.payouts)?m.payouts:[];IS.payM=m.payouts_m&&typeof m.payouts_m==='object'?m.payouts_m:{};
  if(!IS.dirInit){IS.dirInit=true;await initDir()}
  setTimeout(syncDir,0);
}

/* ----- computer folder (Chrome / Edge: File System Access API) ----- */
const FS_OK=typeof window.showDirectoryPicker==="function";
function idb(){return new Promise((res,rej)=>{const r=indexedDB.open("ae-fs",1);r.onupgradeneeded=()=>r.result.createObjectStore("h");r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
async function idbGet(k){try{const db=await idb();return await new Promise(res=>{const q=db.transaction("h").objectStore("h").get(k);q.onsuccess=()=>res(q.result||null);q.onerror=()=>res(null)})}catch(_){return null}}
async function idbSet(k,v){try{const db=await idb();db.transaction("h","readwrite").objectStore("h").put(v,k)}catch(_){}}
async function initDir(){if(!FS_OK)return;IS.since=await idbGet("since");IS.saved=(await idbGet("saved"))||{};if(!IS.since){IS.since=new Date().toISOString();await idbSet("since",IS.since)}IS.dir=await idbGet("root");if(IS.dir){try{IS.dirOk=(await IS.dir.queryPermission({mode:"readwrite"}))==="granted"}catch(_){IS.dir=null;IS.dirOk=false}}}
async function connectDir(){try{const h=await window.showDirectoryPicker({id:"ae-root",mode:"readwrite",startIn:"desktop"});
  if(Object.values(IS.folders).some(f=>f.trim()===h.name.trim())){toast(it("dirWrong"));return false}
  IS.dir=h;IS.dirOk=true;await idbSet("root",h);render();return true}catch(_){return false}}
/* imported from the computer folder and never edited since → the file is already there */
const fromFolderUntouched=v=>v.source_file&&v.created_at&&Math.abs(new Date(v.updated_at)-new Date(v.created_at))<120000;
const pendingSave=()=>IS.dir&&IS.since?IS.inv.filter(v=>["approved","accountant"].includes(v.status)&&monthOf(v)&&v.updated_at&&v.updated_at>IS.since&&!fromFolderUntouched(v)&&IS.saved[v.id]!==v.updated_at):[];
async function syncDir(){if(IS.syncing||!IS.dir||!IS.dirOk)return;const l=pendingSave();if(!l.length)return;IS.syncing=true;let n=0,last="";
  for(const v of l){try{last=await saveToDir(v);IS.saved[v.id]=v.updated_at;n++}catch(err){console.error(err)}}
  await idbSet("saved",IS.saved);IS.syncing=false;if(n)toast(n===1?it("savedTo")+last:n+" "+it("nSaved"));if(S.tab==="invoices"&&!IS.edit)render()}
async function ensureDir(){if(!IS.dir)return false;if(IS.dirOk)return true;try{IS.dirOk=(await IS.dir.requestPermission({mode:"readwrite"}))==="granted"}catch(_){IS.dirOk=false}return IS.dirOk}
async function subDir(parent,want,match){for await(const [n,h] of parent.entries()){if(h.kind==="directory"&&match(n.trim()))return h}return parent.getDirectoryHandle(want,{create:true})}
const clientFolder=c=>(IS.folders[c]||c).trim();
function fileName(v){return xlsxFileName({...v,month:monthOf(v)})}
let LOGO=null;
async function logoBytes(){if(LOGO===null){try{const r=await fetch("/favicon-192.png");LOGO=r.ok?await r.arrayBuffer():false}catch(_){LOGO=false}}return LOGO}
const eqList=()=>S.equipment.filter(e=>e.active!==false).map(e=>({name:e.name_en&&e.name_hy?e.name_en+" / "+e.name_hy:(e.name_hy||e.name_en),price:e.price}));
async function wordBlob(v){
  const xv={...v,client:cl(v),month:monthOf(v)};
  if(window.JSZip){const logo=await logoBytes(),parts=xlsxParts(xv,IS.tpl||{},eqList(),!!logo),z=new JSZip();for(const k in parts)z.file(k,parts[k]);if(logo)z.file("xl/media/logo.png",logo);
    return z.generateAsync({type:"blob",mimeType:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"})}
  return new Blob(["\ufeff"+wordHtml(v)],{type:"application/msword"})}
const realName=v=>window.JSZip?fileName(v):fileName(v).replace(/\.xlsx$/,".doc");
async function download(v){const b=await wordBlob(v),a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=realName(v);document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
async function saveToDir(v){const m=monthOf(v);if(!m)throw new Error("nomonth");const [y,mm]=m.split("-"),c=cl(v),cf=clientFolder(c);
  const base=await subDir(IS.dir,cf,n=>n===cf||n.toLowerCase()===c.toLowerCase());
  const yd=await subDir(base,y,n=>n===y);
  const md=await subDir(yd,mm+" "+MONTHS.hy[+mm-1],n=>n===mm||n.startsWith(mm+" "));
  const blob=await wordBlob(v),fn=realName(v),fh=await md.getFileHandle(fn,{create:true}),w=await fh.createWritable();await w.write(blob);await w.close();
  return [cf,y,md.name.trim(),fn].join(" / ")}
async function saveFile(v,quiet){if(!monthOf(v)){toast(it("needMonth"));return}
  if(!FS_OK){if(!quiet)download(v);return}
  if(!IS.dir){if(quiet||!(await connectDir()))return}
  if(!(await ensureDir())){if(!quiet)toast(it("dirFail"));return}
  try{const p=await saveToDir(v);toast(it("savedTo")+p)}catch(err){console.error(err);toast(it("dirFail"))}}

/* ----- views ----- */
function shareCards(a){return `<div class="shares">${pNames().filter(n=>a[n]||curShares().some(s=>s.name===n)).map(n=>{const s=curShares().find(x=>x.name===n);return `<div class="share ${isTax(n)?"tax":""}"><span class="nm">${esc(n)}</span><span class="pc">${s?s.pct+"%":""}</span><span class="amt num">${fmt(a[n])} ${t("amd")}</span></div>`}).join("")}</div>`}
function invCard(v,noClient){return `<div class="invw"><button class="inv" data-inv="${v.id}"><span class="ttl">${it("invNo")} #${esc(v.num)}${noClient?"":` · <span class="muted">${esc(cl(v))}</span>`}</span><span class="num ttl">${fmt(invTotal(v))} ${t("amd")}</span><span class="sub">${esc(dateText(v))}${v.order_id?" · "+it("orderRef")+" #"+v.order_id:""}</span><span>${v.checked===false?`<span class="pill ist-manager">⚠ ${esc(it("unchecked"))}</span> `:""}${ipill(v.status)}</span></button><button type="button" class="igb${isG(v)?" on":""}" data-ig="${v.id}" aria-pressed="${isG(v)}" title="${isG(v)?(lang==="en"?"G invoice: only tax is kept, the rest goes to G. Tap to undo":"G հաշիվ. պահվում է միայն հարկը, մնացածը՝ G-ին։ Սեղմիր՝ չեղարկելու համար"):(lang==="en"?"Mark as G: only tax is kept, the rest goes to G":"Նշել G. կպահվի միայն հարկը, մնացածը կգնա G-ին")}">G</button><button type="button" class="idel" data-idel="${v.id}" title="${it("del")}" aria-label="${it("del")} #${esc(v.num)}"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6"/></svg><span>${it("del")}?</span></button></div>`}
function clientStats(){const m={};IS.inv.forEach(v=>{const c=cl(v),o=m[c]=m[c]||{name:c,n:0,tot:0,min:"",max:""},y=(monthOf(v)||"").slice(0,4);o.n++;o.tot+=invTotal(v);if(y){if(!o.min||y<o.min)o.min=y;if(!o.max||y>o.max)o.max=y}});
  return Object.values(m).sort((a,b)=>b.max.localeCompare(a.max)||b.tot-a.tot)}
const clientNames=()=>clientStats().map(c=>c.name);
function dirBar(){if(!FS_OK)return `<p class="muted dirbar">${it("dirNo")}</p>`;
  if(!IS.dir)return `<div class="dirbar row"><span class="muted">📁 ${it("dirOff")}</span><button class="btn sm" id="dirConnect">${it("connectDir")}</button><span class="muted" style="flex-basis:100%">${it("dirHint")}</span></div>`;
  const pend=pendingSave().length;
  return `<div class="dirbar row"><span>📁 ${it("dirOn")}: <b>${esc(IS.dir.name)}</b></span>${pend&&!IS.dirOk?`<b>${pend} ${it("nWaiting")}</b>`:""}${IS.dirOk?"":`<button class="btn sm pri" id="dirAllow">${it("allowDir")}</button>`}<button class="btn sm" id="dirConnect">${it("changeDir")}</button></div>`}
function wfBar(c,ym){const tp=IS.tpl||{};if(c!==(tp.workflowClient||"Hilton"))return"";const r=IS.runs.find(x=>x.client===c&&x.month===ym);
  const q=IS.outbox.some(o=>o.kind==="workflow"&&o.status==="queued"&&o.subject.endsWith(":"+c+":"+ym));
  return `<div class="wfbar row">${r?`<span class="pill ist-${r.status==="sent_to_accountant"?"accountant":r.status==="needs_review"?"manager":"approved"}">${esc(it("r_"+r.status))}</span>`:""}${q?`<span class="muted">${it("wfQ")}</span>`:""}
  ${r&&r.reply_text?`<details style="flex-basis:100%"><summary class="muted" style="cursor:pointer">${esc((tp.managerName?tp.managerName+": ":"")+r.reply_text.slice(0,80))}</summary><pre style="white-space:pre-wrap;font:inherit;margin:6px 0">${esc(r.reply_text)}</pre></details>`:""}
  <span class="sp" style="flex:1"></span><button class="btn sm" data-wf="manager:${esc(c)}:${ym}">✉ ${it("wfTo")}</button><button class="btn sm" data-wf="accountant:${esc(c)}:${ym}">✉ ${it("wfAcc")}</button></div>`}
function crumbs(){let h=`<nav class="crumbs"><button data-crumb="root" ${IS.client?"":'aria-current="page"'}>${it("orgs")}</button>`;
  if(IS.client)h+=`<span>›</span><button data-crumb="client" ${IS.iyear?"":'aria-current="page"'}>${esc(IS.client)}</button>`;
  const ms=IS.imonths||[];
  if(IS.iyear)h+=`<span>›</span><button data-crumb="year" ${ms.length?"":'aria-current="page"'}>${IS.iyear}</button>`;
  if(IS.iyear&&ms.length)h+=`<span>›</span><button aria-current="page">${esc(ms.length>3?ms.length+" "+it("monthsN"):ms.map(m=>MONTHS[lang][m-1]).join(", "))}</button>`;return h+`</nav>`}
function vInvoices(){
  if(IS.edit)return vInvEditor();
  let h=`<div class="row" style="margin-bottom:12px">${crumbs()}<span class="sp" style="flex:1"></span><button class="btn pri" id="invNew">${it("newInv")}</button></div>`;
  if(!IS.client){h+=dirBar();
    if(!IS.inv.length)return h+`<div class="empty">${it("noInv")}</div>`;
    return h+`<div class="orgs">${clientStats().map(c=>`<button class="org" data-org="${esc(c.name)}"><span class="fold" aria-hidden="true"></span><b>${esc(c.name)}</b><span class="muted">${c.min&&c.min!==c.max?c.min+"–"+c.max:c.min||it("noDate")} · ${c.n} ${it("nInv")}</span><span class="num amt">${fmt(c.tot)} ${t("amd")}</span></button>`).join("")}</div>`}
  const mine=IS.inv.filter(v=>cl(v)===IS.client);
  if(!IS.iyear){const now=new Date().getFullYear(),last=Math.max(now,...mine.map(v=>+(monthOf(v)||"0").slice(0,4)));let ys=[];for(let y=last;y>=FIRST_YEAR;y--)ys.push(y);
    const a=agg(mine);h+=`<div class="row" style="margin:6px 0 4px"><b class="num" style="font-size:1.6rem">${fmt(a._total)} ${t("amd")}</b><span class="muted">${mine.length} ${it("nInv")}</span></div>`;
    h+=`<div class="months">${ys.map(y=>{const l=mine.filter(v=>(monthOf(v)||"").startsWith(y+"-"));return `<button class="mo ${l.length?"has":""}" data-iy="${y}"><b>📁 ${y}</b><span>${l.length} ${it("nInv")}</span><span class="num">${fmt(agg(l)._total)}</span></button>`}).join("")}</div>`;
    const und=mine.filter(v=>!monthOf(v));if(und.length)h+=`<h2>${it("noDate")}</h2><div class="list">${und.map(v=>invCard(v,1)).join("")}</div>`;
    return h}
  const yearList=mine.filter(v=>(monthOf(v)||"").startsWith(IS.iyear+"-"));
  const mcount=m=>yearList.filter(v=>monthOf(v)===IS.iyear+"-"+pad(m)).length,sel=IS.imonths||[];
  const last=Math.max(new Date().getFullYear(),...mine.map(v=>+(monthOf(v)||"0").slice(0,4))),yopts=[];for(let y=last;y>=FIRST_YEAR;y--)yopts.push(y);
  h+=`<div class="row" style="margin:4px 0 8px"><label class="ysel">${it("year")}<select id="ySel">${yopts.map(y=>`<option value="${y}" ${y===IS.iyear?"selected":""}>${y}</option>`).join("")}</select></label><span class="muted" style="font-size:.85rem">${it("monthsHint")}</span></div>`;
  h+=`<div class="filters mfil"><button data-im="0" aria-pressed="${!sel.length}">${it("allMonths")}</button>${MONTHS[lang].map((nm,i)=>{const n=mcount(i+1);return `<button data-im="${i+1}" aria-pressed="${sel.includes(i+1)}" ${n?"":'class="mz"'}>${esc(nm)}${n?` <span class="mc">${n}</span>`:""}</button>`}).join("")}</div>`;
  const list=sel.length?yearList.filter(v=>sel.includes(+String(monthOf(v)).slice(5,7))):yearList;
  if(!list.length)return h+`<div class="empty">${it("noInvYear")}</div>`;
  const a=agg(list);h+=`<div class="row" style="margin:6px 0 4px"><b class="num" style="font-size:1.6rem">${fmt(a._total)} ${t("amd")}</b><span class="muted">${list.length} ${it("nInv")}</span>${gSplit(list)}</div>`+shareCards(a);
  // inside a month: by invoice number, #001 at the top; a deleted number stays as an empty slot (the next new invoice takes it)
  const g={};[...list].sort(byNum).forEach(v=>{const k=monthOf(v);(g[k]=g[k]||[]).push(v)});
  return h+Object.keys(g).sort((a,b)=>b.localeCompare(a)).map(k=>`<h2>📁 ${esc(monthLabel(k))} · <span class="num">${fmt(agg(g[k])._total)}</span> ${t("amd")}${gSplit(g[k],1)}</h2>${wfBar(IS.client,k)}<div class="list">${withGaps(g[k])}</div>`).join("");
}
function lineRow(l){return `<div class="iline"><label class="ln">${it("line")}<span class="combo"><input class="lName" data-combo="eq" autocomplete="off" value="${esc(l.name||"")}"><button type="button" class="cbtn" tabindex="-1" aria-label="${lang==="en"?"Show list":"Ցույց տալ ցանկը"}">▾</button></span></label><label>${t("price")}<input class="lPrice" type="number" min="0" inputmode="numeric" value="${l.price??""}"></label><label>${t("qty")}<input class="lQty" type="number" min="0" inputmode="numeric" value="${l.qty??1}"></label><span class="lt num">${fmt((+l.price||0)*(+l.qty||0))}</span><button type="button" class="btn sm danger lX" aria-label="${it("del")}">✕</button></div>`}
function vInvEditor(){
  const v=IS.edit,isNew=!v.id;
  let h=`<div class="row" style="margin-bottom:12px"><button class="btn sm" id="invBack">‹ ${t("back")}</button><h1 style="margin:0">${isNew?it("newInv").replace("+ ",""):it("invNo")+" #"+esc(v.num)}</h1></div>
  <form id="fInv" class="card"><div class="fg"><label>${it("client")}<span class="combo"><input id="iClient" data-combo="cl" autocomplete="off" value="${esc(cl(v))}" required><button type="button" class="cbtn" tabindex="-1" aria-label="${lang==="en"?"Show list":"Ցույց տալ ցանկը"}">▾</button></span></label><label>${it("num")}<input id="iNum" value="${esc(v.num)}" required></label><label>${it("repMonth")}<input id="iMonth" type="month" value="${esc(v.month||"")}"></label><label>${t("start")}<input id="iS" type="date" value="${esc(v.start_date||"")}"></label><label>${t("end")}<input id="iE" type="date" value="${esc(v.end_date||"")}"></label></div>

  <h2>${t("items")}</h2><div class="ilines" id="iLines">${(v.lines||[]).map(lineRow).join("")}</div><div><button type="button" class="btn sm" id="iAdd">${it("addLine")}</button></div>
  <div class="row" style="margin-top:6px"><span class="muted">${it("total")}</span><b class="num" id="iTot" style="font-size:1.4rem">${fmt(invTotal(v))} ${t("amd")}</b></div><div class="shares" id="iSplit"></div>
  <h2>${it("status")}</h2><div class="filters" id="iSt">${["draft","manager","approved","accountant"].map(s=>`<button type="button" data-ist="${s}" aria-pressed="${(v.status||"draft")===s}">${it("i_"+s)}</button>`).join("")}</div>
  <label>${it("note")}<textarea id="iNote" rows="3">${esc(v.note||"")}</textarea></label>
  ${v.thread_id?`<p style="margin:4px 0 0"><a class="btn sm" target="_blank" rel="noopener" href="https://mail.google.com/mail/u/?authuser=armequipment%40gmail.com#all/${encodeURIComponent(v.thread_id)}">✉ ${lang==="en"?"Open the original email (Gmail)":"Բացել բնօրինակ նամակը (Gmail)"}</a></p>`:""}
  <div class="row"><button class="btn pri">${t("save")}</button><button type="button" class="btn" id="iWord">${it("word")}</button><button type="button" class="btn" id="iSaveDir">📁 ${it("saveDir")}</button><button type="button" class="btn" data-send="manager">✉ ${it("toMgr")}</button><button type="button" class="btn" data-send="accountant">✉ ${it("toAcc")}</button><button type="button" class="btn" id="iCopy">${it("copyMail")}</button><span class="sp" style="flex:1"></span>${isNew?"":`<button type="button" class="btn danger" id="iDel">${it("del")}</button>`}</div>
  <div id="iConfirm"></div>${mailLog(v)}</form>`;
  return h;
}
const dtm=x=>x?new Date(x).toLocaleString(lang==="en"?"en-GB":"hy-AM",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"}):"";
const opill=s=>`<span class="pill ist-${s==="sent"?"accountant":s==="error"?"manager":"draft"}">${esc(it("o_"+s))}</span>`;
function mailLog(v){const l=v.id?IS.outbox.filter(o=>o.invoice_id===v.id):[];if(!l.length)return"";
  return `<h2>${it("mailLog")}</h2><div class="list">${l.map(o=>`<div class="row" style="font-size:.88rem">${opill(o.status)}<span>${esc(o.to_addr)}</span><span class="muted">${esc(dtm(o.sent_at||o.created_at))}</span>${o.error?`<span class="muted">${esc(o.error.slice(0,140))}</span>`:""}</div>`).join("")}</div>`}
function readInv(){const v=IS.edit;v.client=$("#iClient").value.trim()||"Hilton";v.num=$("#iNum").value.trim();v.month=$("#iMonth").value||null;v.start_date=$("#iS").value||null;v.end_date=$("#iE").value||v.start_date;v.note=$("#iNote").value;
  v.lines=[...document.querySelectorAll("#iLines .iline")].map(r=>({name:r.querySelector(".lName").value.trim(),price:+r.querySelector(".lPrice").value||0,qty:+r.querySelector(".lQty").value||0}));return v}
function invTotals(){if(!$("#iLines"))return;const v=readInv();document.querySelectorAll("#iLines .iline").forEach((r,i)=>r.querySelector(".lt").textContent=fmt(v.lines[i].price*v.lines[i].qty));$("#iTot").textContent=fmt(invTotal(v))+" "+t("amd");
  const s=split(v);$("#iSplit").innerHTML=invShares(v).map(x=>`<div class="share ${x.tax?"tax":""}"><span class="nm">${esc(x.name)}</span><span class="pc">${x.pct}%</span><span class="amt num">${fmt(s[x.name])}</span></div>`).join("")}

function vCalendar(){
  if(!IS.cal){const d=new Date();IS.cal={y:d.getFullYear(),m:d.getMonth()}}
  const {y,m}=IS.cal,byDay={};IS.inv.forEach(v=>dayList(v).forEach(d=>(byDay[d]=byDay[d]||[]).push(v)));
  const off=(new Date(y,m,1).getDay()+6)%7,n=new Date(y,m+1,0).getDate();
  const mDays=Object.keys(byDay).filter(d=>d.startsWith(y+"-"+pad(m+1))),yDays=Object.keys(byDay).filter(d=>d.startsWith(y+"-"));
  let h=`<div class="row"><button class="btn sm" id="cPrev" aria-label="‹">‹</button><h1 style="margin:0;min-width:170px;text-align:center">${MONTHS[lang][m]} ${y}</h1><button class="btn sm" id="cNext" aria-label="›">›</button><span class="sp" style="flex:1"></span><span class="muted">${it("workDays")}: <b>${mDays.length}</b> ${it("thisMonth")} · <b>${yDays.length}</b> ${y}</span></div>
  <div class="calwrap"><div class="cal">${WD[lang].map(w=>`<div class="dh">${w}</div>`).join("")}${"<div class='c e'></div>".repeat(off)}`;
  for(let d=1;d<=n;d++){const k=y+"-"+pad(m+1)+"-"+pad(d),w=byDay[k];h+=`<button class="c ${w?"w":""} ${k===todayIso?"today":""}" ${w?`data-day="${k}"`:"tabindex='-1'"}>${d}</button>`}
  h+=`</div>`;
  h+=`<div class="calside"><h2 style="margin-top:0">${y}</h2><div class="months">${MONTHS[lang].map((nm2,i)=>{const dd=yDays.filter(d=>d.slice(5,7)===pad(i+1)).length;return `<button class="mo ${dd?"has":""} ${i===m?"cur":""}" data-mo="${i}"><b>${nm2}</b><span>${dd} ${it("days")}</span></button>`}).join("")}</div></div></div>`;
  const pick=IS.dayPick&&byDay[IS.dayPick]?IS.dayPick:null;const show=pick?byDay[pick]:[...new Set(mDays.flatMap(d=>byDay[d]))];
  h+=`<h2>${pick?esc(pick):it("monthWork")}</h2>`+(show.length?`<div class="list">${show.map(invCard).join("")}</div>`:`<div class="empty">${it("noWork")}</div>`);
  return h;
}

function vIncome(){
  const ys=years(),sel=IS.pyear,pc=IS.pclient,base=pc==="all"?IS.inv:IS.inv.filter(v=>cl(v)===pc);let list=base;if(sel!=="all")list=list.filter(v=>(monthOf(v)||"").startsWith(sel+"-"));
  const a=agg(list),N=pNames();
  let h=`<div class="filters">${["all",...clientNames()].map(c=>`<button data-pc="${esc(c)}" aria-pressed="${pc===c}">${c==="all"?it("allOrgs"):esc(c)}</button>`).join("")}</div><div class="filters">${["all",...ys].map(y=>`<button data-py="${y}" aria-pressed="${String(sel)===String(y)}">${y==="all"?it("allYears"):y}</button>`).join("")}</div>
  <div class="row" style="margin:6px 0 14px"><b class="num" style="font-size:1.9rem">${fmt(a._total)} ${t("amd")}</b><span class="muted">${it("yearIncome")} · ${list.length}</span></div>${shareCards(a)}`;
  {const un=IS.inv.filter(needsAlloc);if(un.length){const yr=[...new Set(un.map(v=>(monthOf(v)||"").slice(0,4)).filter(Boolean))].sort();
    h+=`<div class="alert gold" style="margin:6px 0 16px;cursor:default"><span class="ic">🧮</span><span class="tx"><b>${un.some(v=>(v.shares||[]).some(x=>x.name==="Չբաշխված"))?(lang==="en"?"Unallocated invoices":"Չբաշխված հաշիվներ"):(lang==="en"?"Fix the split (without Emma)":"Ուղղել բաշխումը (առանց Էմմայի)")}: ${un.length} · ${fmt(un.reduce((a,v)=>a+invTotal(v),0))} ${t("amd")}</b><span>${esc(yr.join(", "))} · ${un.some(v=>!UNALLOC_BY[cl(v)])?(lang==="en"?"split them as ":"բաշխել որպես ")+UNALLOC_TO.map(x=>x.name+" "+x.pct+"%").join(", "):""}${Object.entries(UNALLOC_BY).filter(([c])=>un.some(v=>cl(v)===c)).map(([c,sh])=>`<br>${esc(c)} (${un.filter(v=>cl(v)===c).length}) → ${sh.map(x=>x.name+" "+x.pct+"%").join(", ")}`).join("")}</span></span><button class="btn sm pri" data-unalloc="ask">${lang==="en"?"Allocate":"Բաշխել"}</button></div><div id="unConfirm"></div>`}}
  h+=vPayouts(sel!=="all"?String(sel):todayIso.slice(0,4));
  if(sel!=="all"){h+=`<h2>${it("byMonth")} · ${sel}</h2><div class="tw"><table><thead><tr><th>${it("month")}</th><th class="r">${it("total")}</th>${N.map(n=>`<th class="r">${esc(n)}</th>`).join("")}<th class="r">${it("days")}</th></tr></thead><tbody>`;
    for(let m=1;m<=12;m++){const l=list.filter(v=>monthOf(v)===sel+"-"+pad(m)),x=agg(l),dd=new Set(l.flatMap(dayList)).size;h+=`<tr><td>${MONTHS[lang][m-1]}</td><td class="r num">${fmt(x._total)}</td>${N.map(n=>`<td class="r num">${fmt(x[n])}</td>`).join("")}<td class="r num">${dd}</td></tr>`}
    h+=`<tr><td><b>${it("total")}</b></td><td class="r num"><b>${fmt(a._total)}</b></td>${N.map(n=>`<td class="r num"><b>${fmt(a[n])}</b></td>`).join("")}<td></td></tr></tbody></table></div>`}
  h+=`<h2>${it("byYear")}</h2><div class="tw"><table><thead><tr><th>${it("year")}</th><th class="r">${it("total")}</th>${N.map(n=>`<th class="r">${esc(n)}</th>`).join("")}</tr></thead><tbody>`;
  ys.forEach(y=>{const x=agg(base.filter(v=>(monthOf(v)||"").startsWith(y+"-")));h+=`<tr><td>${y}</td><td class="r num">${fmt(x._total)}</td>${N.map(n=>`<td class="r num">${fmt(x[n])}</td>`).join("")}</tr>`});
  const und=base.filter(v=>!monthOf(v));if(und.length){const x=agg(und);h+=`<tr><td>${it("noDate")}</td><td class="r num">${fmt(x._total)}</td>${N.map(n=>`<td class="r num">${fmt(x[n])}</td>`).join("")}</tr>`}
  const all=agg(base);h+=`<tr><td><b>${it("allYears")}</b></td><td class="r num"><b>${fmt(all._total)}</b></td>${N.map(n=>`<td class="r num"><b>${fmt(all[n])}</b></td>`).join("")}</tr></tbody></table></div>`;
  if(pc==="all"){h+=`<h2>${it("byClient")}${sel!=="all"?" · "+sel:""}</h2><div class="tw"><table><thead><tr><th>${it("client")}</th><th class="r">${it("nInv")}</th><th class="r">${it("total")}</th>${N.map(n=>`<th class="r">${esc(n)}</th>`).join("")}</tr></thead><tbody>`;
    clientNames().forEach(c=>{const l=list.filter(v=>cl(v)===c);if(!l.length)return;const x=agg(l);h+=`<tr><td>${esc(c)}</td><td class="r num">${l.length}</td><td class="r num">${fmt(x._total)}</td>${N.map(n=>`<td class="r num">${fmt(x[n])}</td>`).join("")}</tr>`});
    h+=`</tbody></table></div>`}
  if(und.length)h+=`<p class="msg info">${und.length} ${it("undatedNote")}</p>`;
  h+=`<h2>${it("sharesT")}</h2><p class="muted">${it("sharesHint")}</p><form id="fShares" class="card"><div id="shRows" class="list">${curShares().map(shRow).join("")}</div><div class="row" style="margin-top:10px"><button type="button" class="btn sm" id="shAdd">${it("addPerson")}</button><span class="sp" style="flex:1"></span><span id="shSum" class="num"></span><button class="btn pri">${t("save")}</button></div></form>`;
  const tp=IS.tpl||{};
  h+=`<h2>${it("tplT")}</h2><form id="fTpl" class="card"><label>${it("tplClient")}<textarea id="tClient" rows="8">${esc(tp.client||"")}</textarea></label><div class="fg"><label>${it("signer")}<input id="tSign" value="${esc(tp.signer||"")}"></label><label>${it("mgrEmail")}<input id="tMgr" type="text" inputmode="email" value="${esc(tp.managerEmail||"")}"></label><label>${it("accEmail")}<input id="tAcc" type="text" inputmode="email" value="${esc(tp.accountantEmail||"")}"></label><label>${it("mgrName")}<input id="tMgrN" value="${esc(tp.managerName||"")}"></label><label>${it("accName")}<input id="tAccN" value="${esc(tp.accountantName||"")}"></label><label>${it("signerEn")}<input id="tSignEn" value="${esc(tp.signerEn||"")}"></label><label>${it("wfClient")}<input id="tWf" list="clNames2" value="${esc(tp.workflowClient||"Hilton")}"><datalist id="clNames2">${clientNames().map(n=>`<option value="${esc(n)}"></option>`).join("")}</datalist></label></div>
  <label style="flex-direction:row;align-items:center;gap:8px"><input type="checkbox" id="tMe" style="width:auto" ${tp.monthEndAuto!==false?"checked":""}>${it("meAuto")}</label>
  <label style="flex-direction:row;align-items:center;gap:8px"><input type="checkbox" id="tAccA" style="width:auto" ${tp.accountantAuto!==false?"checked":""}>${it("accAuto")}</label>
  <div class="fg"><label>${it("fupDays")}<input id="tFd" type="number" min="1" max="30" value="${esc(tp.followupDays||5)}"></label><label>${it("fupMax")}<input id="tFm" type="number" min="0" max="10" value="${esc(tp.followupMax??6)}"></label><label>${it("reqDomains")}<input id="tRd" value="${esc(tp.requestDomains||"hilton.com")}"></label></div>
  <div><button class="btn pri">${t("save")}</button></div></form>`;
  h+=vEmail();
  return h;
}
/* ----- each share by month + what I transferred (typed in the table) + what is left ----- */
/* ----- each share by month; transfers (any amount, any date) pay off the months from the first one ----- */
const payYear=x=>String(x.year||String(x.date||"").slice(0,4));
function vPayouts(y){
  const en=lang==="en",L=(hy,e2)=>en?e2:hy,yl=IS.inv.filter(v=>(monthOf(v)||"").startsWith(y+"-")),A=agg(yl);
  const P=pNames().filter(n=>!/չբաշխ|unalloc/i.test(n)&&(A[n]||curShares().some(s=>s.name===n)));
  const lastM=y===todayIso.slice(0,4)?+todayIso.slice(5,7):12;
  const mon=[];for(let m=1;m<=lastM;m++){const ym=y+"-"+pad(m);mon.push({m,ym,x:agg(yl.filter(v=>monthOf(v)===ym))})}
  const M=IS.payM||{},tick=(ym,n)=>!!(M[ym]||{})[n];
  const pays=(IS.pay||[]).filter(x=>payYear(x)===y),sent=n=>pays.filter(x=>x.name===n).reduce((a,x)=>a+(+x.amount||0),0);
  const ticked=n=>mon.reduce((a,o)=>a+(tick(o.ym,n)?(o.x[n]||0):0),0),paid=n=>sent(n)+ticked(n);
  const cov={};P.forEach(n=>{let left=sent(n);cov[n]={};mon.forEach(o=>{if(tick(o.ym,n)){cov[n][o.ym]=o.x[n]||0;return}const due=o.x[n]||0,c=Math.min(due,Math.max(0,left));cov[n][o.ym]=c;left-=c})});   // ticked months are paid; transfers go to the rest, first month first
  let h=`<h2>💸 ${L("Բաժիններ և վճարումներ","Shares and payments")} · ${y}</h2><p class="muted">${L("Բոլոր կազմակերպությունների հաշիվներից։ Ամբողջ ամիսը վճարելիս նշիր ☑ գումարի կողքին։ Ցանկացած այլ գումար գրանցիր ներքևում՝ այն կհանվի չնշված ամիսներից՝ սկսելով առաջինից։ ✓ վճարված է, «մնաց»՝ մասնակի։","From all clients’ invoices. Tick ☑ when a whole month is paid. Record any other amount below: it pays off the unticked months from the first. ✓ = paid, “left” = partly paid.")}</p>`;
  if(!P.length)return h;
  h+=`<div class="tw"><table class="paytb"><thead><tr><th>${it("month")}</th><th class="r">${it("total")}</th>${P.map(n=>`<th class="r pgrp">${esc(n)}</th>`).join("")}</tr></thead><tbody>`;
  mon.forEach(({m,ym,x})=>{h+=`<tr><td>${MONTHS[lang][m-1]}</td><td class="r num">${fmt(x._total)}</td>${P.map(n=>{const due=x[n]||0,c=cov[n][ym];
    if(!due)return `<td class="r num pgrp muted">0</td>`;const tk=tick(ym,n);
    const auto=!tk&&c>=due;   // fully covered by recorded transfers → ticked automatically (untick by deleting the transfer)
    const box=`<input type="checkbox" class="pchk${auto?" pauto":""}" data-ym="${ym}" data-n="${esc(n)}"${tk||auto?" checked":""}${auto?` title="${L("Վճարված է փոխանցումով","Paid by a transfer")}"`:""} aria-label="${esc(n)} ${MONTHS[lang][m-1]} ${L("վճարված","paid")}">`;
    const cls=tk||auto?"pdone ptick":c>0?"ppart":"";
    return `<td class="r num pgrp ${cls}"><label class="pck"><span>${fmt(due)}${!tk&&c>0&&c<due?`<small>${L("մնաց","left")} ${fmt(due-c)}</small>`:""}</span>${box}</label></td>`}).join("")}</tr>`});
  h+=`<tr class="psum"><td><b>${L("Ընդամենը","Total")}</b></td><td class="r num"><b>${fmt(A._total)}</b></td>${P.map(n=>`<td class="r num pgrp"><b>${fmt(A[n])}</b></td>`).join("")}</tr>`;
  h+=`<tr class="psum ppaid"><td><b>✓ ${L("Վճարված","Paid")}</b></td><td></td>${P.map(n=>`<td class="r num pgrp"><b>${fmt(paid(n))}</b></td>`).join("")}</tr>`;
  h+=`<tr class="psum punpaid"><td><b>${L("Չվճարված","Unpaid")}</b></td><td></td>${P.map(n=>{const d=(A[n]||0)-paid(n);return `<td class="r num pgrp"><b${d<0?' style="color:var(--ok)"':""}>${d<0?"+"+fmt(-d)+L(" ավել"," over"):fmt(d)}</b></td>`}).join("")}</tr></tbody></table></div>`;
  h+=`<form id="fPay" class="card" style="margin-top:12px"><strong>${L("Գրանցել փոխանցում","Record a transfer")} · ${y}</strong><div class="fg" style="margin-top:8px">
    <label>${L("Ում","To")}<select id="pyN">${P.map(n=>`<option>${esc(n)}</option>`).join("")}</select></label>
    <label>${L("Ամսաթիվ","Date")}<input id="pyD" type="date" value="${todayIso}"></label>
    <label>${L("Գումար, դր.","Amount, AMD")}<input id="pyA" type="number" min="1" step="1" inputmode="numeric" required></label>
    <label>${L("Նշում","Note")}<input id="pyT" placeholder="${L("օր.՝ բանկային փոխանցում, կանխիկ","e.g. bank transfer, cash")}"></label></div>
    <div class="row" style="margin-top:8px"><button class="btn pri">＋ ${L("Ավելացնել","Add")}</button><span class="muted" style="font-size:.85rem">${L(`Կհանվի ${y}-ի չնշված ամիսներից՝ Հունվարից սկսած։`,`Applied to unticked ${y} months from January.`)}</span></div></form>`;
  if(pays.length)h+=`<div class="tw" style="margin-top:10px"><table><thead><tr><th>${L("Ամսաթիվ","Date")}</th><th>${L("Ում","To")}</th><th class="r">${L("Գումար","Amount")}</th><th>${L("Նշում","Note")}</th><th></th></tr></thead><tbody>${[...pays].sort((a,b)=>String(b.date).localeCompare(String(a.date))).map(x=>`<tr><td>${esc(dd2(new Date(x.date+"T12:00:00")))}</td><td>${esc(x.name)}</td><td class="r num">${fmt(x.amount)}</td><td class="muted">${esc(x.note||"")}</td><td class="r"><button class="btn sm danger" data-paydel="${esc(x.id)}" aria-label="${it("del")}">✕</button></td></tr>`).join("")}</tbody></table></div>`;
  return h}
let payT=null;
function setTick(ym,n,on){const M=IS.payM=IS.payM||{};M[ym]=M[ym]||{};if(on)M[ym][n]=true;else delete M[ym][n];if(!Object.keys(M[ym]).length)delete M[ym];
  const y=window.scrollY;render();scrollTo(0,y);
  clearTimeout(payT);payT=setTimeout(async()=>{const {error}=await sb.from("settings").upsert({key:"payouts_m",value:IS.payM});toast(error?t("errGeneric"):t("saved"))},500)}
async function savePay(list){const {error}=await sb.from("settings").upsert({key:"payouts",value:list});if(error){toast(t("errGeneric"));return false}IS.pay=list;toast(t("saved"));render();return true}
function shRow(s){return `<div class="row shr"><input class="shN" value="${esc(s.name)}" style="flex:2;min-width:120px" aria-label="${it("person")}"><input class="shP num" type="number" min="0" max="100" step="0.01" value="${s.pct}" style="flex:1;min-width:80px" aria-label="%"><label style="flex-direction:row;align-items:center;gap:6px"><input type="checkbox" class="shT" style="width:auto" ${s.tax?"checked":""}>${it("tax")}</label><button type="button" class="btn sm danger shX" aria-label="${it("del")}">✕</button></div>`}
function readShares(){return [...document.querySelectorAll("#shRows .shr")].map(r=>({name:r.querySelector(".shN").value.trim(),pct:+r.querySelector(".shP").value||0,tax:r.querySelector(".shT").checked})).filter(s=>s.name)}
function updSum(){const el=$("#shSum");if(!el)return;const s=readShares().reduce((a,x)=>a+x.pct,0);el.textContent=(+s.toFixed(2))+"%";el.style.color=Math.abs(s-100)<0.001?"var(--ok)":"var(--bad)"}

/* ----- Word / email ----- */
function wordHtml(v){const tp=IS.tpl||{},dt2=dateText(v);
  const rows=v.lines.map(l=>`<tr><td>${esc(l.name).replace(/ \/ /g,"<br>")}</td><td align=center>${fmt(l.price)}</td><td align=center>${l.qty}</td><td align=center>${esc(dt2)}</td><td align=center>${fmt(l.price*l.qty)}</td></tr>`).join("");
  return `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><title>Հաշիվ ${esc(v.num)}</title><style>body{font-family:"Sylfaen","Arial",sans-serif;font-size:12pt}td,th{border:1px solid #000;padding:6pt}table{border-collapse:collapse;width:100%}th{font-style:italic}</style></head><body><p align=center style="font-size:20pt">Հաշիվ # ${esc(v.num)}</p><p>${esc(tp.client||"").replace(/\n/g,"<br>")}</p><table><tr><th>Անուն</th><th>Գին</th><th>Հատ</th><th>Ամսաթիվ</th><th>Ընդ.</th></tr>${rows}<tr><td colspan=3 align=center><b>Ընդ. ${fmt(invTotal(v))} դր.</b></td><td colspan=2 style="border:0"></td></tr></table><br><br><p>______________________________<br>${esc(tp.signer||"")}</p></body></html>`}
function mailText(v){return `Հաշիվ #${v.num}\n${dateText(v)}\n\n`+v.lines.map(l=>`${l.name} — ${fmt(l.price)} × ${l.qty} = ${fmt(l.price*l.qty)} դր.`).join("\n")+`\n\nԸնդ. ${fmt(invTotal(v))} դր.\n\n${(IS.tpl||{}).signer||""}`}
// new invoice: the first free number; the database (009_renumber.sql) then renumbers the month by date with no gaps while it is still draft (Armen 2026-12-23)
function nextNum(c,ym){ym=ym||todayIso.slice(0,7);const used=new Set(IS.inv.filter(v=>(!c||cl(v)===c)&&monthOf(v)===ym).map(v=>parseInt(String(v.num).replace(/\D/g,""))||0));let n=1;while(used.has(n))n++;return String(n).padStart(3,"0")}
// total split into our invoices and Gohar's (G) ones, so the month can be checked against the accountant email (Armen 2026-12-13)
function gSplit(l,small){const G=l.filter(isG);if(!G.length)return "";const tot=v=>invTotal(v);const gs=G.reduce((x,v)=>x+tot(v),0),os=l.filter(v=>!isG(v)).reduce((x,v)=>x+tot(v),0);
  const st=small?'font-size:.8rem;font-weight:600':'font-size:.95rem';
  return `<span class="gsplit" style="${st}"><span class="gs-o">${lang==="en"?"Ours":"Մերը"} <b class="num">${fmt(os)}</b> <span class="muted">(${l.length-G.length})</span></span><span class="gs-g">G ${lang==="en"?"(Gohar)":"(Գոհար)"} <b class="num">${fmt(gs)}</b> <span class="muted">(${G.length})</span></span></span>`}
function numOf(v){return parseInt(String(v.num).replace(/\D/g,""))||0}
function byNum(a,b){return numOf(a)-numOf(b)||String(a.num).localeCompare(String(b.num),undefined,{numeric:true})||(a.start_date||"").localeCompare(b.start_date||"")}
function withGaps(l){let out="",prev=0;l.forEach(v=>{const n=numOf(v);for(let k=prev+1;k<n&&k-prev<50;k++)out+=`<div class="ifree" role="note"><b class="num">#${String(k).padStart(3,"0")}</b><span>${lang==="en"?"Free number — the next new invoice of this month gets it":"Ազատ համար — ամսվա հաջորդ նոր հաշիվը կստանա այս համարը"}</span></div>`;if(n)prev=Math.max(prev,n);out+=invCard(v,1)});return out}
function openInvoice(v){IS.edit=JSON.parse(JSON.stringify(v));IS.confirmDel=false;S.tab="invoices";render();invTotals();scrollTo(0,0)}

async function storeInv(v){
  const row={client:v.client,num:v.num,start_date:v.start_date,end_date:v.end_date,month:v.month,lines:v.lines,shares:v.shares&&v.shares.length?v.shares:curShares(),status:v.status||"draft",note:v.note,order_id:v.order_id||null,updated_at:new Date().toISOString()};
  if(IS.hasChecked)row.checked=true;
  const {data,error}=v.id?await sb.from("invoices").update(row).eq("id",v.id).select("id").maybeSingle():await sb.from("invoices").insert(row).select("id").maybeSingle();
  if(error||!data)return false;v.id=data.id;return true}
async function sendInv(kind){const v=readInv();v.lines=v.lines.filter(l=>l.name||+l.price);if(!v.lines.length)return toast(it("needLine"));
    const iss=invIssues(v).filter(i=>i.t!=="dup");if(iss.length)return toast("⚠ "+(lang==="en"?"Incomplete line: ":"Կիսատ տող՝ ")+iss[0].msg);
  const tp=IS.tpl||{},to=((kind==="manager"?tp.managerEmail:tp.accountantEmail)||"").trim();if(!to)return toast(it("noMail"));
  if(!(await storeInv(v)))return toast(t("errGeneric"));
  const dt=dateText(v),body=`Բարև Ձեզ,\n\nԿցված է հաշիվ #${v.num} (${dt})՝ ${fmt(invTotal(v))} դր.։\n\n${mailText(v)}\n\nՀարգանքով՝\n${tp.signer||""}\nArmEquipment · Berry Line ՍՊԸ`;
  const {error}=await sb.from("outbox").insert({kind:"invoice",to_addr:to,subject:`Հաշիվ #${v.num} — ${dt} — ArmEquipment`,body,att_name:fileName(v),invoice_id:v.id,new_status:kind});
  if(error)return toast(t("errGeneric"));toast(it("queued"));IS.edit=null;const m=monthOf(v);IS.client=v.client;IS.iyear=m?+m.slice(0,4):null;await refresh();openInvoice(IS.inv.find(x=>x.id===v.id)||v)}

/* ----- correspondence: one month, step by step ----- */
const LL=(hy,en)=>lang==="en"?en:hy;
const ymAdd=(ym,d)=>{const x=new Date(+ym.slice(0,4),+ym.slice(5,7)-1+d,1);return x.getFullYear()+"-"+pad(x.getMonth()+1)};
const daysSince=x=>x?Math.floor((Date.now()-new Date(x))/864e5):0;
const dd2=d=>pad(d.getDate())+"."+pad(d.getMonth()+1)+"."+d.getFullYear();
const dshort=x=>{if(!x)return"";const d=new Date(x);return dd2(d)+" "+pad(d.getHours())+":"+pad(d.getMinutes())};
function stepRow(n,title,state,body,actions){return `<li class="wstep ${state}"><span class="dot">${state==="ok"?"✓":n}</span><div class="sb"><strong class="stt">${esc(title)}</strong><div>${body}</div>${actions?`<div class="row" style="margin-top:8px">${actions}</div>`:""}</div></li>`}
// year + month chips on the correspondence page: which month the mail is about and what is still to do (Armen 2026-12-13)
function mailMonths(c,ym){const y=+ym.slice(0,4),last=Math.max(new Date().getFullYear(),...IS.inv.filter(v=>cl(v)===c).map(v=>+(monthOf(v)||"0").slice(0,4))),yo=[];for(let k=last;k>=FIRST_YEAR;k--)yo.push(k);
  const L=(hy,en)=>lang==="en"?en:hy;
  const st=m=>{const k=y+"-"+pad(m),l=IS.inv.filter(v=>cl(v)===c&&monthOf(v)===k),r=IS.runs.find(x=>x.client===c&&x.month===k);
    if(!l.length&&!r)return {n:0};
    if(l.some(v=>v.checked===false))return {n:l.length,ic:"❗",cls:"todo",tip:L("Կան չստուգված հաշիվներ","Unchecked invoices")};
    if(!r)return {n:l.length,ic:"✉",cls:"todo",tip:L("Դեռ չի ուղարկվել Էմմային","Not sent to the manager yet")};
    if(r.status==="needs_review")return {n:l.length,ic:"❗",cls:"todo",tip:it("r_needs_review")};
    if(r.status==="sent_to_manager")return {n:l.length,ic:"⏳",cls:"wait",tip:it("r_sent_to_manager")};
    return {n:l.length,ic:"✓",cls:"ok",tip:it("r_"+r.status)}};
  let h=`<div class="row" style="margin:4px 0 8px"><label class="ysel">${it("year")}<select id="mySel">${yo.map(k=>`<option value="${k}" ${k===y?"selected":""}>${k}</option>`).join("")}</select></label><span class="muted" style="font-size:.85rem">✓ ${L("ուղարկված է հաշվապահին","sent to the accountant")} · ⏳ ${L("սպասում ենք Էմմային","waiting for the manager")} · ❗/✉ ${L("անելու բան կա","something to do")}</span></div>`;
  h+=`<div class="filters mfil mmon">${MONTHS[lang].map((nm,i)=>{const s0=st(i+1),k=y+"-"+pad(i+1);return `<button data-mym="${k}" aria-pressed="${k===ym}" class="${s0.n?"":"mz"} ${s0.cls?"ms-"+s0.cls:""}" ${s0.tip?`title="${esc(s0.tip)}"`:""}>${esc(nm)}${s0.n?` <span class="mc">${s0.n}</span>`:""}${s0.ic?` <span class="msi" aria-label="${esc(s0.tip)}">${s0.ic}</span>`:""}</button>`}).join("")}</div>`;
  return h}
function vMail(){
  const tp=IS.tpl||{},c=tp.workflowClient||"Hilton",ym=IS.mailYm||(IS.mailYm=todayIso.slice(0,7));
  const list=IS.inv.filter(v=>cl(v)===c&&monthOf(v)===ym).sort(byNum);
  const a=agg(list),unc=list.filter(v=>v.checked===false),r=IS.runs.find(x=>x.client===c&&x.month===ym)||null;
  const q=k=>IS.outbox.some(o=>o.kind==="workflow"&&o.status==="queued"&&o.subject===k+":"+c+":"+ym);
  const fd=+(tp.followupDays||5),fm=+(tp.followupMax??6);
  const lastDay=new Date(+ym.slice(0,4),+ym.slice(5,7),0);
  const wf=(k,label,cls)=>`<button class="btn sm ${cls||""}" data-wf="${k}:${esc(c)}:${ym}">${label}</button>`;
  let h=`<div class="row" style="margin-bottom:10px"><button class="btn sm" id="mPrev" aria-label="‹">‹</button><h1 style="margin:0;min-width:200px;text-align:center">${esc(c)} · ${esc(monthLabel(ym))}</h1><button class="btn sm" id="mNext" aria-label="›">›</button></div>`;
  h+=mailMonths(c,ym);
  h+=`<div class="row" style="margin:6px 0 4px"><b class="num" style="font-size:1.8rem">${fmt(a._total)} ${t("amd")}</b><span class="muted">${list.length} ${it("nInv")}</span>${gSplit(list)}</div>`+shareCards(a);
  if(unc.length)h+=`<p class="msg err">⚠ ${unc.length} ${it("uncheckedN")}</p>`;
  // stages
  const s2=r&&r.manager_sent_at, s3=r&&r.manager_reply_at, s4=r&&r.accountant_sent_at, s5=r&&r.accountant_reply_at;
  const mFup=r?(r.manager_followups||0):0, aFup=r?(r.accountant_followups||0):0;
  const nextF=(last,n)=>n<fm?it("nextFup")+dd2(new Date(new Date(last).getTime()+fd*864e5)):"";
  const badN=list.filter(v=>invIssues(v).length).length;
  h+=`<ol class="steps">`;
  h+=stepRow(1,it("st1"),list.length?(unc.length?"warn":"ok"):"wait",`${list.length} ${it("nInv")} · <span class="num">${fmt(a._total)}</span> ${t("amd")}${unc.length?` · ⚠ ${unc.length} ${esc(it("unchecked"))}`:""}`,
    `<button class="btn sm" data-mopen="1">${it("openInv")}</button>`);
  h+=stepRow(2,it("st2"),s2?"ok":(q("manager")?"wait":""),s2?`${esc(dshort(r.manager_sent_at))} → ${esc(tp.managerEmail||"")}`:(q("manager")?it("wfQ"):`${it("notYet")}${tp.monthEndAuto!==false?` · ${it("autoAt")}${dd2(lastDay)} 18:00`:""}`),
    s2?"":(badN?`<span class="muted">⛔ ${lang==="en"?"Fix the incomplete invoices first":"Նախ ուղղիր կիսատ հաշիվները"}</span>`:wf("manager","✉ "+it("sendNow"),"pri")));
  h+=stepRow(3,it("st3"),s3?(r.status==="needs_review"?"warn":"ok"):(s2?"wait":""),
    s3?`${esc(dshort(r.manager_reply_at))}${r.reply_text?`<details><summary class="muted" style="cursor:pointer">${esc(r.reply_text.slice(0,90))}</summary><pre class="pre">${esc(r.reply_text)}</pre></details>`:""}${r.status==="needs_review"?`<div class="muted">${esc(it("r_needs_review"))}</div>`:""}`
      :(s2?`${it("waitDays")}: <b>${daysSince(r.manager_last_at||r.manager_sent_at)}</b> · ${it("fups")}: ${mFup}/${fm}${mFup<fm?" · "+nextF(r.manager_last_at||r.manager_sent_at,mFup):""}`:"—"),
    s2&&!s3?wf("followup_manager","↻ "+it("remind"))+`<button class="btn sm" data-mrep="manager">${it("markReplied")}</button>`:
    (s3&&!s4&&AUTO_RX.test(r.reply_text||"")?`<span class="muted">⚠ ${lang==="en"?"This looks like an automatic (out-of-office) reply, not an answer":"Սա ավտոմատ (բացակայության) պատասխան է, ոչ թե Էմմայի պատասխանը"}</span><button class="btn sm pri" data-autoundo="1">↻ ${lang==="en"?"Not a reply — keep reminding":"Պատասխան չէ՝ շարունակել հիշեցումները"}</button>`:""));
  let mc=null;if(s3&&r.reply_text){mc=vMgrCheck(list,r);h+=stepRow("🔍",lang==="en"?"Check against the manager’s reply":"Ստուգում ըստ Էմմայի պատասխանի",mc.state,mc.body,mc.acts)}
  else if(badN)h+=stepRow("🔍",lang==="en"?"Incomplete invoices":"Կիսատ հաշիվներ","warn",`⚠ ${badN} ${lang==="en"?"invoice(s) have a line without name, price or qty":"հաշիվ ունի տող առանց անվան, գնի կամ քանակի"}`,`<button class="btn sm pri" data-mrepair="1">🛠 ${lang==="en"?"Repair":"Ուղղել ինքնաշխատ"}</button>`);
  const block=badN?`<span class="muted">⛔ ${lang==="en"?"Fix the incomplete invoices first":"Նախ ուղղիր կիսատ հաշիվները"}</span>`:"";
  h+=stepRow(4,it("st4"),s4?"ok":(q("accountant")?"wait":""),s4?`${esc(dshort(r.accountant_sent_at))} → ${esc(tp.accountantEmail||"")}`:(q("accountant")?it("wfQ"):it("notYet")),
    block||(s4?wf("accountant","↻ "+(lang==="en"?"Send all again":"Կրկին ուղարկել բոլորը")):(s2?wf("accountant","✉ "+it("sendNow"),mc&&mc.ready?"pri":""):"")));
  /* Armen 2026-12-17: pick exactly which invoices go to the accountant (a missed one, an added one, a corrected one) — not the whole month.
     Ticked by default: not sent to her yet, or changed after the last email to her. */
  if(list.length&&!badN){const sentAt=s4&&r.accountant_sent_at,ch=v=>sentAt&&v.updated_at&&new Date(v.updated_at)>new Date(sentAt),was=v=>v.status==="accountant";
    const pre=v=>s4&&(!was(v)||ch(v));
    const tag=v=>was(v)?(ch(v)?`<span class="pill ist-manager" style="font-size:.72rem">${LL("փոխված","changed")}</span>`:`<span class="pill ist-accountant" style="font-size:.72rem">✓ ${LL("ուղարկված","sent")}</span>`):`<span class="pill ist-draft" style="font-size:.72rem">${LL("չուղարկված","not sent")}</span>`;
    h+=stepRow("☑",LL("Ընտրված հաշիվները՝ հաշվապահին","Selected invoices → accountant"),"",`<span class="muted">${LL("Նշեք միայն այն հաշիվները, որոնք պետք է դուրս գրվեն (օր.՝ բաց թողնված կամ ավելացված հաշիվ)։ Կուղարկվեն միայն նշվածները, ոչ թե ամբողջ ամիսը"+(s4?", նույն նամակաշղթայով։ Ինքնաշխատ նշված են դեռ չուղարկվածները և վերջին նամակից հետո փոխվածները։":"։"),"Tick only the invoices that must be issued (e.g. a missed or an added one). Only the ticked ones are sent, not the whole month"+(s4?", in the same email thread. Ticked for you: not sent yet or changed after the last email.":"."))}</span><fieldset class="row" style="flex-wrap:wrap;gap:12px;margin-top:8px;border:0;padding:0"><legend style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap">${LL("Հաշիվներ","Invoices")}</legend>${list.map(v=>`<label style="display:inline-flex;flex-direction:row;gap:6px;align-items:center;width:auto;margin:0;padding:6px 10px;border:1px solid var(--line,#d5dce7);border-radius:10px;cursor:pointer"><input type="checkbox" style="width:auto;margin:0" class="corrPick" value="${esc(v.num)}" data-tot="${invTotal(v)}"${pre(v)?" checked":""}>#${esc(v.num)} <span class="muted num">${fmt(invTotal(v))}</span> ${tag(v)}</label>`).join("")}</fieldset><div id="corrQ"></div>`,
      `<button class="btn sm pri" data-wfcorr="${esc(c)}:${ym}">✉ ${LL("Ուղարկել նշվածները","Send ticked")}</button>`)}
  h+=stepRow(5,it("st5"),s5?"ok":(s4?"wait":""),
    s5?`${esc(dshort(r.accountant_reply_at))}${r.accountant_reply_text?`<details><summary class="muted" style="cursor:pointer">${esc(r.accountant_reply_text.slice(0,90))}</summary><pre class="pre">${esc(r.accountant_reply_text)}</pre></details>`:""}`
      :(s4?`${it("waitDays")}: <b>${daysSince(r.accountant_last_at||r.accountant_sent_at)}</b> · ${it("fups")}: ${aFup}/${fm}${aFup<fm?" · "+nextF(r.accountant_last_at||r.accountant_sent_at,aFup):""}`:"—"),
    s4&&!s5?wf("followup_accountant","↻ "+it("remind"))+`<button class="btn sm" data-mrep="accountant">${it("markReplied")}</button>`:"");
  h+=`</ol>`;
  // invoices of the month
  h+=`<h2>${it("tInv")} · ${esc(monthLabel(ym))}</h2>`+(list.length?`<div class="tw"><table><thead><tr><th>#</th><th>${lang==="en"?"Date":"Ամսաթիվ"}</th><th>${t("items")}</th><th class="r">${it("total")}</th><th>${it("status")}</th><th></th></tr></thead><tbody>${list.map(v=>`<tr class="clickrow" data-inv="${v.id}"><td>${esc(v.num)}</td><td>${esc(dateText(v))}</td><td class="muted" style="max-width:340px">${esc((v.lines||[]).map(l=>l.qty+"× "+String(l.name).split(/ (?=[Ա-Ֆա-ֆ])/)[0]).join(", "))}</td><td class="r num">${fmt(invTotal(v))}</td><td>${v.checked===false?`<span class="pill ist-manager">⚠ ${esc(it("unchecked"))}</span> `:""}${ipill(v.status)}</td><td class="r"><button type="button" class="igb${isG(v)?" on":""}" data-ig="${v.id}" aria-pressed="${isG(v)}" title="${isG(v)?(lang==="en"?"G invoice: only tax is kept, the rest goes to G. Tap to undo":"G հաշիվ. պահվում է միայն հարկը, մնացածը՝ G-ին։ Սեղմիր՝ չեղարկելու համար"):(lang==="en"?"Mark as G: only tax is kept, the rest goes to G":"Նշել G. կպահվի միայն հարկը, մնացածը կգնա G-ին")}">G</button><button type="button" class="idel" data-idel="${v.id}" title="${it("del")}" aria-label="${it("del")} #${esc(v.num)}"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6"/></svg><span>${it("del")}?</span></button></td></tr>`).join("")}<tr><td colspan="3"><b>${it("total")}</b></td><td class="r num"><b>${fmt(a._total)}</b></td><td></td><td></td></tr></tbody></table></div>`:`<div class="empty">${it("noInvYear")}</div>`);
  if(r&&r.log)h+=`<details style="margin-top:14px"><summary class="muted" style="cursor:pointer">${it("mlog")}</summary><pre class="pre">${esc(r.log)}</pre></details>`;
  if(r)h+=`<div class="row" style="margin-top:10px"><button class="btn sm danger" id="mReset">↺ ${it("mReset")}</button><span class="muted" style="font-size:.85rem">${it("mResetHint")}</span></div><div id="mResetQ"></div>`;
  const prev=IS.runs.filter(x=>x.client===c&&x.month!==ym).sort((a,b)=>b.month.localeCompare(a.month)).slice(0,8);
  if(prev.length)h+=`<h2>${it("prevMonths")}</h2><div class="list">${prev.map(x=>`<button class="inv" data-mym="${x.month}"><span class="ttl">${esc(monthLabel(x.month))}</span><span class="num ttl">${fmt(x.total)} ${t("amd")}</span><span class="sub">${x.invoice_count} ${it("nInv")}</span><span><span class="pill ist-${x.status==="done"?"accountant":x.status==="needs_review"?"manager":"approved"}">${esc(it("r_"+x.status))}</span></span></button>`).join("")}</div>`;
  return h}

/* ----- check the month's invoices against the manager's reply ("Invoice 005: Camera 35 000 x 2 = AMD 70 000 … TOTAL") ----- */
const EQ_RE=[["tv",/\btv\b|television|հեռուստացույց|телевизор/i],["tmic",/table\s*mic|desk\s*mic|conference\s*mic|gooseneck|սեղանի\s*միկր|wired\s*mic|настольн/i],
  ["hmic",/clip|lapel|lavalier|head\s*(set\s*)?mic|կլիպ|петличк/i],["wmic",/wireless|hand\s*held|radio\s*mic|անլար|беспроводн/i],
  ["rx",/head\s*phone|receiver|ear\s*phone|ականջակալ|ընդունիչ|наушник/i],["booth",/booth|խցիկ|кабин/i],
  ["sound",/sound|speaker|pa\s*system|ձայնային|բարձրախոս|звук|колонк/i],["zoom",/zoom|online|hybrid/i],["cam",/camera|տեսախցիկ|камер/i],
  ["proj",/projector|պրոյեկտոր|проектор/i],["screen",/screen|էկրան|экран/i],["pc",/laptop|notebook|computer|նոութբուք|ноутбук/i],
  ["rec",/record|ձայնագր|запис/i],["prompter",/prompter|սուֆլոր|суфлер/i],["tmic",/\bmic(rophone)?s?\b|միկրոֆոն|микрофон/i]];
const eqCode=s=>{for(const [c,re] of EQ_RE)if(re.test(s))return c;return null};
const numsIn=s=>(String(s).match(/\d{1,3}(?:[  ,]\d{3})+(?!\d)|\d+(?:\.\d+)?/g)||[]).map(x=>+x.replace(/[  ,]/g,""));
function parseMgrReply(text){
  text=String(text||"").split(/\n\s*(?:_{5,}|-{5,}|On .{3,200}wrote:|From:\s|>)/)[0];
  const re=/(?:invoice|inv\.?|bill|հաշիվ|сч[её]т)\s*(?:no\.?|number|#|№)?\s*#?\s*0*(\d{1,3})\b/gi,parts=[];let m,last=null,at=0;
  while((m=re.exec(text))){if(last!==null)parts.push({num:last,txt:text.slice(at,m.index)});last=m[1];at=re.lastIndex}
  if(last!==null)parts.push({num:last,txt:text.slice(at)});
  return parts.map(p=>{const o={num:p.num,lines:[],total:null,confirmed:false};
    p.txt.split(/\r?\n/).forEach(raw=>{const s=raw.trim();if(!s)return;
      if(/confirm|approv|\bok\b|correct|հաստատ|верно|подтвер/i.test(s)&&!numsIn(s).length){o.confirmed=true;return}
      const eq=s.indexOf("="),bef=eq>=0?s.slice(0,eq):s,aft=eq>=0?s.slice(eq+1):"",bn=numsIn(bef),an=numsIn(aft);
      if(!bn.length&&!an.length)return;
      if(!/amd|դր|֏|=|[x×*]\s*\d|\d\s*[x×*]/i.test(s)&&Math.max(...bn)<100)return;
      if(/^(total|ընդամենը|ընդ\.|итого|всего)/i.test(s)){o.total=(an.length?an:bn).at(-1);return}
      const name=bef.replace(/\d{1,3}(?:[  ,]\d{3})+(?!\d)|\d+(?:\.\d+)?/g," ").replace(/amd|դր\.?|֏|[x×*:\-–—]/gi," ").replace(/\s+/g," ").trim();
      const multi=/[x×*]/i.test(bef.replace(/[a-z]{2,}/gi,""))&&bn.length>=2;
      const price=multi?bn[0]:null,mults=multi?bn.slice(1):[],calc=multi?mults.reduce((a,b)=>a*b,price):bn.at(-1);
      const amount=an.length?an.at(-1):calc;
      o.lines.push({src:s,name,code:eqCode(name),price,mults,amount,mathOk:!multi||!an.length||calc===amount})});
    return o})}
const MGR_FIX="Ուղղված ըստ Էմմայի պատասխանի",MGR_KEEP="Հաստատված առանց փոփոխության (Էմմայի պատասխանից հետո)";
function checkVsMgr(list,reply,replyAt){
  const parsed=parseMgrReply(reply),res=[];
  list.forEach(v=>{const p=parsed.filter(x=>+x.num===+v.num);const ours=(v.lines||[]).map((l,i)=>({i,l,code:eqCode(l.name),total:(+l.price||0)*(+l.qty||0)}));
    const our=invTotal(v);
    if(!p.length){res.push({v,state:"none",our});return}
    const e={lines:p.flatMap(x=>x.lines),total:p.map(x=>x.total).filter(x=>x!=null).at(-1)??null,confirmed:p.some(x=>x.confirmed)};
    if(!e.lines.length&&e.total==null){res.push({v,state:e.confirmed?"ok":"none",our,conf:e.confirmed});return}
    const used=new Set(),rows=e.lines.map(x=>{
      let c=ours.filter(o=>!used.has(o.i)&&(x.code?o.code===x.code:(o.total===x.amount||(x.price!=null&&+o.l.price===x.price))));
      const o=c.find(o=>o.total===x.amount)||c[0]||null;if(o)used.add(o.i);return {x,o,ok:!!o&&o.total===x.amount}});
    const extra=ours.filter(o=>!used.has(o.i));
    const sum=e.lines.reduce((a,x)=>a+x.amount,0),mgr=e.total!=null?e.total:sum;
    const full=e.total!=null;                                  // a TOTAL line = she listed the whole invoice
    const sane=e.lines.every(x=>x.mathOk)&&(!full||!e.lines.length||sum===e.total);
    let state=mgr===our?"ok":"diff",how="";
    // already handled on the site after her reply: changed to her version, or our version confirmed
    const after=replyAt&&v.updated_at&&new Date(v.updated_at)>=new Date(replyAt),note=String(v.note||"");
    if(state==="diff"&&after&&note.includes(MGR_KEEP)&&note.lastIndexOf(MGR_KEEP)>note.lastIndexOf(MGR_FIX)){state="ok";how="keep"}
    else if(state==="diff"&&after&&note.includes(MGR_FIX)&&!sane){state="ok";how="fix"}
    res.push({v,state,how,our,mgr,rows,extra,full,sane,sum})});
  const unknown=parsed.filter(p=>!list.some(v=>+v.num===+p.num)).map(p=>p.num);
  return {res,unknown}}
/* a line without a real name ("—", "-", empty) or with a zero price/qty is a broken line */
const badName=n=>!String(n||"").replace(/[\s—–\-_.]/g,"");
function nameByPrice(p,pool){if(!(p>0))return null;                // our other lines first, then the price list
  const o=(pool||[]).find(l=>!badName(l.name)&&+l.price===+p);if(o)return o.name;
  const q=S.equipment.filter(e=>+e.price===+p);return q.length===1?((q[0].name_en||"")+" "+(q[0].name_hy||"")).trim():null}
function mergeLines(ls){const out=[];                               // same item, same price → one line with the qty added up
  ls.forEach(l=>{const k=out.find(o=>!badName(o.name)&&o.name===l.name&&+o.price===+l.price);if(k)k.qty=+k.qty+(+l.qty||0);else out.push({...l})});return out}
function invIssues(v){const ls=v.lines||[],out=[];
  ls.forEach((l,i)=>{const n="#"+(i+1);
    if(badName(l.name))out.push({i,t:"name",msg:n+" — անուն չկա ("+fmt(l.price)+" × "+l.qty+")"});
    if(!(+l.price>0))out.push({i,t:"price",msg:n+" — գին չկա"});
    if(!(+l.qty>0))out.push({i,t:"qty",msg:n+" — քանակ չկա"})});
  if(!ls.length)out.push({t:"empty",msg:"հաշիվը դատարկ է"});
  const seen={};ls.forEach(l=>{if(badName(l.name))return;const k=l.name+"|"+l.price;if(seen[k])out.push({t:"dup",msg:"կրկնվող տող՝ "+String(l.name).split(/ (?=[Ա-Ֆա-ֆ])/)[0]+" "+fmt(l.price)});seen[k]=1});
  return out}
function repairLines(ls){                                          // fill missing names by price, then merge duplicates
  const pool=ls.filter(l=>!badName(l.name));
  return mergeLines(ls.map(l=>badName(l.name)?{...l,name:nameByPrice(l.price,pool)||l.name}:l))}
function mgrLines(r){                                          // the invoice lines as the manager wrote them
  const pool=[...r.rows.filter(y=>y.o).map(y=>y.o.l),...r.extra.map(o=>o.l)];
  const out=r.rows.map(({x,o})=>{const q0=x.code&&S.equipment.find(q=>q.code===x.code||eqCode(q.name_en||"")===x.code);
    const same=x.code&&pool.find(l=>eqCode(l.name)===x.code);
    const nm=o?o.l.name:same?same.name:q0?(q0.name_en+" "+q0.name_hy).trim():(nameByPrice(x.price!=null?x.price:x.amount,pool)||x.name||"—");
    if(x.price!=null&&x.mults.length){const q=x.mults.reduce((a,b)=>a*b,1);
      if(x.mathOk)return {name:nm,price:x.price,qty:q};
      return x.amount%q===0?{name:nm,price:x.amount/q,qty:q}:{name:nm,price:x.amount,qty:1}}   // her "= AMD …" wins
    const q=o&&+o.l.qty>0&&x.amount%(+o.l.qty)===0?+o.l.qty:1;return {name:nm,price:x.amount/q,qty:q}});
  if(!r.full)r.extra.forEach(o=>out.push(o.l));
  return repairLines(out)}
function vMgrCheck(list,r){
  const en=lang==="en",L=(hy,e2)=>en?e2:hy,{res,unknown}=checkVsMgr(list,r.reply_text||"",r.manager_reply_at);
  const diff=res.filter(x=>x.state==="diff"),unc=list.filter(v=>v.checked===false);
  const bad=list.map(v=>({v,iss:invIssues(v)})).filter(x=>x.iss.length);
  const auto=AUTO_RX.test(r.reply_text||""),none=res.filter(x=>x.state==="none");   // nothing approved unless she actually confirmed each invoice
  const ready=!auto&&!none.length&&!diff.length&&!unknown.length&&!unc.length&&!bad.length;
  const nm=l=>esc(String(l.name).split(/ (?=[Ա-Ֆա-ֆ])/)[0]);
  let b=`<div class="chkv ${ready?"ok":"warn"}">${ready?"✓ "+L("Բոլոր հաշիվները համաձայնեցված են Էմմայի պատասխանի հետ։ Պատրաստ է Հասմիկին ուղարկելու։","All invoices are agreed with the manager’s reply. Ready to send to the accountant.")
    :"⚠ "+[auto?L("Սա ավտոմատ պատասխան է․ Էմման ոչինչ չի հաստատել","This is an automatic reply: the manager approved nothing"):"",!auto&&none.length?none.length+" "+L("հաշիվ Էմման չի հաստատել","invoice(s) not approved by the manager"):"",diff.length?diff.length+" "+L("հաշիվ չի համընկնում Էմմայի հետ","invoice(s) differ from the manager’s reply"):"",unc.length?unc.length+" "+L("հաշիվ դեռ չստուգված է","invoice(s) still unchecked"):"",bad.length?bad.length+" "+L("հաշիվ կիսատ է (տող առանց անվան, գնի կամ քանակի)","invoice(s) incomplete (a line without name, price or qty)"):"",unknown.length?L("Էմման նշել է հաշիվ, որը չունենք՝ ","Manager mentions invoice(s) we don’t have: ")+unknown.map(n=>"#"+n).join(", "):""].filter(Boolean).join(" · ")}</div>`;
  if(bad.length)b+=`<div class="chkl">${bad.map(({v,iss})=>`<div class="chki diff"><div class="chkh"><button class="lnk" data-inv="${v.id}">#${esc(v.num)}</button><span class="pill ist-manager">✗ ${L("կիսատ","incomplete")}</span></div><div class="chkd">${iss.map(i=>`<div class="bad">✗ ${esc(i.msg)}</div>`).join("")}</div></div>`).join("")}</div>`;
  b+=`<div class="chkl">`;
  res.forEach(x=>{const v=x.v;
    const st=x.state==="ok"?`<span class="pill ist-accountant">✓ ${x.how==="keep"?L("հաստատված մերը","ours confirmed"):x.how==="fix"?L("փոխված ըստ Էմմայի","changed to manager’s"):x.conf&&x.mgr==null?L("հաստատված","confirmed"):L("համընկնում է","matches")}</span>`
      :x.state==="diff"?`<span class="pill ist-manager">✗ ${L("տարբեր է","differs")} (${x.mgr>x.our?"+":""}${fmt(x.mgr-x.our)})</span>`
      :`<span class="pill ist-manager">⏳ ${L("Էմման չի հաստատել","not approved yet")}</span>`;
    b+=`<div class="chki ${x.state}"><div class="chkh"><button class="lnk" data-inv="${v.id}">#${esc(v.num)}</button>${v.checked===false?`<span title="${esc(it("unchecked"))}">⚠</span>`:""}<span class="muted">${L("մերը","ours")} <b class="num">${fmt(x.our)}</b></span><span class="muted">${L("Էմմա","manager")} <b class="num">${x.mgr!=null?fmt(x.mgr):"—"}</b></span>${st}</div>`;
    if(x.state!=="diff"){b+=`</div>`;return}
    const nl=mgrLines(x),nt=nl.reduce((a,l)=>a+l.price*l.qty,0);
    b+=`<div class="chkd">${x.rows.map(({x:e,o,ok})=>`<div class="${ok?"":"bad"}">${ok?"✓":"✗"} ${esc(e.src)}${o?` <span class="muted">— ${L("մերը","ours")}: ${nm(o.l)} ${fmt(o.l.price)} × ${o.l.qty} = ${fmt(o.total)}</span>`:` <span class="muted">— ${L("մեր հաշվում չկա, կավելացվի","not in our invoice, will be added")}</span>`}</div>`).join("")}${x.full?x.extra.map(o=>`<div class="bad">✗ ${nm(o.l)} ${fmt(o.l.price)} × ${o.l.qty} = ${fmt(o.total)} <span class="muted">— ${L("Էմմայի ցուցակում չկա, կհանվի","not in the manager’s list, will be removed")}</span></div>`).join(""):""}
      ${!x.sane?`<div class="muted" style="margin-top:4px">⚠ ${L(`Էմմայի TOTAL-ը (${fmt(x.mgr)}) չի համընկնում իր տողերի գումարին (${fmt(x.sum)})։ «Փոխել»-ից հետո հաշիվը կլինի ${fmt(nt)} դր.։`,`Manager’s TOTAL (${fmt(x.mgr)}) differs from her lines (${fmt(x.sum)}). After “Change” the invoice will be ${fmt(nt)} AMD.`)}</div>`:""}
      <div class="row" style="margin-top:8px;gap:8px"><button class="btn sm pri" data-mfix="${v.id}">✎ ${L("Փոխել ըստ Էմմայի","Change to manager’s")} → ${fmt(nt)}</button><button class="btn sm" data-mkeep="${v.id}">✓ ${L("Հաստատել մերը","Keep ours")} (${fmt(x.our)})</button></div></div></div>`});
  b+=`</div>`;
  const acts=[bad.length?`<button class="btn sm pri" data-mrepair="1">🛠 ${L("Ուղղել կիսատները ինքնաշխատ","Repair incomplete ones")} (${bad.length})</button>`:"",diff.length>1?`<button class="btn sm pri" data-mfix="all">✎ ${L("Փոխել բոլորը ըստ Էմմայի","Change all to manager’s")} (${diff.length})</button><button class="btn sm" data-mkeep="all">✓ ${L("Հաստատել բոլորը առանց փոփոխության","Keep all as they are")} (${diff.length})</button>`:"",
    unc.length&&!diff.length?`<button class="btn sm" data-mchk="1">✓ ${L("Նշել բոլորը ստուգված","Mark all as checked")} (${unc.length})</button>`:""].filter(Boolean).join("");
  return {body:b,acts,ready,bad:bad.length,state:ready?"ok":"warn"}}
async function repairMonth(){
  const tp=IS.tpl||{},c=tp.workflowClient||"Hilton",ym=IS.mailYm,list=IS.inv.filter(v=>cl(v)===c&&monthOf(v)===ym);let n=0,left=0;
  for(const v of list){if(!invIssues(v).length)continue;const lines=repairLines(v.lines||[]);
    if(JSON.stringify(lines)!==JSON.stringify(v.lines)){const {error}=await sb.from("invoices").update({lines,updated_at:new Date().toISOString()}).eq("id",v.id);if(!error)n++}
    if(invIssues({...v,lines}).length)left++}
  toast((n?t("saved")+" · "+n:"")+(left?" · ⚠ "+left+(lang==="en"?" still need a manual fix":" դեռ պետք է ձեռքով ուղղել"):""));await refresh()}
async function applyMgr(ids,keep){
  const tp=IS.tpl||{},c=tp.workflowClient||"Hilton",ym=IS.mailYm,r=IS.runs.find(x=>x.client===c&&x.month===ym);if(!r)return;
  const list=IS.inv.filter(v=>cl(v)===c&&monthOf(v)===ym),{res}=checkVsMgr(list,r.reply_text||"",r.manager_reply_at);
  const todo=res.filter(x=>x.state==="diff"&&(ids==="all"||+ids===x.v.id));let n=0;
  for(const x of todo){const now=new Date().toISOString();let row;
    if(keep)row={note:((x.v.note||"")+"\n"+MGR_KEEP+" "+dd2(new Date())+" — "+fmt(x.our)+" դր. (Էմմա՝ "+fmt(x.mgr)+")").trim().slice(-2000),updated_at:now};
    else{const lines=mgrLines(x),nt=lines.reduce((a,l)=>a+l.price*l.qty,0);
      row={lines,note:((x.v.note||"")+"\n"+MGR_FIX+" "+dd2(new Date())+" ("+fmt(x.our)+" → "+fmt(nt)+" դր.)").trim().slice(-2000),updated_at:now}}
    if(IS.hasChecked)row.checked=true;
    const {error}=await sb.from("invoices").update(row).eq("id",x.v.id);if(!error)n++}
  toast(n?t("saved")+" · "+n:t("errGeneric"));await refresh()}

/* several addresses: any separator → "a@x.am,b@y.am" */
const mails=v=>String(v||"").split(/[\s,;]+/).filter(Boolean).join(",");

/* ----- admin home: welcome, urgent notices, key figures ----- */
function vHome(){
  const en=lang==="en",L=(hy,e)=>en?e:hy,tp=IS.tpl||{},now=new Date(),ym=todayIso.slice(0,7),cy=now.getFullYear();
  const name=(S.profile.full_name||"").split(/\s+/)[0]||"";
  const hr=now.getHours(),greet=hr<12?L("Բարի լույս","Good morning"):hr<18?L("Բարի օր","Good afternoon"):L("Բարի երեկո","Good evening");
  const WDL=en?["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"]:["Կիրակի","Երկուշաբթի","Երեքշաբթի","Չորեքշաբթի","Հինգշաբթի","Ուրբաթ","Շաբաթ"];
  const dstr=WDL[now.getDay()]+", "+now.getDate()+" "+MONTHS[lang][now.getMonth()]+" "+cy;
  const A=[];const add=(lvl,ic,title,sub,go)=>A.push({lvl,ic,title,sub,go});
  // urgent
  const errs=IS.outbox.filter(o=>o.status==="error").length;
  const bot=IS.bot,botAge=bot&&bot.last_seen?(now-new Date(bot.last_seen))/36e5:999;
  if(!bot||botAge>2)add("red","🤖",L("Ռոբոտը չի աշխատում","The robot is not running"),bot&&bot.last_seen?L("Վերջին ստուգումը՝ ","Last check: ")+dtm(bot.last_seen):L("Gmail ռոբոտը դեռ միացված չէ","The Gmail robot is not connected"),"income");
  if(errs)add("red","✉",errs+" "+L("նամակ չի ուղարկվել","email(s) failed to send"),L("Տե՛ս Եկամուտ → Email կապ","See Income → Email link"),"income");
  const nr=IS.runs.filter(r=>r.status==="needs_review");
  nr.forEach(r=>add("red","!",L("Էմման պատասխանել է, պետք է նայել","Manager replied, needs your review")+" — "+monthLabel(r.month),(r.reply_text||"").slice(0,120),"mail:"+r.month));
  const pend=S.clients.filter(c=>c.status==="pending");
  if(pend.length)add("gold","👤",pend.length+" "+L("նոր պատվիրատու սպասում է հաստատման","new client(s) waiting for approval"),pend.slice(0,3).map(c=>c.org||c.full_name||c.email).join(", "),"clients");
  const newO=S.orders.filter(o=>o.status==="new");
  if(newO.length)add("gold","📦",newO.length+" "+L("նոր պատվեր","new order(s)"),newO.slice(0,3).map(o=>"#"+o.id+" · "+(o.start_date||"")).join(", "),"orders");
  const unc=IS.inv.filter(v=>v.checked===false);
  if(unc.length)add("gold","⚠",unc.length+" "+L("չստուգված հաշիվ (նամակներից)","unchecked invoice(s) from emails"),L("Բացեք, ստուգեք և պահպանեք","Open, check and save them"),"mail:"+(monthOf(unc[0])||ym));
  const lastDay=new Date(now.getFullYear(),now.getMonth()+1,0),daysLeft=lastDay.getDate()-now.getDate();
  const curRun=IS.runs.find(r=>r.client===(tp.workflowClient||"Hilton")&&r.month===ym);
  if(daysLeft<=3&&!curRun)add(unc.length?"red":"blue","📅",daysLeft===0?L("Այսօր ամսվա վերջին օրն է","Today is the last day of the month"):L(`Ամսվա վերջին ${daysLeft} օր է մնացել`,`${daysLeft} day(s) to month end`),tp.monthEndAuto!==false?L("18:00-ին հաշիվները ինքնաշխատ կգնան Էմմային","At 18:00 invoices go to the manager automatically")+(unc.length?L(" — նախ ստուգեք չստուգվածները"," — check the unchecked ones first"):""):L("Ուղարկեք հաշիվները Էմմային","Send the invoices to the manager"),"mail:"+ym);
  const fd=+(tp.followupDays||5);
  IS.runs.forEach(r=>{
    if(r.status==="sent_to_manager"&&!r.manager_reply_at&&daysSince(r.manager_sent_at||r.sent_at)>=fd)add("blue","⏳",L("Էմման դեռ չի պատասխանել","No reply from the manager yet")+" — "+monthLabel(r.month),L(`${daysSince(r.manager_sent_at||r.sent_at)} օր · հիշեցումներ՝ ${r.manager_followups||0}`,`${daysSince(r.manager_sent_at||r.sent_at)} days · reminders: ${r.manager_followups||0}`),"mail:"+r.month);
    if(r.status==="sent_to_accountant"&&!r.accountant_reply_at&&daysSince(r.accountant_sent_at)>=fd)add("blue","⏳",L("Հասմիկը դեռ չի պատասխանել","No reply from the accountant yet")+" — "+monthLabel(r.month),L(`${daysSince(r.accountant_sent_at)} օր · հիշեցումներ՝ ${r.accountant_followups||0}`,`${daysSince(r.accountant_sent_at)} days · reminders: ${r.accountant_followups||0}`),"mail:"+r.month)});
  const inq=IS.inq.filter(q=>now-new Date(q.created_at)<3*864e5);
  if(inq.length)add("blue","💬",inq.length+" "+L("նոր հարցում կայքից","new request(s) from the website"),inq.slice(0,3).map(q=>q.org||q.name).join(", "),"inquiries");
  const order={red:0,gold:1,blue:2};A.sort((a,b)=>order[a.lvl]-order[b.lvl]);
  // figures
  const monthInv=IS.inv.filter(v=>monthOf(v)===ym),ma=agg(monthInv);
  const yearInv=IS.inv.filter(v=>(monthOf(v)||"").startsWith(cy+"-")),ya=agg(yearInv);
  const cm=now.getMonth()+1,pyYtd=agg(IS.inv.filter(v=>{const m=monthOf(v)||"";return m.startsWith((cy-1)+"-")&&+m.slice(5,7)<=cm}))._total;
  const g=pyYtd?Math.round((ya._total/pyYtd-1)*100):null;
  const days=new Set(monthInv.flatMap(dayList)).size;
  const series=[];for(let m=1;m<=12;m++)series.push(agg(yearInv.filter(v=>monthOf(v)===cy+"-"+pad(m)))._total);
  const PS=payStatus(String(cy)),unpaidAll=PS.P.reduce((a,n)=>a+Math.max(0,PS.left(n)),0);
  const me=(curShares()[0]||{}).name||"";
  // unpaid-shares reminder
  if(unpaidAll>0){const who=PS.P.filter(n=>PS.left(n)>0);add("gold","💸",L("Չվճարված բաժիններ","Unpaid shares")+` · ${cy} — ${fmt(unpaidAll)} ${t("amd")}`,who.map(n=>n+" "+fmt(PS.left(n))).join(" · "),"income")}
  A.sort((a,b)=>order[a.lvl]-order[b.lvl]);
  const upc=S.orders.filter(o=>o.status!=="cancelled"&&o.start_date>=todayIso).sort((a,b)=>a.start_date.localeCompare(b.start_date)).slice(0,5);
  const spark=(arr,upto)=>{const v=arr.slice(0,upto),mx=Math.max(1,...v),w=120,h=34;return `<svg class="spk" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"><polyline fill="none" stroke="rgba(255,255,255,.85)" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" points="${v.map((x,i)=>(i*(w/Math.max(1,v.length-1))).toFixed(1)+","+(h-3-(x/mx)*(h-8)).toFixed(1)).join(" ")}"/></svg>`};
  // ---- hero
  let h=`<section class="hhero"><div class="aglow g1"></div><div class="aglow g2"></div><div class="hh-tx"><p class="akick">ARMEQUIPMENT · ${esc(dstr)}</p><h1>${greet}${name?", "+esc(name):""} 👋</h1>
    <p>${A.length?L(`Այսօր ${A.length} հարց քո ուշադրությանն է սպասում։`,`${A.length} item(s) need your attention today.`):L("Հրատապ ոչինչ չկա։ Ամեն ինչ կարգին է։","Nothing urgent. All good.")}</p></div>
    <div class="aorb" aria-hidden="true"><span class="r1"></span><span class="r2"></span><span class="r3"></span><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v5M8 22h8"/></svg></i></div></section>`;
  // ---- stat tiles
  h+=`<div class="stiles">
    <button class="stile c1" data-hgo="income"><span>${esc(monthLabel(ym))}</span><b class="num">${fmt(ma._total)}</b><small>${monthInv.length} ${it("nInv")} · ${days} ${L("աշխ. օր","work days")}</small>${spark(series,cm)}</button>
    <button class="stile c2" data-hgo="analytics"><span>${cy} ${L("տարին","year")}</span><b class="num">${fmt(ya._total)}</b><small>${g==null?"&nbsp;":(g>=0?"▲ +":"▼ ")+g+"% "+L("նախորդ տարվա համեմատ","vs last year")}</small>${spark(series.map((x,i,a)=>a.slice(0,i+1).reduce((p,q)=>p+q,0)),cm)}</button>
    <button class="stile c4" data-hgo="income"><span>${L("Չվճարված բաժիններ","Unpaid shares")} · ${cy}</span><b class="num">${fmt(unpaidAll)}</b><small>${L("վճարված՝","paid:")} ${fmt(PS.P.reduce((a,n)=>a+PS.paid(n),0))}</small></button>
    <button class="stile c3" data-hgo="income"><span>${L("Իմ բաժինը այս ամիս","My share this month")}</span><b class="num">${fmt(ma[me]||0)}</b><small>${esc(me)} · ${cy}: ${fmt(ya[me]||0)}</small></button>
  </div>`;
  // ---- alerts + monitoring
  const ob=IS.outbox,today0=new Date(now.getFullYear(),now.getMonth(),now.getDate()),sentToday=ob.filter(o=>o.status==="sent"&&o.sent_at&&new Date(o.sent_at)>=today0).length,queued=ob.filter(o=>o.status==="queued").length;
  const lastSent=ob.filter(o=>o.status==="sent"&&o.sent_at).sort((a,b)=>String(b.sent_at).localeCompare(String(a.sent_at)))[0];
  const botOk=bot&&botAge<=2,stage=!curRun?0:curRun.accountant_reply_at?5:curRun.accountant_sent_at?4:curRun.manager_reply_at?3:curRun.manager_sent_at?2:1;
  const mrow=(dot,lbl,val,sub)=>`<div class="mrow"><i class="mdot ${dot}"></i><span class="ml">${lbl}${sub?`<small>${sub}</small>`:""}</span><b>${val}</b></div>`;
  const STG=[L("Չի սկսվել","Not started"),L("Հաշիվներ","Invoices"),L("Էմմային","To manager"),L("Էմման պատասխանել է","Manager replied"),L("Հաշվապահին","To accountant"),L("Ավարտված","Done")];
  h+=`<div class="hgrid"><section class="panel"><div class="ph"><h2>${L("Հրատապ","Needs attention")}${A.length?` <span class="pill ist-manager">${A.length}</span>`:""}</h2></div>`+
    (A.length?`<div class="alerts">${A.map(x=>`<button class="alert ${x.lvl}" data-hgo="${esc(x.go)}"><span class="ic">${x.ic}</span><span class="tx"><b>${esc(x.title)}</b>${x.sub?`<span>${esc(x.sub)}</span>`:""}</span><span class="go">›</span></button>`).join("")}</div>`:`<div class="ok-all">✓ ${L("Հրատապ ոչինչ չկա։ Ամեն ինչ կարգին է։","Nothing urgent. All good.")}</div>`)+`</section>
    <section class="panel"><div class="ph"><h2>${L("Մոնիտորինգ","Monitoring")}</h2></div><div class="mon">
      ${mrow(botOk?"ok":"bad",L("Gmail ռոբոտ","Gmail robot"),botOk?L("աշխատում է","running"):L("կանգնած է","stopped"),bot&&bot.last_seen?L("վերջին ստուգում՝ ","last check: ")+esc(dtm(bot.last_seen)):"")}
      ${mrow(errs?"bad":"ok",L("Նամակներ այսօր","Emails today"),sentToday+" "+L("ուղարկված","sent"),(queued?queued+" "+L("հերթում","queued")+" · ":"")+(errs?errs+" "+L("սխալ","failed"):L("սխալ չկա","no errors")))}
      ${mrow(lastSent?"ok":"idle",L("Վերջին նամակը","Last email"),lastSent?esc(dshort(lastSent.sent_at)):"—",lastSent?esc(String(lastSent.subject||"").replace(/^[a-z_]+:/,"").slice(0,48)):"")}
      ${mrow(stage>=4?"ok":stage?"wait":"idle",(tp.workflowClient||"Hilton")+" · "+esc(monthLabel(ym)),esc(STG[stage]),`<span class="stg">${[1,2,3,4,5].map(k=>`<i class="${k<=stage?"on":""}"></i>`).join("")}</span>`)}
      ${mrow(unc.length?"warn":"ok",L("Չստուգված հաշիվներ","Unchecked invoices"),String(unc.length),"")}
      ${mrow(newO.length?"warn":"ok",L("Նոր պատվերներ","New orders"),String(newO.length),pend.length?pend.length+" "+L("պատվիրատու սպասում է","client(s) waiting"):"")}
    </div></section></div>`;
  // ---- unpaid shares + income chart
  const mx=Math.max(1,...series);
  h+=`<div class="hgrid"><section class="panel"><div class="ph"><h2>💸 ${L("Բաժիններ","Shares")} · ${cy}</h2><button class="lnk" data-hgo="income">${L("Բացել","Open")} ›</button></div><div class="shp">${PS.P.map((n,i)=>{const tot=PS.A[n]||0,pd=Math.min(tot,PS.paid(n)),pc=tot?Math.round(pd/tot*100):0,lf=PS.left(n);
      return `<div class="shr2"><div class="shl"><b>${esc(n)}</b><span class="num ${lf>0?"bad":"okc"}">${lf>0?L("մնաց ","left ")+fmt(lf):"✓ "+L("վճարված","paid")}</span></div><div class="pbar"><i class="pb${i%5}" style="width:${pc}%"></i></div><small class="muted num">${fmt(pd)} / ${fmt(tot)} · ${pc}%</small></div>`}).join("")}</div></section>
    <section class="panel"><div class="ph"><h2>📊 ${L("Եկամուտ ըստ ամիսների","Income by month")} · ${cy}</h2><button class="lnk" data-hgo="analytics">${L("Վերլուծություն","Analytics")} ›</button></div>
      <div class="mchart">${series.map((x,i)=>`<div class="mc${i+1===cm?" cur":""}${i+1>cm?" fut":""}" title="${esc(MONTHS[lang][i])}: ${fmt(x)}"><span class="mv num">${x?(x>=1e6?(x/1e6).toFixed(1)+"M":Math.round(x/1e3)+"K"):""}</span><i style="height:${Math.max(2,Math.round(x/mx*100))}%"></i><span class="mn">${MONTHS[lang][i].slice(0,3)}</span></div>`).join("")}</div></section></div>`;
  // ---- upcoming + quick
  h+=`<div class="hgrid"><section class="panel"><div class="ph"><h2>📅 ${L("Մոտակա աշխատանքներ","Upcoming work")}</h2></div>`+(upc.length?`<div class="upc">${upc.map(o=>{const c=S.clients.find(x=>x.id===o.client_id)||{};return `<button class="alert blue" data-hgo="orders"><span class="ic">📅</span><span class="tx"><b>${esc(dateText(o))} · ${esc(c.org||c.full_name||"")}</b><span>${esc([o.venue,o.event_type,o.guests?o.guests+" "+L("մասնակից","guests"):""].filter(Boolean).join(" · "))}</span></span><span class="go">›</span></button>`}).join("")}</div>`:`<p class="muted" style="margin:0">${L("Կայքից եկած մոտակա պատվերներ չկան։","No upcoming orders from the website.")}</p>`)+`</section>
    <section class="panel"><div class="ph"><h2>⚡ ${L("Արագ անցում","Quick actions")}</h2></div><div class="qa">${[["mail","c1",'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',t("tMail")],["invoices","c2",'<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 13h7M9 17h5"/>',t("tInv")],["calendar","c3",'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/>',t("tCal")],["income","c4",'<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',t("tInc")],["analytics","c5",'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',t("tAna")],["prices","c1",'<path d="M20 12l-8 8-9-9V3h8z"/><circle cx="7.5" cy="7.5" r="1.5"/>',t("tPrices")]].map(([k,c,d,l])=>`<button data-hgo="${k}"><b class="fi ${c}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg></b><span>${esc(l)}</span></button>`).join("")}</div></section></div>`;
  return h}
/* what is owed / paid per share for a year (ticks + transfers), shared by Home and Income */
function payStatus(y){const yl=IS.inv.filter(v=>(monthOf(v)||"").startsWith(y+"-")),A=agg(yl),M=IS.payM||{};
  const P=pNames().filter(n=>!/չբաշխ|unalloc/i.test(n)&&(A[n]||curShares().some(s=>s.name===n)));
  const lastM=y===todayIso.slice(0,4)?+todayIso.slice(5,7):12,mon=[];for(let m=1;m<=lastM;m++){const ym=y+"-"+pad(m);mon.push({ym,x:agg(yl.filter(v=>monthOf(v)===ym))})}
  const sent=n=>(IS.pay||[]).filter(x=>payYear(x)===y&&x.name===n).reduce((a,x)=>a+(+x.amount||0),0);
  const paid=n=>sent(n)+mon.reduce((a,o)=>a+((M[o.ym]||{})[n]?(o.x[n]||0):0),0);
  return {P,A,paid,left:n=>(A[n]||0)-paid(n)}}

/* ----- taxes, analytics (content to be defined) ----- */
function vTaxes(){return `<h1>${t("tTax")}</h1><div class="empty">${lang==="en"?"This section is being prepared.":"Այս բաժինը պատրաստվում է։"}</div>`}
/* Analytics: which years earned most, which months are active / quiet.
   Seasonality index = average revenue of a calendar month (over complete years with work)
   ÷ average month × 100. ≥120 active, 80–119 normal, <80 quiet. */
function vAnalytics(){
  const en=lang==="en",L=(hy,e)=>en?e:hy,org=IS.aorg||"all";
  const all=IS.inv.filter(v=>monthOf(v));
  const list=org==="all"?all:all.filter(v=>cl(v)===org);
  const now=new Date(),cy=now.getFullYear(),cm=now.getMonth()+1;
  const by={};list.forEach(v=>{const ym=monthOf(v),y=+ym.slice(0,4),m=+ym.slice(5,7);const o=(by[y]=by[y]||{t:0,n:0,m:Array(13).fill(0),c:Array(13).fill(0),days:new Set()});const tt=invTotal(v);o.t+=tt;o.n++;o.m[m]+=tt;o.c[m]++;dayList(v).forEach(d=>o.days.add(d))});
  const ys=Object.keys(by).map(Number).sort((a,b)=>a-b);
  let h=`<h1>${t("tAna")}</h1>`;
  h+=`<div class="filters">${["all",...clientNames()].map(c=>`<button data-aorg="${esc(c)}" aria-pressed="${org===c}">${c==="all"?it("allOrgs"):esc(c)}</button>`).join("")}</div>`;
  if(!ys.length)return h+`<div class="empty">${it("noInv")}</div>`;
  const full=ys.filter(y=>y<cy);                       // complete years
  const total=ys.reduce((a,y)=>a+by[y].t,0);
  const best=[...ys].filter(y=>y<cy||ys.length===1).sort((a,b)=>by[b].t-by[a].t)[0]??ys[ys.length-1];
  // same-period comparison for the current year
  const ytd=y=>{const o=by[y];if(!o)return 0;let s=0;for(let m=1;m<=cm;m++)s+=o.m[m];return s};
  const cyGrowth=by[cy]&&by[cy-1]&&ytd(cy-1)?Math.round((ytd(cy)/ytd(cy-1)-1)*100):null;
  // seasonality over complete years that had any work
  const base=full.length?full:ys;
  const mAvg=Array(13).fill(0);for(let m=1;m<=12;m++)mAvg[m]=base.reduce((a,y)=>a+by[y].m[m],0)/base.length;
  const avgMonth=mAvg.slice(1).reduce((a,b)=>a+b,0)/12||1;
  const idx=m=>Math.round(mAvg[m]/avgMonth*100);
  const cls=i=>i>=120?"hi":i>=80?"mid":"lo";
  const lbl=i=>i>=120?L("Ակտիվ","Active"):i>=80?L("Նորմալ","Normal"):L("Պասիվ","Quiet");
  const order=[...Array(12).keys()].map(i=>i+1).sort((a,b)=>idx(b)-idx(a));
  const pct=(a,b)=>b?Math.round(a/b*100):0;
  // KPIs
  h+=`<div class="kpis">
   <div class="kpi"><span>${L("Ընդհանուր եկամուտ","Total revenue")}</span><b class="num">${fmt(total)}</b><small>${ys[0]}–${ys[ys.length-1]} · ${list.length} ${it("nInv")}</small></div>
   <div class="kpi best"><span>${L("Ամենաեկամտաբեր տարին","Best year")}</span><b>${best}</b><small class="num">${fmt(by[best].t)} ${t("amd")}</small></div>
   <div class="kpi"><span>${L("Ամենաակտիվ ամիսները","Busiest months")}</span><b>${order.slice(0,3).map(m=>MONTHS[lang][m-1]).join(", ")}</b><small>${L("ինդեքս","index")} ${order.slice(0,3).map(idx).join(" / ")}</small></div>
   <div class="kpi"><span>${L("Ամենապասիվ ամիսները","Quietest months")}</span><b>${order.slice(-3).reverse().map(m=>MONTHS[lang][m-1]).join(", ")}</b><small>${L("ինդեքս","index")} ${order.slice(-3).reverse().map(idx).join(" / ")}</small></div>
   ${by[cy]?`<div class="kpi"><span>${cy} ${L("(ընթացիկ)","(so far)")}</span><b class="num">${fmt(by[cy].t)}</b><small>${cyGrowth==null?"":(cyGrowth>=0?"▲ +":"▼ ")+cyGrowth+"% "+L("նախորդ տարվա նույն ժամանակահատվածի համեմատ","vs same period last year")}</small></div>`:""}
  </div>`;
  // Years ranking
  const maxY=Math.max(...ys.map(y=>by[y].t))||1;
  const rank=[...ys].sort((a,b)=>by[b].t-by[a].t);
  h+=`<h2>${L("Տարիներն ըստ եկամտի","Years by revenue")}</h2><div class="tw"><table class="ana"><thead><tr><th>${it("year")}</th><th>${L("Եկամուտ","Revenue")}</th><th class="r">${L("Հաշիվ","Invoices")}</th><th class="r">${L("Միջին հաշիվ","Avg invoice")}</th><th class="r">${L("Աշխ. օր","Work days")}</th><th class="r">${L("Փոփոխություն","Change")}</th><th class="r">${L("Տեղ","Rank")}</th></tr></thead><tbody>`;
  for(let y=ys[0];y<=ys[ys.length-1];y++){const o=by[y];
    if(!o){h+=`<tr class="muted"><td>${y}</td><td colspan="6">${L("աշխատանք չի եղել / տվյալ չկա","no data")}</td></tr>`;continue}
    const prev=by[y-1],ch=prev&&prev.t?Math.round((o.t/prev.t-1)*100):null,r=rank.indexOf(y)+1;
    h+=`<tr ${y===best?'class="bestrow"':""}><td><b>${y}</b>${y===cy?` <span class="muted">${L("(ընթացիկ)","(so far)")}</span>`:""}</td>
     <td style="min-width:220px"><div class="bar"><i style="width:${pct(o.t,maxY)}%"></i><span class="num">${fmt(o.t)}</span></div></td>
     <td class="r num">${o.n}</td><td class="r num">${fmt(o.t/o.n)}</td><td class="r num">${o.days.size}</td>
     <td class="r num ${ch==null?"":ch>=0?"up":"down"}">${ch==null||y===cy?"—":(ch>=0?"▲ +":"▼ ")+ch+"%"}</td><td class="r">${y===best?"🏆 ":""}${r}</td></tr>`}
  h+=`</tbody></table></div>`;
  // Seasonality
  h+=`<h2>${L("Սեզոնայնություն՝ ակտիվ և պասիվ ամիսներ","Seasonality: active and quiet months")}</h2>
   <p class="muted" style="margin-top:-4px">${L(`Ինդեքսը ցույց է տալիս, թե ամիսը միջինից որքան է ավելի կամ պակաս (100 = միջին ամիս)։ Հաշվված է ${base.length} ամբողջական տարվա միջինով (${base[0]}–${base[base.length-1]})։ ≥120՝ ակտիվ, 80–119՝ նորմալ, <80՝ պասիվ։`,`The index shows how a month compares with an average month (100 = average), using ${base.length} complete years (${base[0]}–${base[base.length-1]}). ≥120 active, 80–119 normal, <80 quiet.`)}</p>
   <div class="season">${[...Array(12).keys()].map(i=>{const m=i+1,x=idx(m);return `<div class="sm ${cls(x)}"><span class="mn">${MONTHS[lang][i]}</span><span class="bars"><i style="height:${Math.min(100,Math.round(x/2))}%"></i></span><b class="num">${x}</b><small>${lbl(x)}</small><small class="num">${L("միջին","avg")} ${fmt(mAvg[m])}</small></div>`}).join("")}</div>`;
  // Heatmap year × month
  const maxCell=Math.max(...ys.flatMap(y=>by[y].m.slice(1)))||1;
  h+=`<h2>${L("Ամիսներն ըստ տարիների","Months by year")}</h2><div class="tw"><table class="heat"><thead><tr><th>${it("year")}</th>${MONTHS[lang].map(n=>`<th>${esc(n.slice(0,3))}</th>`).join("")}<th class="r">${it("total")}</th></tr></thead><tbody>`;
  ys.slice().reverse().forEach(y=>{const o=by[y];h+=`<tr><td><b>${y}</b></td>${o.m.slice(1).map((v,i)=>{const a=v?0.12+0.88*v/maxCell:0;return `<td class="hc" title="${esc(MONTHS[lang][i])} ${y}: ${fmt(v)} ${t("amd")} · ${o.c[i+1]} ${it("nInv")}" style="background:${v?`rgba(201,162,74,${a.toFixed(2)})`:"transparent"};${a>0.6?"color:#14284b;font-weight:700":""}">${v?fmt(Math.round(v/1000))+"k":"·"}</td>`}).join("")}<td class="r num"><b>${fmt(o.t)}</b></td></tr>`});
  h+=`</tbody></table></div><p class="muted" style="font-size:.85rem">${L("Թվերը հազար դրամով են։ Որքան մուգ ոսկեգույն, այնքան շատ եկամուտ։","Figures in thousand AMD. Darker gold means more revenue.")}</p>`;
  // Organizations
  if(org==="all"){const cs=clientStats();h+=`<h2>${L("Կազմակերպություններ","Organizations")}</h2><div class="tw"><table class="ana"><thead><tr><th>${it("client")}</th><th>${L("Տարիներ","Years")}</th><th>${L("Եկամուտ","Revenue")}</th><th class="r">${it("nInv")}</th><th class="r">${L("Բաժին","Share")}</th></tr></thead><tbody>${cs.map(c=>`<tr><td><b>${esc(c.name)}</b></td><td>${c.min&&c.min!==c.max?c.min+"–"+c.max:c.min}</td><td style="min-width:200px"><div class="bar"><i style="width:${pct(c.tot,cs[0]?Math.max(...cs.map(x=>x.tot)):1)}%"></i><span class="num">${fmt(c.tot)}</span></div></td><td class="r num">${c.n}</td><td class="r num">${pct(c.tot,total)}%</td></tr>`).join("")}</tbody></table></div>`}
  return h}

/* ----- email settings, requests ----- */
function vEmail(){const e=IS.email||{},b=IS.bot,errs=IS.outbox.filter(o=>o.status==="error").length;
  const now=new Date(),pm=new Date(now.getFullYear(),now.getMonth()-1,1),def=pm.getFullYear()+"-"+pad(pm.getMonth()+1);
  const ck=(id,k,l)=>`<label style="flex-direction:row;align-items:center;gap:8px"><input type="checkbox" id="${id}" style="width:auto" ${e[k]!==false?"checked":""}>${it(l)}</label>`;
  return `<h2 id="emailSec">${it("emailT")}</h2><form id="fEmail" class="card">
  <p class="msg ${b&&b.last_seen?"info":"err"}" style="margin:0">${b&&b.last_seen?it("botOk")+esc(dtm(b.last_seen)):it("botNo")}${errs?` · ${errs} ${it("mailErr")}`:""}</p>
  <div class="fg"><label>${it("notifyTo")}<input id="eNotify" type="email" value="${esc(e.notifyTo||"")}"></label><label>${it("ownerTo")}<input id="eOwner" type="email" autocomplete="email" value="${esc(e.ownerTo||"")}"></label><label>${it("summaryTo")}<input id="eSummary" value="${esc(e.summaryTo||"")}"></label></div>
  <div class="row">${ck("eC","notifyClients","nClients")}${ck("eO","notifyOrders","nOrders")}${ck("eI","notifyInquiries","nInq")}${ck("eG","gmailImport","gImport")}</div>
  <div class="row"><button class="btn pri">${t("save")}</button><span class="sp" style="flex:1"></span><input id="eMonth" type="month" value="${esc(IS.sumMonth||def)}" style="width:auto"><button type="button" class="btn" id="eSumNow">✉ ${it("sumNow")}</button></div>
  ${b?`<details><summary class="muted" style="cursor:pointer">${it("botSecret")}</summary><div class="row" style="margin-top:8px"><code style="word-break:break-all;font-size:.82rem">${esc(b.secret)}</code><button type="button" class="btn sm" id="eCopySecret">${it("copy")}</button></div></details>`:""}
  ${IS.outbox.length?`<details><summary class="muted" style="cursor:pointer">${it("mailLog")}</summary><div class="list" style="margin-top:8px">${IS.outbox.slice(0,40).map(o=>`<div class="row" style="font-size:.85rem">${opill(o.status)}<span style="min-width:0;overflow-wrap:anywhere">${esc(o.subject)}</span><span class="muted">${esc(o.to_addr)} · ${esc(dtm(o.sent_at||o.created_at))}</span>${o.error?`<span class="muted">${esc(o.error.slice(0,160))}</span>`:""}</div>`).join("")}</div></details>`:""}
  </form>`}
function vInquiries(){if(!IS.inq.length)return `<div class="empty">${it("noInq")}</div>`;
  return `<div class="list">${IS.inq.map(q=>`<details class="ord"><summary><span class="ttl"><b>${esc(q.org||q.name||q.email)}</b> <span class="muted">${esc(q.name)}</span></span><span class="muted">${esc(dtm(q.created_at))}</span></summary><div style="padding:0 16px 14px"><pre style="white-space:pre-wrap;font:inherit;margin:0 0 10px">${esc(q.details)}</pre><div class="row">${q.email?`<a class="btn sm pri" href="mailto:${esc(q.email)}?subject=${encodeURIComponent("Re: ArmEquipment")}">${it("reply")}</a>`:""}${q.phone?`<a class="btn sm" href="tel:${esc(q.phone)}">${esc(q.phone)}</a>`:""}</div></div></details>`).join("")}</div>`}

/* ----- events ----- */
document.addEventListener("click",async e=>{
  const b=e.target.closest("button,tr[data-inv]");if(!b||!S.profile||!S.profile.is_admin)return;
  if(b.id==="navBack"){history.back();return}
  if(b.id==="navReload"){b.disabled=true;b.style.transform="rotate(180deg)";location.reload();return}
  if(b.id==="navFwd"){history.forward();return}
  if(b.dataset.unalloc==="ask"){const box=$("#unConfirm");if(box)box.innerHTML=`<div class="msg err row" style="margin-top:8px">${lang==="en"?"Allocate all unallocated invoices?":"Բաշխե՞լ բոլոր չբաշխված հաշիվները"} <button type="button" class="btn sm pri" data-unalloc="go">${it("yes")}</button><button type="button" class="btn sm" data-unalloc="no">${it("no")}</button></div>`;return}
  if(b.dataset.unalloc==="no"){$("#unConfirm").innerHTML="";return}
  if(b.dataset.unalloc==="go"){const un=IS.inv.filter(needsAlloc),groups=new Map();un.forEach(v=>{const sh=unallocTo(v),k=JSON.stringify(sh);if(!groups.has(k))groups.set(k,{sh,ids:[]});groups.get(k).ids.push(v.id)});
    const ids=un.map(v=>v.id);b.disabled=true;b.textContent="…";let done=0,err=null;
    for(const g of groups.values()){for(let i=0;i<g.ids.length&&!err;i+=50){const {data,error}=await sb.from("invoices").update({shares:g.sh,updated_at:new Date().toISOString()}).in("id",g.ids.slice(i,i+50)).select("id");if(error){err=error;break}done+=(data||[]).length}if(err)break}
    if(err){console.warn(err);toast((lang==="en"?"Error: ":"Սխալ՝ ")+(err.message||err.code||""));}
    else if(!done)toast(lang==="en"?"Nothing was changed (no permission?)":"Ոչինչ չփոխվեց (թույլտվության խնդիր)");
    else toast((lang==="en"?"Allocated: ":"Բաշխվեց՝ ")+done+" / "+ids.length);
    await refresh();return}
  if(b.dataset.ig){const v=IS.inv.find(x=>String(x.id)===b.dataset.ig);if(!v)return;const on=!isG(v),shares=on?gShares():[];   // [] = normal split (the column is NOT NULL)
    b.disabled=true;const {error}=await sb.from("invoices").update({shares,updated_at:new Date().toISOString()}).eq("id",v.id);b.disabled=false;
    if(error)return toast(t("errGeneric"));v.shares=shares;toast(on?(lang==="en"?"#"+v.num+" → G (tax only)":"#"+v.num+" → G (միայն հարկը)"):(lang==="en"?"#"+v.num+": normal split":"#"+v.num+"՝ սովորական բաշխում"));render();return}
  if(b.dataset.idel){const v=IS.inv.find(x=>String(x.id)===b.dataset.idel);if(!v)return;
    if(!b.classList.contains("sure")){document.querySelectorAll(".idel.sure").forEach(x=>x.classList.remove("sure"));b.classList.add("sure");clearTimeout(b._t);b._t=setTimeout(()=>b.classList.remove("sure"),4000);return}
    b.disabled=true;const {error}=await sb.from("invoices").delete().eq("id",v.id);if(error){b.disabled=false;return toast(t("errGeneric"))}
    toast((lang==="en"?"Deleted invoice #":"Ջնջվեց հաշիվ #")+v.num);if(IS.edit&&IS.edit.id===v.id)IS.edit=null;await refresh();return}
  if(b.dataset.inv){const v=IS.inv.find(x=>String(x.id)===b.dataset.inv);if(v)openInvoice(v);return}
  if(b.dataset.org){IS.client=b.dataset.org;IS.iyear=null;render();scrollTo(0,0);return}
  if(b.dataset.iy){IS.iyear=+b.dataset.iy;IS.imonths=[];render();scrollTo(0,0);return}
  if(b.dataset.im!=null&&b.closest(".mfil")){const m=+b.dataset.im;if(!m)IS.imonths=[];else{const a=new Set(IS.imonths||[]);a.has(m)?a.delete(m):a.add(m);IS.imonths=[...a].sort((x,y)=>x-y)}render();return}
  if(b.dataset.crumb){if(b.dataset.crumb==="root")IS.client=null;if(b.dataset.crumb!=="year")IS.iyear=null;IS.imonths=[];render();return}
  if(b.id==="dirConnect"){await connectDir();return}
  if(b.id==="dirAllow"){await ensureDir();render();await syncDir();return}
  if(b.id==="iSaveDir"){await saveFile(readInv(),false);return}
  if(b.id==="wfAgainNo"){const q=document.getElementById("wfAgainQ");if(q)q.remove();return}
  if(b.dataset.wf){ /* Armen 2026-12-17: a month already sent to the accountant is not sent again by mistake — ask first; a confirmed resend gets «ԿՐԿԻՆ» in the subject */
    const wp=b.dataset.wf.split(":"),again=b.dataset.wfOk==="1";
    if(wp[0]==="accountant"&&!again){const r0=(IS.runs||[]).find(x=>x.client===wp[1]&&x.month===wp[2]);
      if(r0&&r0.accountant_sent_at){const old=document.getElementById("wfAgainQ");if(old)old.remove();const d=document.createElement("div");d.id="wfAgainQ";d.className="msg err row";d.setAttribute("role","alert");d.style.marginTop="8px";
        d.innerHTML=`${lang==="en"?"This month was already sent to the accountant on":"Այս ամիսը արդեն ուղարկվել է հաշվապահին"} <b>${esc(dshort(r0.accountant_sent_at))}</b>${lang==="en"?". Send it again? The subject will start with «AGAIN».":"։ Կրկի՞ն ուղարկել. նամակի վերնագիրը կսկսվի «ԿՐԿԻՆ»-ով։"} <button type="button" class="btn sm danger" data-wf="${esc(b.dataset.wf)}" data-wf-ok="1">${lang==="en"?"Yes, send again":"Այո, կրկին ուղարկել"}</button><button type="button" class="btn sm" id="wfAgainNo">${it("no")}</button>`;
        (b.closest(".row")||b.parentElement).insertAdjacentElement("afterend",d);d.querySelector("[data-wf-ok]").focus();return}}
    const {error}=await sb.from("outbox").insert({kind:"workflow",to_addr:"-",subject:b.dataset.wf+(again?":again":"")});if(error)return toast(t("errGeneric"));toast(it("queued"));await refresh();return}
  if(b.dataset.send){await sendInv(b.dataset.send);return}
  if(b.id==="mPrev"||b.id==="mNext"){IS.mailYm=ymAdd(IS.mailYm||todayIso.slice(0,7),b.id==="mNext"?1:-1);render();return}
  if(b.dataset.mym){IS.mailYm=b.dataset.mym;render();scrollTo(0,0);return}
  if(b.dataset.mopen){const tp=IS.tpl||{};IS.client=tp.workflowClient||"Hilton";IS.iyear=+(IS.mailYm||todayIso).slice(0,4);IS.edit=null;S.tab="invoices";render();scrollTo(0,0);return}
  if(b.id==="mReset"){$("#mResetQ").innerHTML=`<div class="msg err row" style="margin-top:8px">${it("mResetQ")} <button class="btn sm danger" id="mResetYes">${it("yes2")}</button><button class="btn sm" id="mResetNo">${it("no")}</button></div>`;return}
  if(b.id==="mResetNo"){$("#mResetQ").innerHTML="";return}
  if(b.id==="mResetYes"){const tp=IS.tpl||{},c=tp.workflowClient||"Hilton",ym=IS.mailYm,r=IS.runs.find(x=>x.client===c&&x.month===ym);if(!r)return;
    const ids=IS.inv.filter(v=>cl(v)===c&&monthOf(v)===ym&&["manager","accountant","approved"].includes(v.status)).map(v=>v.id);
    if(ids.length){const {error:e1}=await sb.from("invoices").update({status:"draft",updated_at:new Date().toISOString()}).in("id",ids);if(e1)return toast(t("errGeneric"))}
    const {error}=await sb.from("approval_runs").delete().eq("id",r.id);if(error)return toast(t("errGeneric"));toast(t("saved"));await refresh();return}
  if(b.id==="corrNo"){const q=document.getElementById("corrQ");if(q)q.innerHTML="";return}
  if(b.dataset.wfcorr){const pk=[...document.querySelectorAll(".corrPick:checked")],nums=pk.map(x=>x.value);if(!nums.length)return toast(lang==="en"?"Pick at least one invoice":"Նշիր գոնե մեկ հաշիվ");
    /* confirm first: exactly which invoices and the total (Armen: accuracy of the accounts matters most) */
    if(b.dataset.ok!=="1"){const tot=pk.reduce((a,x)=>a+(+x.dataset.tot||0),0),q=document.getElementById("corrQ");
      q.innerHTML=`<div class="msg row" role="alert" style="margin-top:8px">${LL("Հաշվապահին կուղարկվեն միայն","Only these go to the accountant:")} <b>#${nums.map(esc).join(", #")}</b> · ${LL("ընդամենը","total")} <b class="num">${fmt(tot)}</b> ${t("amd")}։ ${LL("Ուղարկե՞լ","Send?")} <button type="button" class="btn sm pri" data-wfcorr="${esc(b.dataset.wfcorr)}" data-ok="1">${LL("Այո, ուղարկել","Yes, send")}</button><button type="button" class="btn sm" id="corrNo">${it("no")}</button></div>`;
      q.querySelector("[data-ok]").focus();return}
    b.disabled=true;const {error}=await sb.from("outbox").insert({kind:"workflow",to_addr:"-",subject:"correction:"+b.dataset.wfcorr+":"+nums.join(",")});
    if(error){b.disabled=false;return toast(t("errGeneric"))}toast(it("queued")+" · #"+nums.join(", #"));await refresh();return}
  if(b.dataset.mrepair){b.disabled=true;await repairMonth();return}
  if(b.dataset.mfix){b.disabled=true;await applyMgr(b.dataset.mfix);return}
  if(b.dataset.mkeep){b.disabled=true;await applyMgr(b.dataset.mkeep,true);return}
  if(b.dataset.mchk){const tp=IS.tpl||{},c=tp.workflowClient||"Hilton",ids=IS.inv.filter(v=>cl(v)===c&&monthOf(v)===IS.mailYm&&v.checked===false).map(v=>v.id);
    if(ids.length){const {error}=await sb.from("invoices").update({checked:true,updated_at:new Date().toISOString()}).in("id",ids);if(error)return toast(t("errGeneric"))}toast(t("saved"));await refresh();return}
  if(b.dataset.autoundo){const tp=IS.tpl||{},c=tp.workflowClient||"Hilton",ym=IS.mailYm,r=IS.runs.find(x=>x.client===c&&x.month===ym);if(!r)return;b.disabled=true;
    const {error}=await sb.from("approval_runs").update({manager_reply_at:null,reply_text:"",status:"sent_to_manager"}).eq("id",r.id);if(error){b.disabled=false;return toast(t("errGeneric"))}
    await sb.from("outbox").insert({kind:"workflow",to_addr:"-",subject:"followup_manager:"+c+":"+ym});toast(it("queued"));await refresh();return}
  if(b.dataset.mrep){const tp=IS.tpl||{},c=tp.workflowClient||"Hilton",ym=IS.mailYm,who=b.dataset.mrep,now=new Date().toISOString();
    const r=IS.runs.find(x=>x.client===c&&x.month===ym);if(!r)return;
    const upd=who==="manager"?{manager_reply_at:now}:{accountant_reply_at:now,status:"done"};
    const {error}=await sb.from("approval_runs").update(upd).eq("id",r.id);if(error)return toast(t("errGeneric"));toast(t("saved"));await refresh();return}
  if(b.id==="eSumNow"){const ym=$("#eMonth").value,to=$("#eSummary").value.trim();IS.sumMonth=ym;if(!ym||!to)return toast(it("noMail"));
    const {error}=await sb.from("outbox").insert({kind:"summary",to_addr:to,subject:ym});if(error)return toast(t("errGeneric"));toast(it("queued"));await refresh();return}
  if(b.id==="eCopySecret"){try{await navigator.clipboard.writeText(IS.bot.secret);toast(it("copied"))}catch(_){}return}
  if(b.dataset.pc){IS.pclient=b.dataset.pc;render();return}
  if(b.dataset.aorg){IS.aorg=b.dataset.aorg;render();return}
  if(b.dataset.hgo){const g=b.dataset.hgo;if(g.startsWith("mail:")){S.tab="mail";IS.mailYm=g.slice(5)}else S.tab=g;IS.edit=null;render();scrollTo(0,0);return}
  if(b.id==="invNew"){openInvoice({client:IS.client||"Hilton",num:nextNum(IS.client||"Hilton"),start_date:todayIso,end_date:todayIso,month:null,lines:[{name:"",price:"",qty:1}],status:"draft",note:""});return}
  if(b.dataset.mkinv){const o=S.orders.find(x=>x.id===+b.dataset.mkinv);if(!o)return;const oc=(S.clients.find(c=>c.id===o.client_id)||{}).org||"";openInvoice({client:oc,num:nextNum(oc),start_date:o.start_date,end_date:o.end_date||o.start_date,month:null,order_id:o.id,status:"draft",note:"",lines:(S.items[o.id]||[]).map(i=>({name:i.name_en&&i.name_hy?i.name_en+" / "+i.name_hy:i.name_hy,price:i.price||0,qty:i.qty}))});return}
  if(b.id==="invBack"){IS.edit=null;render();return}
  if(b.id==="iAdd"){readInv();IS.edit.lines.push({name:"",price:"",qty:1});render();invTotals();
    const rows=document.querySelectorAll("#iLines .iline"),ni=rows[rows.length-1]&&rows[rows.length-1].querySelector(".lName");if(ni){ni.focus();setTimeout(()=>window.eqMenu&&eqMenu(ni,true),0)}return}
  if(b.classList.contains("lX")){readInv();const i=[...document.querySelectorAll("#iLines .iline")].indexOf(b.closest(".iline"));IS.edit.lines.splice(i,1);render();invTotals();return}
  if(b.dataset.ist){readInv();IS.edit.status=b.dataset.ist;document.querySelectorAll("#iSt button").forEach(x=>x.setAttribute("aria-pressed",x===b));return}
  if(b.id==="iWord"){await download(readInv());return}
  if(b.id==="iCopy"){const txt=mailText(readInv());try{await navigator.clipboard.writeText(txt);toast(it("copied"))}catch(_){const ta=document.createElement("textarea");ta.value=txt;document.body.append(ta);ta.select();try{document.execCommand("copy");toast(it("copied"))}catch(__){}ta.remove()}return}
  if(b.id==="iDel"){$("#iConfirm").innerHTML=`<div class="msg err row">${it("delQ")} <button type="button" class="btn sm danger" id="iDelYes">${it("yes")}</button><button type="button" class="btn sm" id="iDelNo">${it("no")}</button></div>`;return}
  if(b.id==="iDelNo"){$("#iConfirm").innerHTML="";return}
  if(b.id==="iDelYes"){const {error}=await sb.from("invoices").delete().eq("id",IS.edit.id);if(error)return toast(t("errGeneric"));IS.edit=null;toast(t("saved"));await refresh();return}
  if(b.dataset.day){IS.dayPick=IS.dayPick===b.dataset.day?null:b.dataset.day;render();return}
  if(b.dataset.mo){IS.cal.m=+b.dataset.mo;IS.dayPick=null;render();return}
  if(b.id==="cPrev"||b.id==="cNext"){const d=new Date(IS.cal.y,IS.cal.m+(b.id==="cNext"?1:-1),1);IS.cal={y:d.getFullYear(),m:d.getMonth()};IS.dayPick=null;render();return}
  if(b.dataset.paydel){const x=(IS.pay||[]).find(p=>p.id===b.dataset.paydel);if(!x)return;
    if(b.dataset.sure!=="1"){b.dataset.sure="1";b.textContent=lang==="en"?"Delete?":"Ջնջե՞լ";return}
    b.disabled=true;await savePay(IS.pay.filter(p=>p.id!==x.id));return}
  if(b.dataset.py){IS.pyear=b.dataset.py==="all"?"all":+b.dataset.py;render();return}
  if(b.id==="shAdd"){$("#shRows").insertAdjacentHTML("beforeend",shRow({name:"",pct:0}));updSum();return}
  if(b.classList.contains("shX")){b.closest(".shr").remove();updSum();return}
});
document.addEventListener("change",e=>{if(e.target.id==="ySel"){IS.iyear=+e.target.value;render()}
  if(e.target.id==="mySel"){IS.mailYm=e.target.value+"-"+(IS.mailYm||todayIso).slice(5,7);render();return}
  if(e.target.classList.contains("pauto")){e.target.checked=true;toast(lang==="en"?"Paid by a recorded transfer — delete the transfer below to undo":"Վճարված է գրանցված փոխանցումով։ Հանելու համար ջնջիր փոխանցումը ներքևում։");return}
  if(e.target.classList.contains("pchk"))setTick(e.target.dataset.ym,e.target.dataset.n,e.target.checked)});
document.addEventListener("input",e=>{
  if(e.target.closest("#iLines")){if(e.target.classList.contains("lName")){const v0=String(e.target.value).trim().toLowerCase(),eq=v0&&S.equipment.find(x=>[x.name_hy,x.name_en,eqLabel(x)].some(n=>String(n||"").trim().toLowerCase()===v0));if(eq&&eq.price!=null)e.target.closest(".iline").querySelector(".lPrice").value=eq.price}invTotals()}
  if(e.target.closest("#shRows"))updSum();
  if(e.target.id==="iS"&&$("#iE")&&$("#iE").value<e.target.value)$("#iE").value=e.target.value;
});
document.addEventListener("submit",async e=>{
  const f=e.target;if(!["fInv","fShares","fTpl","fEmail","fPay"].includes(f.id))return;e.preventDefault();
  if(f.id==="fInv"){const v=readInv();v.lines=v.lines.filter(l=>l.name||+l.price);if(!v.lines.length)return toast(it("needLine"));
    const iss=invIssues(v).filter(i=>i.t!=="dup");if(iss.length)return toast("⚠ "+(lang==="en"?"Incomplete line: ":"Կիսատ տող՝ ")+iss[0].msg);
    const toDir=FS_OK&&IS.dir&&["approved","accountant"].includes(v.status)&&monthOf(v)&&await ensureDir();
    if(!(await storeInv(v)))return toast(t("errGeneric"));IS.edit=null;const m=monthOf(v);IS.client=v.client;IS.iyear=m?+m.slice(0,4):null;toast(t("saved"));await refresh();
    return}
  if(f.id==="fEmail"){const val={...IS.email,notifyTo:$("#eNotify").value.trim(),ownerTo:$("#eOwner").value.trim(),summaryTo:$("#eSummary").value.trim(),notifyClients:$("#eC").checked,notifyOrders:$("#eO").checked,notifyInquiries:$("#eI").checked,gmailImport:$("#eG").checked};
    const {error}=await sb.from("settings").upsert({key:"email",value:val});if(error)return toast(t("errGeneric"));toast(t("saved"));await refresh();return}
  if(f.id==="fShares"){const sh=readShares();if(Math.abs(sh.reduce((a,x)=>a+x.pct,0)-100)>0.001)return toast(it("sum100"));
    const {error}=await sb.from("settings").upsert({key:"shares",value:sh});if(error)return toast(t("errGeneric"));toast(t("saved"));await refresh();return}
  if(f.id==="fPay"){const amount=Math.round(+$("#pyA").value||0),date=$("#pyD").value;if(!(amount>0)||!date)return toast(lang==="en"?"Enter the amount and date":"Գրիր գումարը և ամսաթիվը");
    const y=String(IS.pyear!=="all"&&IS.pyear?IS.pyear:todayIso.slice(0,4));
    await savePay([...(IS.pay||[]),{id:Date.now().toString(36),name:$("#pyN").value,date,amount,note:$("#pyT").value.trim(),year:y}]);return}
  if(f.id==="fTpl"){const {error}=await sb.from("settings").upsert({key:"invoice_template",value:{...IS.tpl,client:$("#tClient").value,signer:$("#tSign").value.trim(),managerEmail:mails($("#tMgr").value),accountantEmail:mails($("#tAcc").value),managerName:$("#tMgrN").value.trim(),accountantName:$("#tAccN").value.trim(),signerEn:$("#tSignEn").value.trim(),workflowClient:$("#tWf").value.trim()||"Hilton",monthEndAuto:$("#tMe").checked,accountantAuto:$("#tAccA").checked,followupDays:+$("#tFd").value||5,followupMax:+$("#tFm").value,requestDomains:$("#tRd").value.trim()||"hilton.com"}});if(error)return toast(t("errGeneric"));toast(t("saved"));await refresh();return}
});

/* ----- browser Back stays inside the admin (and a visible ‹ Back button) ----- */
const navKey=()=>JSON.stringify({tab:S.tab,client:IS.client,iyear:IS.iyear,imonths:(IS.imonths||[]).join(","),edit:IS.edit?(IS.edit.id||"new"):null,ym:IS.mailYm});
let NAV_LAST=null,NAV_POP=false,NAV_DEPTH=0,NAV_MAX=0;
const _renderPortal=render;
render=function(){
  _renderPortal();
  if(!S.profile||!S.profile.is_admin)return;
  const k=navKey();
  if(NAV_LAST===null){history.replaceState({ae:k,d:0},"");NAV_LAST=k}
  else if(k!==NAV_LAST&&!NAV_POP){NAV_DEPTH++;NAV_MAX=NAV_DEPTH;history.pushState({ae:k,d:NAV_DEPTH},"");NAV_LAST=k}
  NAV_POP=false;
  const nav=$("#tabs");if(nav&&!nav.querySelector(".navarr"))nav.insertAdjacentHTML("afterbegin",`<span class="navarr"><button id="navBack" title="${esc(it("back"))}" aria-label="${esc(it("back"))}" ${NAV_DEPTH>0?"":"disabled"}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5 L8 12 L15 19"/></svg></button><button id="navFwd" title="${esc(it("fwd"))}" aria-label="${esc(it("fwd"))}" ${NAV_DEPTH<NAV_MAX?"":"disabled"}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5 L16 12 L9 19"/></svg></button><button id="navReload" title="${lang==="en"?"Refresh":"Թարմացնել"}" aria-label="${lang==="en"?"Refresh":"Թարմացնել"}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.34-5.66"/><path d="M20 4v5h-5"/></svg></button></span>`)};
window.addEventListener("popstate",e=>{
  const st=e.state;if(!st||!st.ae||!S.profile||!S.profile.is_admin)return;
  const o=JSON.parse(st.ae);NAV_POP=true;NAV_DEPTH=st.d||0;
  S.tab=o.tab;IS.client=o.client;IS.iyear=o.iyear;IS.imonths=o.imonths?String(o.imonths).split(",").map(Number):[];IS.mailYm=o.ym;
  if(o.edit&&o.edit!=="new"){const v=IS.inv.find(x=>String(x.id)===String(o.edit));IS.edit=v?JSON.parse(JSON.stringify(v)):null}else IS.edit=null;
  NAV_LAST=navKey();render();if(IS.edit)invTotals();scrollTo(0,0)});

/* keep admin data fresh: reload every 5 minutes and when the tab comes back into view (not while editing) */
let LAST_LOAD=Date.now();
const _loadInv=loadInvoiceData;
loadInvoiceData=async function(){LAST_LOAD=Date.now();return _loadInv()};
function autoRefresh(){if(S.profile&&S.profile.is_admin&&!IS.edit&&document.visibilityState==="visible"&&Date.now()-LAST_LOAD>4.5*60000&&!document.querySelector("input:focus,textarea:focus,select:focus"))refresh()}
setInterval(autoRefresh,60000);
document.addEventListener("visibilitychange",autoRefresh);

/* the iPad home-screen app keeps old files: when the app comes back to the screen, check for a newer version and reload */
(function(){const cur=(document.querySelector('script[src*="invoices.js?v="]')||{}).src||"";const v=(cur.match(/v=([^&]+)/)||[])[1];if(!v)return;let busy=false;
  async function chk(){if(busy||document.hidden)return;busy=true;try{const r=await fetch(location.pathname+"?nv="+Date.now(),{cache:"no-store"});const h=await r.text();const n=(h.match(/invoices\.js\?v=([^"&]+)/)||[])[1];
    if(n&&n!==v&&!document.querySelector("input:focus,textarea:focus"))location.reload()}catch(e){}busy=false}
  document.addEventListener("visibilitychange",chk);addEventListener("focus",chk);setInterval(chk,10*60*1000)})();

/* ----- dropdown list for equipment / client fields (a native datalist only shows matches of what is already typed) ----- */
const eqLabel=e=>[(e.name_en||"").trim(),(e.name_hy||"").trim()].filter(Boolean).join(" ");
(function(){let menu=null,inp=null,act=-1;
  const opts=kind=>kind==="eq"?S.equipment.map(e=>({v:eqLabel(e),sub:e.price!=null?fmt(e.price)+" "+t("amd"):"",price:e.price})):clientNames().map(n=>({v:n}));
  const norm=x=>String(x||"").toLowerCase();
  function close(){if(menu){menu.remove();menu=null;inp=null;act=-1}}
  function open(input,all){close();inp=input;const q=all?"":norm(input.value).trim();
    const list=opts(input.dataset.combo).filter(o=>!q||norm(o.v).includes(q)).slice(0,80);if(!list.length)return;
    menu=document.createElement("div");menu.className="cmenu";menu.setAttribute("role","listbox");
    menu.innerHTML=list.map((o,i)=>`<button type="button" role="option" data-i="${i}"><span>${esc(o.v)}</span>${o.sub?`<small>${esc(o.sub)}</small>`:""}</button>`).join("");
    menu._list=list;document.body.append(menu);place()}
  function place(){if(!menu||!inp)return;const r=inp.closest(".combo").getBoundingClientRect(),below=innerHeight-r.bottom;
    menu.style.left=r.left+"px";menu.style.width=Math.max(r.width,260)+"px";
    if(below<240&&r.top>below){menu.style.top="";menu.style.bottom=(innerHeight-r.top+4)+"px";menu.style.maxHeight=Math.min(320,r.top-12)+"px"}
    else{menu.style.bottom="";menu.style.top=(r.bottom+4)+"px";menu.style.maxHeight=Math.min(320,below-12)+"px"}}
  window.eqMenu=(input,all)=>open(input,all);
  /* an empty price → show our price list right away */
  document.addEventListener("focusin",e=>{const pr=e.target.closest&&e.target.closest("#iLines .lPrice");if(!pr||+pr.value>0)return;
    const ni=pr.closest(".iline").querySelector(".lName");if(ni){open(ni,true);inp=ni}});
  function pick(i){const o=menu&&menu._list[i];if(!o)return;const input=inp;input.value=o.v;
    if(input.dataset.combo==="eq"&&o.price!=null){const pr=input.closest(".iline").querySelector(".lPrice");if(pr)pr.value=o.price}
    close();input.dispatchEvent(new Event("input",{bubbles:true}));input.focus()}
  function hi(n){if(!menu)return;const b=[...menu.children];act=(n+b.length)%b.length;b.forEach((x,k)=>x.classList.toggle("on",k===act));b[act].scrollIntoView({block:"nearest"})}
  document.addEventListener("click",e=>{const b=e.target.closest(".cbtn");if(b){const input=b.parentNode.querySelector("[data-combo]");if(menu&&inp===input)close();else{open(input,true);input.focus()}return}
    const o=e.target.closest(".cmenu button");if(o){pick(+o.dataset.i);return}
    if(menu&&!e.target.closest(".combo")&&!e.target.closest(".lPrice"))close()});
  document.addEventListener("input",e=>{if(e.target.dataset&&e.target.dataset.combo&&e.isTrusted)open(e.target,false)});
  document.addEventListener("keydown",e=>{if(!e.target.dataset||!e.target.dataset.combo)return;
    if(e.key==="ArrowDown"){e.preventDefault();if(!menu)open(e.target,true);else hi(act+1)}
    else if(e.key==="ArrowUp"&&menu){e.preventDefault();hi(act-1)}
    else if(e.key==="Enter"&&menu&&act>=0){e.preventDefault();pick(act)}
    else if(e.key==="Escape"||e.key==="Tab")close()});
  addEventListener("scroll",place,true);addEventListener("resize",place)})();
