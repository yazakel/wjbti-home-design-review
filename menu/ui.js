/* Today's menu: the screens. Data, dates and rules come from ../kit/app.js (WJ). */
(()=>{
const K='../kit/', H=document.documentElement, app=document.getElementById('app'), q=new URLSearchParams(location.search);
let L=WJ.lang;
const S=()=>WJ.state, sub=()=>S().view==='sub', ar=()=>L==='ar', t=(e,a)=>ar()?a:e;
const still=matchMedia('(prefers-reduced-motion:reduce)');
const n=x=>`<bdi>${typeof x==='number'?x.toLocaleString('en-US'):x}</bdi>`;
const ic=(f,c='ink-i')=>`<img src="${K}icons/${f}.svg" alt="" class="${c}">`;
const chev=()=>ic('ic_arrow_right','ink-i flip'), arrow=()=>ic('ic_arrow_direct_right','flip');

/* ---------- words ---------- */
const KEEP=/^(BBQ|Alfredo|Adana|Arabic|American|Asian|Asiana|Asado|Bamiya|Chipotle|French)$/i;
const nm=m=>{if(ar())return m.ar===m.en?n(m.en):m.ar;return m.en.split(' ').map((w,i)=>KEEP.test(w)?(/^bbq$/i.test(w)?'BBQ':w[0].toUpperCase()+w.slice(1).toLowerCase()):i?w.toLowerCase():w[0].toUpperCase()+w.slice(1).toLowerCase()).join(' ').replace(/&/g,'&amp;')};
const long=d=>WJ.fmt(d,L,{weekday:'long',day:'numeric',month:'long'}).replace(',',''), short=d=>WJ.fmt(d,L).replace(',',''), wday=d=>WJ.fmt(d,L,{weekday:'long'});
const wd=d=>`${wday(d)} ${n(Number(d.slice(8)))}`;
const dishes=x=>ar()?(x===1?'طبق واحد':x===2?'طبقين':x<11?`${n(x)} أطباق`:`${n(x)} طبق`):`${x} ${x===1?'dish':'dishes'}`;
const daysN=x=>ar()?(x===1?'يوم واحد':x===2?'يومين':x<11?`${n(x)} أيام`:`${n(x)} يوم`):`${x} ${x===1?'day':'days'}`;
const each=()=>{const m=S().mealsPerDay,s=S().snacksPerDay;return ar()?(m===1?'وجبة':m===2?'وجبتين':`${n(m)} وجبات`)+(s?s===1?' وسناك':' وسناكين':''):`${m} ${m===1?'meal':'meals'}`+(s?` and ${s} ${s===1?'snack':'snacks'}`:'')};
const months=x=>ar()?['','شهر','شهرين','3 شهور'][x]:`${x} ${x===1?'month':'months'}`;
const mac=m=>t(`${m.protein} g protein, ${m.carbs} g carbs`,`بروتين ${n(m.protein)} غ، كارب ${n(m.carbs)} غ`);
const cals=x=>t(`${n(x)} cal`,`${n(x)} سعرة`);
const pname=()=>{const p=WJ.plan(S().plan);return ar()?p.ar:p.en};
const kn=k=>n(WJ.kitchen(k).name);
const offDays=()=>[5,S().extraOff].filter(x=>x!=null).map(i=>wday(WJ.add('2026-12-13',i))).join(t(' and ',' و'));

/* ---------- pieces ---------- */
/* rim of the plate in the photo: cx cy rx ry as shares of the photo */
const RIM={r8_1:[1,.499,.52,.488,.318],r2_0:[1,.494,.505,.424,.325],r9_2:[1,.507,.493,.445,.227,'url(#c-r9_2)'],r10_2:[1040/768,.503,.513,.449,.273],
  r9_0:[1,.531,.613,.408,.287],r9_1:[1,.5,.488,.446,.235],p9_1:[1,.47,.555,.466,.288]};
const plate=(id,w)=>{const [r,cx,cy,rx,ry,clip]=RIM[id],iw=w/(2*rx),ih=iw*r;
  return `<span class="plate" style="display:block;width:${w}px;height:${ih*2*ry}px"><img src="${K}food/${id}.webp" alt="" style="width:${iw}px;height:${ih}px;left:${-(cx-rx)*iw}px;top:${-(cy-ry)*ih}px;clip-path:${clip||`ellipse(${rx*100}% ${ry*100}% at ${cx*100}% ${cy*100}%)`}"></span>`};
const FIT=[0,5,6,11];
const lg=k=>`<span class="lg${FIT.includes(k)?' fitl':''}"${k===2?' style="background:#050505"':''}><img src="${K}${WJ.kitchen(k).logo}" alt=""${[1,2,8,7,9].includes(k)?' style="transform:none"':''}></span>`;
const line=(a,b,run)=>`<span class="line"><span class="nm">${a}</span><span class="ld${run?' run':''}"></span><span class="cal">${b}</span></span>`;
const btn=(txt,a,v='',c='')=>`<button class="btn ${c}" data-a="${a}" data-v="${v}"><span>${txt}</span>${arrow()}</button>`;
const top=(ti,rt='')=>`<header class="top"><button class="bk" data-a="back" aria-label="${t('Back','رجوع')}">${ic('ic_arrow_direct_right','')}</button><span class="ti">${ti}</span>${rt}</header>`;
const mast=()=>`<header class="mast"><div class="logo"><img src="${K}brand/wjbti_logo.png" alt="Wjbti"></div><nav>${sub()
  ?(c=>`<button data-a="go" data-v="notices" aria-label="${t(`Notifications, ${c} new`,`الإشعارات، ${c}`)}">${ic('ic_notification','')}${c?`<span class="cnt" aria-hidden="true">${c}</span>`:''}</button>`)(notices().length)
  :`<button data-a="lang" data-v="${t('ar','en')}" lang="${t('ar','en')}">${t('العربية','English')}</button>`}</nav></header>`;
const ticket=(ids,tap)=>{const g=new Map;ids.forEach(i=>g.set(i,(g.get(i)||0)+1));return[...g].map(([i,c])=>{const m=WJ.meal(i),x=`<span class="a">${c>1?`${n(c)} × `:''}${nm(m)}</span><span class="ld"></span><span>${n(m.kcal*c)}</span>`;return`<li data-id="${i}">${tap?`<button data-a="dish" data-v="${i}">${x}</button>`:x}</li>`}).join('')};
const total=ids=>`<div class="sum"><span>${dishes(ids.length)}</span><b>${cals(WJ.totals(ids).kcal)}</b></div>`;
const adMeal=()=>WJ.meal('p3_1');
const kitchensBlock=()=>`<section class="kit"><div class="wrap"><h2>${t('12 kitchens, one plan','12 مطبخ بخطة وحدة')}</h2><p class="lede">${t('Eat from one today and another tomorrow. They are all in your plan.','اليوم من مطعم وبكرة من غيره، وكلهم ضمن خطتك.')}</p></div>
  <button data-a="go" data-v="restaurants" style="display:block;width:100%" aria-label="${t('See all 12 restaurants','شوف كل المطاعم')}"><span class="tiles">${[2,9,8,6,4,7,1,3,0,10,5,11].map(i=>`<img src="${K}logos/logo_${i}.webp" alt=""${FIT.includes(i)?` style="object-fit:contain;padding:11px;background:${i==5?'#F5F5F5':'#fff'}"`:''}>`).join('')}</span>
  <span class="row wrap">${t('See all 12 restaurants','شوف كل المطاعم')}<span class="go">${chev()}</span></span></button></section>`;
const planRow=(p,a,sel)=>`<button class="plan" data-a="${a}" data-v="${p.id}"${sel===undefined?'':` aria-pressed="${sel}"`}><span class="hd">${ar()?p.ar:p.en}${sel===undefined?chev():'<span class="pick"></span>'}</span>
  <span class="meas"><span class="dots" aria-hidden="true">${'<i></i>'.repeat(p.id/10)}</span><span class="num">${n(p.id)}</span></span>
  <span class="mac" style="display:block">${{100:t('Lightest','الأخف'),150:t('In the middle','الوسط'),200:t('Most protein','الأعلى بروتين')}[p.id]}${t(': ','، ')}${mac(p)}</span></button>`;

/* plan leader: one dot per delivery day, or per week when the plan is long */
const planDots=()=>{const {done,total}=WJ.progress(),wk=total>30,u=wk?(S().daysPerWeek||6):1,N=Math.ceil(total/u),D=Math.ceil(done/u);
  return `<div class="pd" aria-hidden="true">${Array.from({length:N},(_,i)=>`<i class="${i+1<D?'dn':i+1===D?'now':''}"></i>`).join('')}</div>
  <div class="ends"><span>${WJ.fmt(S().start,L,{day:'numeric',month:'short'})}</span><b>${done?t(`Day ${done} of ${total}`,`اليوم ${n(done)} من ${n(total)}`):t(`${total} delivery days`,`${n(total)} يوم توصيل`)}</b><span>${WJ.fmt(S().end,L,{day:'numeric',month:'short'})}</span></div>`};

/* ---------- orders being written: kept per day and kitchen until saved ---------- */
let drafts={}, last={};
const saved=d=>S().picks[d];
const draft=(d,k)=>{const x=drafts[d]=drafts[d]||{};return x[k]=x[k]||(saved(d)?.kitchen===k?[...saved(d).meals]:[])};
const dirty=(d,k)=>{const x=drafts[d]?.[k];if(!x)return false;const s=saved(d);return s?.kitchen===k?[...x].sort().join()!==[...s.meals].sort().join():x.length>0};
const pending=d=>{const k=last[d];return k!=null&&dirty(d,k)?k:Object.keys(drafts[d]||{}).map(Number).find(k=>dirty(d,k))};
const nextOpen=()=>WJ.openDays()[0];
const notices=()=>{const o=WJ.openDays(),r=[];o.slice(0,2).forEach(d=>r.push({d,a:t(`${long(d)} is still blank`,`${long(d)} ما اخترت له`),b:t(`Choose by ${long(WJ.chooseBy(d))}`,`اختر قبل نهاية ${long(WJ.chooseBy(d))}`)}));return r};

const dayRow=d=>{const s=WJ.status(d),p=saved(d),o=Number(d.slice(8)),pk=pending(d);
  if(s==='off')return `<li class="day off"><span class="dt">${n(o)} ${WJ.fmt(d,L,{weekday:'short'})}</span><span class="s">${t('No delivery','ما في توصيل')}</span></li>`;
  const cls={today:'now',locked:'locked',auto:'locked',set:'chosen',open:'open'}[s];
  const until=WJ.chooseBy(d)===WJ.today?t('Today is the last day to change it','اليوم آخر يوم للتغيير'):t(`You can change it until ${short(WJ.chooseBy(d))}`,`تقدر تغيّره لغاية ${short(WJ.chooseBy(d))}`);
  let a,b,c;
  if(pk!=null){a=kn(pk);b=`${n(drafts[d][pk].length)}/${n(WJ.need())}`;c=t('Not saved yet. Tap to finish','ما انحفظ. اضغط وكمّل')}
  else if(s==='open'){a=t('Still blank','فاضي');b=t('Choose','اختر');c=t(`${dishes(WJ.need())}, by ${short(WJ.chooseBy(d))}`,`${dishes(WJ.need())}، لغاية ${short(WJ.chooseBy(d))}`)}
  else if(s==='auto'){a=t('Wjbti picks for you','وجبتي تختار لك');b='';c=t('Too late to choose','فات وقت الاختيار')}
  else{a=kn(p.kitchen);b=n(WJ.totals(p.meals).kcal);c=s==='today'?t('On the menu today','منيو اليوم'):s==='locked'?t('Chosen. Too late to change','مختار، وفات وقت التغيير'):until}
  return `<li><button class="day ${pk!=null?'open':cls}" data-a="day" data-v="${d}"><span class="dt"><b>${n(o)}</b><i>${WJ.fmt(d,L,{weekday:'short'})}</i></span><span>${line(a,b)}<span class="s">${c}</span></span>${s==='open'&&pk==null?'<span class="plus"></span>':chev()}</button></li>`};

/* ---------- screens ---------- */
const D4=['r8_1','r2_0','r9_2','r10_2']; let shown=D4[0];
const mains=k=>[...WJ.kitchen(k).meals].sort((a,b)=>b.protein-a.protein), FACE={1:'r1_1',3:'p3_1',4:'p4_1',5:'r5_0',6:'p6_0',7:'p7_1',9:'p9_1',11:'r11_2'}, face=k=>`${K}food/${FACE[k]||WJ.kitchen(k).meals[0].id}.webp`;
const kOf=id=>WJ.kitchens.find(k=>k.meals.some(m=>m.id===id)).id;
const V={};

V.home=()=>sub()?subHome():`${mast()}<div class="body">
<section class="open wrap"><h1>${t('One plan, a different kitchen every day','خطة وحدة،<br>وكل يوم مطبخ غير')}</h1><p class="lede">${t('Pick from 12 restaurants. We deliver.','اختر وجباتك من 12 مطعم، والتوصيل علينا.')}</p>
${btn(t('Choose Your Plan','اختر خطتك'),'signup')}</section>
<button class="ad" data-a="kitchen" data-v="3"><img class="shot" src="${K}food/p3_1.webp" alt=""><span class="cap">${lg(3)}<span><span class="who"><span class="tag">${t('Ad','إعلان')}</span><bdi>Eatsmart</bdi></span>${line(nm(adMeal()),cals(342))}</span></span></button>
<section class="set"><div class="wrap"><h2>${t('The set menus','ثلاث خطط')}</h2><p class="lede">${t('Each dot is 10 g of protein and 10 g of carbs. Every plan has 50 g of fat.','كل نقطة تعني 10 غ بروتين و10 غ كارب. والدهون 50 غ في كل الخطط.')}</p>
<div style="margin-top:24px">${WJ.plans.map(p=>planRow(p,'signup')).join('')}</div></div></section>
<section class="menu"><button class="stage" data-a="shown">${plate(shown,Math.min(innerWidth-24,400))}</button>
<div class="wrap"><h2 style="margin-top:20px">${t('On the menu','من المنيو')}</h2><p class="lede">${t('Tap a dish to see its plate, then tap the plate for details.','اضغط على الطبق عشان تشوفه، وعلى الصورة للتفاصيل.')}</p>
<div class="colhead"><span>${t('Dish','الطبق')}</span><span>${t('Calories','السعرات')}</span></div><ul class="dishes">
${D4.map(i=>{const m=WJ.meal(i);return`<li><button class="dish" data-a="show" data-v="${i}" aria-pressed="${i===shown}"><span>${line(nm(m),n(m.kcal))}<span class="sub">${kn(kOf(i))}</span></span><span class="pick"></span></button></li>`}).join('')}</ul></div></section>
${kitchensBlock()}
<section class="how wrap"><h2>${t('How it works, in three courses','طريقتنا في ثلاث أطباق')}</h2><ol>
${[[t('Starter','المقبلات'),t('Choose your plan','اختر خطتك'),t('Lose weight, Lifestyle or Muscle builder.','نزول الوزن، نمط حياة، أو زيادة عضل.')],[t('Main','الرئيسي'),t('Pick your meals','اختر وجباتك'),t('A different restaurant each day, if you like.','كل يوم من مطعم، على ذوقك.')],[t('Dessert','التحلية'),t('We deliver','نوصّل لك'),t('To your address. You just eat.','لعنوانك، وعليك الأكل بس.')]]
 .map(([c,b,d])=>`<li><span class="crs">${c}</span><div><b>${b}</b><p class="d">${d}</p></div></li>`).join('')}</ol>${btn(t('Choose Your Plan','اختر خطتك'),'signup')}
<p class="note">${t('Meal changes need 3 working days’ notice.','تغيير الوجبات يحتاج إشعار قبل 3 أيام عمل.')}</p></section>
<div class="back"><img src="${K}brand/splash_logo.png" alt=""></div></div>`;

const uniq=ids=>[...new Set(ids)];
const tableOf=ids=>`<div class="table" data-table>${uniq(ids).map((i,x)=>`<button data-a="dish" data-v="${i}" data-x="${x}" aria-label="${nm(WJ.meal(i)).replace(/<[^>]+>/g,'')}">${RIM[i]?plate(i,i==='r9_0'?222:244):`<img class="rect" src="${K}${WJ.meal(i).img}" alt="">`}</button>`).join('')}</div>`;
const todayLines=ids=>`<div class="wrap"><ul class="lines">${uniq(ids).map((i,x)=>{const m=WJ.meal(i),c=ids.filter(j=>j===i).length;return`<li><button class="tl${x?'':' on'}" data-a="dish" data-v="${i}" data-x="${x}">${line((c>1?`${n(c)} × `:'')+nm(m),n(m.kcal*c),1)}${chev()}</button></li>`}).join('')}</ul></div>`;
const subAd=()=>`<button class="adrow" data-a="kitchen" data-v="3"><img class="shot" src="${K}food/p3_1.webp" alt=""><span class="tx"><span class="tag">${t('Ad','إعلان')}</span><b><bdi>Eatsmart</bdi></b><span>${nm(adMeal())}</span><span class="line"><span class="ld"></span><span>${cals(342)}</span></span></span></button>`;
const subHome=()=>{const p=saved(WJ.today),now=WJ.status(WJ.today)==='today'&&p,first=WJ.days(1)[0],fp=saved(first),op=WJ.openDays(),nx=op[0],up=WJ.days().filter(d=>d>WJ.today&&WJ.status(d)!=='off').slice(0,4);
  let head;
  if(now)head=`<section class="today"><div class="wrap"><h1>${t('Today’s menu','منيو اليوم')}</h1><p class="date">${t(`${long(WJ.today)}, from ${kn(p.kitchen)}`,`${long(WJ.today)}، من ${kn(p.kitchen)}`)}</p></div>${tableOf(p.meals)}${todayLines(p.meals)}</section>`;
  else if(fp)head=`<section class="today"><div class="wrap"><h1>${t('Your first menu','أول منيو لك')}</h1><p class="date">${t(`${long(first)}, from ${kn(fp.kitchen)}`,`${long(first)}، من ${kn(fp.kitchen)}`)}</p></div>${tableOf(fp.meals)}${todayLines(fp.meals)}</section>`;
  else head=`<section class="today wrap"><h1>${t('A blank menu, all yours','المنيو فاضي وينتظرك')}</h1><p class="date">${t(`Your first day is ${long(first)}`,`أول يوم لك ${long(first)}`)}</p>
   <ol class="slots">${Array.from({length:WJ.need()},(_,i)=>`<li>${n(i+1)}<span class="ld"></span></li>`).join('')}</ol><div style="padding:16px 0 24px">${btn(t(`Choose for ${wday(first)}`,`اختر وجبات ${wday(first)}`),'day',first)}</div></section>`;
  const blank=nx&&(now||fp)?`<section class="blank wrap"><h2>${t(`${daysN(op.length)} still blank`,`باقي ${daysN(op.length)} بدون اختيار`)}</h2><p class="lede" style="margin-top:8px">${t(`Next is ${long(nx)}. Choose by ${long(WJ.chooseBy(nx))}.`,`التالي ${long(nx)}. اختر قبل نهاية ${long(WJ.chooseBy(nx))}.`)}</p>${btn(t(`Choose for ${wday(nx)} ${Number(nx.slice(8))}`,`اختر وجبات ${wday(nx)} ${n(Number(nx.slice(8)))}`),'day',nx)}</section>`:'<div style="height:28px"></div>';
  return `${mast()}<div class="body">${head}${subAd()}${blank}
  <section><div class="wrap" style="padding-bottom:12px"><h2 style="font-size:28px">${t('Coming up','الأيام الجاية')}</h2></div><ul class="days-l">${up.map(dayRow).join('')}</ul><button class="row wrap" data-a="tab" data-v="meals">${t('All my meals','كل وجباتي')}<span class="go">${chev()}</span></button></section>
  <button class="mine" data-a="tab" data-v="subscription"><span class="wrap" style="display:block"><span class="big"><h2>${pname()}</h2><span class="n">${n(S().plan)}</span></span>${planDots()}</span></button></div>`};

const noPlan=(h,p)=>`${mast()}<div class="body"><div class="wrap"><h1 class="pg">${h}</h1><p class="lede">${p}</p><ol class="slots" aria-hidden="true">${'<li><span class="ld"></span></li>'.repeat(4)}</ol><div style="margin-top:28px">${btn(t('Choose Your Plan','اختر خطتك'),'signup')}</div></div></div>`;
V.meals=()=>{if(!sub())return noPlan(t('My meals','وجباتي'),t('Nothing here yet. Your menu starts with a plan.','ما في وجبات للحين. المنيو يبدأ من الخطة.'));
  const op=WJ.openDays(),nx=op[0];let m='';
  return `${mast()}<div class="body"><div class="wrap"><h1 class="pg">${t('My meals','وجباتي')}</h1><p class="lede" style="margin-top:8px">${op.length?t(`${daysN(op.length)} still blank. The menu closes 3 working days before.`,`باقي ${daysN(op.length)} بدون اختيار. الاختيار يسكّر قبلها بـ3 أيام عمل.`):t('Every day is chosen.','كل الأيام مختارة.')}</p>${nx?`<div style="padding-top:16px">${btn(t(`Choose for ${wday(nx)} ${Number(nx.slice(8))}`,`اختر وجبات ${wday(nx)} ${n(Number(nx.slice(8)))}`),'day',nx)}</div>`:''}</div>
  ${WJ.days().map(d=>{const x=d.slice(0,7),h=x!==m?`${m?'</ul>':''}<h2 class="mon" style="font-size:22px">${WJ.fmt(d,L,{month:'long'})}</h2><ul class="days-l">`:'';m=x;return h+dayRow(d)}).join('')}</ul><div class="end"></div></div>`};

V.day=({d})=>{const s=WJ.status(d),p=saved(d),nx=WJ.days().find(x=>['set','open'].includes(WJ.status(x)));
  const say=s==='locked'||s==='auto'?t(`Changes for this day closed on ${long(WJ.chooseBy(d))}. This order is final.`,`التغيير لهذا اليوم سكّر ${long(WJ.chooseBy(d))}، وطلبك عند المطبخ مثل ما هو.`):s==='today'?t('This is today’s order.','هذا طلب اليوم.'):'';
  return `${top(long(d))}<div class="body"><div class="rail"></div><div class="tick">${p?`<div class="k">${lg(p.kitchen)}${kn(p.kitchen)}</div><ul class="wr">${ticket(p.meals,1)}</ul>${total(p.meals)}`:`<div class="big">${t('Wjbti picks for you','وجبتي تختار لك')}</div>`}</div>
  <div class="pad"><p style="font-weight:${ar()?500:600}">${say}</p>${nx?`<div style="margin-top:20px">${btn(t(`Go to ${wday(nx)} ${Number(nx.slice(8))} instead`,`روح ليوم ${wday(nx)} ${n(Number(nx.slice(8)))}`),'dayswap',nx,'line')}</div>`:''}</div></div>`};

const ORDER=[9,8,3,6,10,7,2,1,4,5,11,0];
V.kitchens=({d})=>`${top(long(d))}<div class="body"><div class="wrap"><h1 class="pg">${t('Which kitchen?','من أي مطبخ؟')}</h1><p class="lede" style="margin-top:8px">${t(`One kitchen for the day, ${dishes(WJ.need())}.`,`مطبخ واحد لليوم، و${dishes(WJ.need())}.`)}</p></div><ul class="kl">
 ${ORDER.filter(k=>WJ.kitchen(k).meals.length).map(k=>{const x=drafts[d]?.[k],near=Object.keys(S().picks).filter(e=>e!==d&&e>=WJ.today&&S().picks[e].kitchen===k).sort()[0];
  const s=dirty(d,k)&&x.length?`<span class="s had">${t(`${dishes(x.length)} written, not saved`,`${dishes(x.length)} مكتوبة، ما انحفظت`)}</span>`:saved(d)?.kitchen===k?`<span class="s had">${t('Your saved order','طلبك المحفوظ')}</span>`:near?`<span class="s">${t(`Yours on ${short(near)}`,`طلبك يوم ${short(near)}`)}</span>`:`<span class="s">${dishes(WJ.kitchen(k).meals.length)}</span>`;
  return `<li><button class="kr" data-a="order" data-d="${d}" data-v="${k}">${lg(k)}<span><b>${kn(k)}</b>${s}</span><img class="shot" loading="lazy" src="${face(k)}" alt=""></button></li>`}).join('')}</ul>
 <p class="note wrap" style="padding-bottom:28px">${t('150 Carbs is the 12th kitchen. Its dishes are in the full app.',`المطبخ الثاني عشر هو ${n('150 Carbs')}، وأطباقه في التطبيق الكامل.`)}</p></div>`;

const ordRow=(m,c)=>`<li class="ord${c?' on':''}" data-id="${m.id}"><button class="add" data-a="add" data-v="${m.id}"><img class="shot" src="${K}${m.img}" alt=""><span class="tx"><span class="n">${nm(m)}</span><span class="line"><span class="ld run"></span><span class="cal">${n(m.kcal)}</span></span><span class="m">${mac(m)}</span></span><span><span class="plus"></span><span class="q">${c||''}</span></span></button><button class="minus" data-a="less" data-v="${m.id}" aria-label="${t('Take one off: ','شيل واحد: ')}${nm(m).replace(/<[^>]+>/g,'')}"><i></i></button></li>`;
const slip=(d,k)=>{const x=draft(d,k),N=WJ.need(),left=N-x.length,same=!left&&!dirty(d,k);
  return `<ul class="wr">${ticket(x)}</ul><div class="sum"><span>${t(`${x.length} of ${N} dishes`,`${n(x.length)} من ${n(N)} أطباق`)}</span><b><span data-sum>${WJ.totals(x).kcal.toLocaleString('en-US')}</span> ${t('cal','سعرة')}</b></div>`+
  (left?`<button class="btn wait" data-a="hint"><span>${x.length?t(`Pick ${left} more`,`باقي ${dishes(left)}`):t(`Tap ${dishes(N)}: ${each()}`,`اختر ${dishes(N)}: ${each()}`)}</span></button>`:btn(same?t('Saved. Back to my days','محفوظ. ارجع لأيامي'):t('Save this order','احفظ الطلب'),same?'back':'save',d,same?'ink':''))};
V.order=({d,k})=>{const oth=Object.keys(drafts[d]||{}).map(Number).find(x=>x!==k&&dirty(d,x)&&drafts[d][x].length),sv=saved(d);
  return `${top(short(d),`<button class="rt" data-a="other">${t('Other kitchens','مطابخ ثانية')}</button>`)}<div class="body${draft(d,k).length>=WJ.need()?' full':''}" style="padding-bottom:310px"><div class="khead">${lg(k)}<div><h1>${kn(k)}</h1><p>${t('Tap a dish to write it down. Tap again for two.','اضغط على الطبق وينكتب بطلبك. ومرة ثانية لاثنين.')}</p></div></div>
  ${oth!=null?`<div class="kept"><span>${t(`${dishes(drafts[d][oth].length)} from ${kn(oth)} kept for you`,`${dishes(drafts[d][oth].length)} من ${kn(oth)} محفوظة لك`)}</span><button data-a="order" data-d="${d}" data-v="${oth}">${t('Go back','ارجع لها')}</button></div>`
   :sv&&sv.kitchen!==k?`<div class="kept"><span>${t(`Your ${kn(sv.kitchen)} order stays until you save this one`,`طلبك من ${kn(sv.kitchen)} باقي حتى تحفظ هذا`)}</span></div>`:''}
  <ul class="ords">${mains(k).map(m=>ordRow(m,draft(d,k).filter(i=>i===m.id).length)).join('')}</ul></div><div class="slip zz" data-slip aria-live="polite">${slip(d,k)}</div>`};

V.saved=({d})=>{const p=saved(d),nx=nextOpen();return `<div class="body dark"><div class="wrap" style="padding-top:env(safe-area-inset-top)"><h1>${t('Order’s in','وصل طلبك للمطبخ')}</h1></div><div class="rail"></div><div class="tick" data-drop><div class="big">${long(d)}</div><div class="k">${lg(p.kitchen)}${kn(p.kitchen)}</div><ul class="wr">${ticket(p.meals)}</ul>${total(p.meals)}</div>
 <div class="pad stack">${nx?btn(t(`Next: ${wd(nx)}`,`التالي: ${wd(nx)}`),'dayswap',nx):`<p style="color:#fff;font-weight:600">${t('Every day on your plan is chosen.','كل أيام خطتك مختارة.')}</p>`}${btn(t('Done for now','يكفي الحين'),'back','','line')}</div></div>`};

V.restaurants=()=>`${top(t('Restaurants','المطاعم'))}<div class="body"><div class="wrap"><h1 class="pg">${t('The 12 kitchens','المطابخ الـ12')}</h1></div><ul class="kl">${ORDER.map(k=>{const x=WJ.kitchen(k);return`<li><button class="kr" data-a="kitchen" data-v="${k}">${lg(k)}<span><b>${kn(k)}</b><span class="s">${t(`${x.count} dishes`,`${n(x.count)} طبق`)}</span></span>${x.meals.length?`<img class="shot" loading="lazy" src="${face(k)}" alt="">`:`<span style="display:grid;place-items:center end;padding-inline-end:20px">${chev().replace('<img','<img style="width:20px;height:20px"')}</span>`}</button></li>`}).join('')}</ul><div class="end"></div></div>`;
V.kitchen=({k})=>{const x=WJ.kitchen(k),nx=sub()&&nextOpen(),b=!x.meals.length?'':nx?btn(t(`Order for ${wd(nx)}`,`اطلب منه ليوم ${wd(nx)}`),'orderfrom',k):sub()?'':btn(t('Choose Your Plan','اختر خطتك'),'signup');
  return `${top(kn(k))}<div class="body"><div class="khead">${lg(k)}<div><h1>${kn(k)}</h1><p>${x.meals.length?t(`${x.count} dishes. Here are ${x.meals.length} of them.`,`${n(x.count)} طبق، وهذي ${n(x.meals.length)} منها.`):t(`${x.count} dishes`,`${n(x.count)} طبق`)}</p></div></div>
  ${x.meals.length?`<ul class="ords">${mains(k).map(m=>`<li class="ord"><button class="add" data-a="dish" data-v="${m.id}"><img class="shot" src="${K}${m.img}" alt=""><span class="tx"><span class="n">${nm(m)}</span><span class="line"><span class="ld"></span><span class="cal">${n(m.kcal)}</span></span><span class="m">${mac(m)}</span></span>${chev()}</button></li>`).join('')}</ul>`:`<div class="wrap"><p class="lede">${t('The dishes from 150 Carbs are in the full app.',`أطباق ${n('150 Carbs')} موجودة في التطبيق الكامل.`)}</p><div style="margin-top:20px">${btn(t('See the other kitchens','شوف باقي المطابخ'),'others','','line')}</div></div>`}<div class="end"></div></div>${b?`<div class="foot">${b}</div>`:''}`};
const RATIO={p1_1:1.12,r1_0:.89,r1_1:.89,r1_2:.89,r3_0:1.5,r3_1:1.26,r3_2:1.5,p3_1:1.5,r4_0:1.5,r4_1:1.5,r5_0:1.33,r5_1:1.5,p5_0:1.41,p5_1:1.5};
V.dish=({id})=>{const m=WJ.meal(id),k=kOf(id),r=RATIO[id]||(/^(r6|p6|r7|p7|r10|p10)/.test(id)?.92:1),g=x=>t(`${x} g`,`${n(x)} غ`);
  return `${top(kn(k))}<div class="body dishpg"><img class="photo" src="${K}${m.img}" alt="${nm(m).replace(/<[^>]+>/g,'')}" style="aspect-ratio:${r}"><div class="wrap"><h1>${nm(m)}</h1><div class="facts"><div class="row kc">${t('Calories','السعرات')}<span class="ld"></span><b>${n(m.kcal)}</b></div>
  ${[[t('Protein','بروتين'),m.protein],[t('Carbs','كارب'),m.carbs],[t('Fat','دهون'),m.fat]].filter(x=>x[1]!=null).map(x=>`<div class="row">${x[0]}<span class="ld"></span><b>${g(x[1])}</b></div>`).join('')}
  <button class="row" data-a="kitchen" data-v="${k}">${t('Kitchen','المطبخ')}<span class="ld"></span><b>${kn(k)}</b>${chev()}</button></div></div><div class="end"></div></div>`};

V.notices=()=>{const x=notices();return `${top(t('Notifications','الإشعارات'))}<div class="body"><div class="wrap"><h1 class="pg">${x.length?t('Waiting for you','ينتظرون اختيارك'):t('Nothing new','ما في جديد')}</h1>${x.length?'':`<p class="lede">${t('Every day is chosen.','كل الأيام مختارة.')}</p>`}</div><ul class="days-l" style="margin-top:20px">${x.map(o=>`<li><button class="day open" data-a="day" data-v="${o.d}"><span class="dt"><b>${n(Number(o.d.slice(8)))}</b><i>${WJ.fmt(o.d,L,{weekday:'short'})}</i></span><span><span class="nm" style="display:block">${o.a}</span><span class="s">${o.b}</span></span>${chev()}</button></li>`).join('')}</ul></div>`};

const planFacts=()=>{const p=WJ.plan(S().plan),row=(a,b)=>`<div class="row">${a}<span class="ld"></span><b>${b}</b></div>`;
 return `<div class="facts">${row(t('Every day','كل يوم'),each())}${row(t('Protein and carbs','بروتين وكارب'),t(`${p.protein} g and ${p.carbs} g`,`${n(p.protein)} غ و${n(p.carbs)} غ`))}${row(t('First day','أول يوم'),long(S().start))}${row(t('Last day','آخر يوم'),long(S().end))}${row(t('No delivery','بدون توصيل'),offDays())}${row(t('Deliver to','التوصيل إلى'),S().area?S().area[L]:t('Added in the full app','يُضاف في التطبيق الكامل'))}</div>`};
V.subscription=()=>sub()?`${mast()}<div class="body"><section class="mine"><div class="wrap"><div class="big"><h1>${pname()}</h1><span class="n">${n(S().plan)}</span></div>${planDots()}${planFacts()}<p class="note" style="color:var(--ink)">${t('Meal changes need 3 working days’ notice.','تغيير الوجبات يحتاج إشعار قبل 3 أيام عمل.')}</p></div></section><button class="row wrap" data-a="tab" data-v="meals">${t('See my days','شوف أيامي')}<span class="go">${chev()}</span></button><button class="row wrap" data-a="go" data-v="restaurants">${t('See all 12 restaurants','شوف كل المطاعم')}<span class="go">${chev()}</span></button></div>`
 :noPlan(t('Subscription','الاشتراك'),t('No plan yet. There are three to choose from.','ما عندك خطة للحين. عندنا ثلاث تختار منها.'));
V.profile=()=>`${mast()}<div class="body"><div class="wrap"><h1 class="pg">${sub()&&S().name?t(S().name,S().nameAr):t('Profile','حسابي')}</h1><h2 style="font-size:20px;margin-top:28px;padding-bottom:10px;border-bottom:2px solid var(--ink)">${t('Language','اللغة')}</h2>
 ${[['en','English'],['ar','العربية']].map(([v,x])=>`<button class="choice" data-a="lang" data-v="${v}" lang="${v}" aria-pressed="${L===v}">${x}<span class="pick"></span></button>`).join('')}
 <h2 style="font-size:20px;margin-top:36px;padding-bottom:10px;border-bottom:2px solid var(--ink)">${t('Try the prototype','جرّب النموذج')}</h2>
 <button class="choice" data-a="as" data-v="guest">${t('Start again as guest','ابدأ من جديد كزائر')}${ic('ic_arrow_right','ink-i flip').replace('<img','<img width="20"')}</button><button class="choice" data-a="as" data-v="sub">${t('Open as Sara','افتح كحساب سارة')}${ic('ic_arrow_right','ink-i flip').replace('<img','<img width="20"')}</button></div></div>`;

/* sign-up */
const prog=s=>{const x=[t('Plan','الخطة'),t('Your days','أيامك'),t('Check it','راجعها')];return `<div class="prog" role="img" aria-label="${t(`Step ${s} of 3`,`الخطوة ${s} من 3`)}">${x.map((w,i)=>`${i?`<span class="ld${i<s?' dn':''}"></span>`:''}<${i+1===s?'b':'span'}>${n(i+1)} ${w}</${i+1===s?'b':'span'}>`).join('')}</div>`};
const okStart=d=>d>=WJ.firstEditable&&WJ.dow(d)!==5&&WJ.dow(d)!==S().extraOff;
const fixStart=()=>{while(!okStart(S().start))S().start=WJ.add(S().start,1)};
V.signup=({s,edit})=>{const st=S(),next=(x)=>`<div class="foot">${btn(edit?t('Done','تم'):x,edit?'back':'step',s+1,s===1&&!st.plan?'wait':'')}</div>`;
 if(s===1)return `${top(t('Choose Your Plan','اختر خطتك'))}<div class="body su">${prog(1)}<div class="wrap"><h1 class="pg">${t('The set menus','ثلاث خطط')}</h1><p class="lede" style="margin-top:8px">${t('One dot is 10 g of protein and 10 g of carbs.','النقطة 10 غ بروتين و10 غ كارب.')}</p></div>${WJ.plans.map(p=>planRow(p,'plan',st.plan===p.id)).join('')}<div class="end"></div></div>${st.plan?next(t('Next: your days','التالي: أيامك')):`<div class="foot"><button class="btn wait" data-a="needplan"><span>${t('Tap a plan to go on','اختر خطة عشان تكمّل')}</span></button></div>`}`;
 if(s===2){const stp=(k,lo,hi)=>`<span class="st"><button data-a="dec" data-v="${k}" aria-label="${t('Less','أقل')}"${st[k]<=lo?' disabled':''}><i></i></button><b>${n(st[k])}</b><button class="p" data-a="inc" data-v="${k}" aria-label="${t('More','أكثر')}"${st[k]>=hi?' disabled':''}><i></i></button></span>`;
  const list=[];for(let d=WJ.firstEditable;list.length<18;d=WJ.add(d,1))if(okStart(d))list.push(d);
  return `${top(t('Your days','أيامك'))}<div class="body">${prog(2)}<div class="wrap"><h1 class="pg">${t('Your days','أيامك')}</h1>
  <div class="opt first"><div class="line"><span>${t('Meals a day','وجبات باليوم')}</span><span class="ld"></span>${stp('mealsPerDay',1,3)}</div></div><div class="opt"><div class="line"><span>${t('Snacks a day','سناكات باليوم')}</span><span class="ld"></span>${stp('snacksPerDay',0,2)}</div></div>
  <div class="opt"><h3>${t('Delivery days a week','أيام التوصيل بالأسبوع')}</h3><p>${t('Friday is always off.','الجمعة دايماً إجازة.')}</p><div class="seg">${[5,6].map(x=>`<button data-a="dpw" data-v="${x}" aria-pressed="${st.daysPerWeek===x}">${daysN(x)}</button>`).join('')}</div>
  ${st.daysPerWeek===5?`<h3 style="margin-top:16px">${t('Your other day off','يوم إجازتك الثاني')}</h3><div class="seg sm">${[6,0,1,2,3,4].map(x=>`<button data-a="offd" data-v="${x}" aria-pressed="${st.extraOff===x}">${ar()?wday(WJ.add('2026-12-13',x)).replace('ال',''):WJ.fmt(WJ.add('2026-12-13',x),L,{weekday:'short'})}</button>`).join('')}</div>`:''}</div>
  <div class="opt"><h3>${t('For how long','المدة')}</h3><div class="seg">${[1,2,3].map(x=>`<button data-a="mon" data-v="${x}" aria-pressed="${st.months===x}">${months(x)}</button>`).join('')}</div></div>
  <div class="opt"><h3>${t('First day','أول يوم')}</h3><p>${t(`Last day: ${long(WJ.planEnd())}`,`آخر يوم: ${long(WJ.planEnd())}`)}</p><div class="strip" data-strip>${list.map(d=>`<button data-a="start" data-v="${d}" aria-pressed="${st.start===d}"><span>${ar()?wday(d).replace('ال',''):WJ.fmt(d,L,{weekday:'short'})}</span><b>${n(Number(d.slice(8)))}</b><span>${WJ.fmt(d,L,{month:'short'})}</span></button>`).join('')}</div></div><div class="end"></div></div></div>${next(t('Next: check it','التالي: راجعها'))}`}
 const row=(a,b,to)=>`<li>${to?`<button class="row" data-a="edit" data-v="${to}">${a}<span class="ld"></span><b>${b}</b>${chev()}</button>`:`<div class="row fix">${a}<span class="ld"></span><b>${b}</b></div>`}</li>`;
 return `${top(t('Check it','راجعها'))}<div class="body">${prog(3)}<div class="wrap"><h1 class="pg">${t('Your order','طلبك')}</h1><p class="lede" style="margin-top:8px">${t('Tap any line to change it.','اضغط على أي سطر عشان تغيّره.')}</p><ul class="chk">
 ${row(t('Plan','الخطة'),`${pname()} ${n(st.plan)}`,1)}${row(t('Every day','كل يوم'),each(),2)}${row(t('Delivery','التوصيل'),t(`${st.daysPerWeek} days a week`,`${daysN(st.daysPerWeek)} بالأسبوع`),2)}${row(t('Days off','الإجازة'),offDays(),2)}${row(t('Length','المدة'),months(st.months),2)}${row(t('First day','أول يوم'),long(st.start),2)}${row(t('Last day','آخر يوم'),long(WJ.planEnd()))}</ul>
 <p class="note" style="color:var(--ink);font-size:16px">${t('Price shows here in the real app','السعر يظهر هنا في التطبيق')}</p></div><div class="end"></div></div><div class="foot">${btn(t('Subscribe','اشترك'),'subscribe')}</div>`};
V.done=()=>{const st=S(),f=WJ.days(1)[0];return `<div class="body dark"><div class="wrap" style="padding-top:env(safe-area-inset-top)"><h1>${t('You have a table','طاولتك محجوزة')}</h1></div><div class="rail"></div><div class="tick" data-drop><div class="big">${pname()} ${n(st.plan)}</div><ul class="wr">${[[t('Every day','كل يوم'),each()],[t('First day','أول يوم'),short(st.start)],[t('Last day','آخر يوم'),short(st.end)]].map(([a,b])=>`<li><span class="a">${a}</span><span class="ld"></span><span>${b}</span></li>`).join('')}</ul></div>
 <div class="pad"><p style="color:#fff;font-weight:${ar()?500:600};margin-bottom:20px">${t(`The menu for ${long(f)} is blank. Fill it now, or have a look around first.`,`منيو ${long(f)} فاضي. اختر له الحين، أو خذ لفة أول.`)}</p><div class="stack">${btn(t(`Choose for ${wday(f)}`,`اختر وجبات ${wday(f)}`),'dayswap',f)}${btn(t('Go to my home','روح للرئيسية'),'back','','line')}</div></div></div>`};

/* ---------- navigation: a stack of live screens ---------- */
const TABS=['home','meals','subscription','profile'];
let busy=false, stack=[], tabScroll={}, running=[];
const EASE='cubic-bezier(.22,1,.36,1)';
const paint=e=>{const b=e.el.querySelector('.body'),y=b?b.scrollTop:0,sx=e.el.querySelector('[data-strip]')?.scrollLeft;e.el.innerHTML=V[e.n](e.p||{});e.el.className='scr'+(TABS.includes(e.n)?' tabbed':'');const c=e.el.querySelector('.body');if(c)c.scrollTop=y;if(sx!=null&&e.el.querySelector('[data-strip]'))e.el.querySelector('[data-strip]').scrollLeft=sx;after(e.el)};
const make=(n,p)=>{const e={n,p,el:document.createElement('section')};app.insertBefore(e.el,bar);paint(e);return e};
const anim=(el,k,o)=>{const a=el.animate(k,{duration:still.matches?1:260,easing:EASE,fill:'both',...o});running.push(a);return a.finished.catch(()=>{}).then(()=>{a.cancel()})};
const settle=()=>{toastEl.classList.remove('up');running.forEach(a=>{try{a.finish()}catch(e){}});running=[]};
const mark=()=>{stack.forEach((e,i)=>{const topmost=i===stack.length-1;e.el.inert=!topmost;e.el.classList.remove('live')});const c=stack[stack.length-1];bar.classList.toggle('off',!TABS.includes(c.n));
  bar.querySelectorAll('button').forEach(b=>b.dataset.v===c.n?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'))};
const focus=()=>{const h=stack[stack.length-1].el.querySelector('h1,h2');if(h){h.tabIndex=-1;h.focus({preventScroll:true})}};
const move=(from,to,back)=>{const s=ar()?-1:1,off=`translateX(${100*s}%)`,part=`translateX(${-24*s}%)`;from.el.classList.add('live');from.el.inert=true;
  if(back){from.el.style.zIndex=3;return Promise.all([anim(from.el,[{transform:'none'},{transform:off}]),anim(to.el,[{transform:part},{transform:'none'}])])}
  to.el.style.zIndex=3;return Promise.all([anim(from.el,[{transform:'none'},{transform:part}]),anim(to.el,[{transform:off},{transform:'none'}])]).then(()=>{to.el.style.zIndex=''})};
/* mode: push | back (n given: slide back to a new screen) | swap (replace the top, moving forward) */
const go=(n,p,mode='push')=>{settle();const from=stack[stack.length-1];if(mode!=='push')stack.pop();const to=make(n,p);stack.push(to);if(stack.length>12)stack.splice(1,1)[0].el.remove();mark();
  move(from,to,mode==='back').then(()=>{from.el.classList.remove('live');if(mode!=='push')from.el.remove()});focus()};
const back=()=>{if(stack.length<2)return;settle();const from=stack.pop(),to=stack[stack.length-1];paint(to);mark();move(from,to,true).then(()=>from.el.remove());focus();
  if(from.n==='order'&&dirty(from.p.d,from.p.k)&&drafts[from.p.d][from.p.k].length)toast(t('Your order is kept, but not saved yet','طلبك باقي، بس ما انحفظ'))};
const tab=n=>{settle();const c=stack[stack.length-1];if(c.n===n&&stack.length===1){c.el.querySelector('.body').scrollTo({top:0,behavior:still.matches?'auto':'smooth'});return}
  if(stack.length===1&&TABS.includes(c.n))tabScroll[c.n]=c.el.querySelector('.body').scrollTop;
  const old=stack;stack=[make(n)];stack[0].el.querySelector('.body').scrollTop=tabScroll[n]||0;old.forEach(e=>{if(e!==c)e.el.remove()});mark();c.el.classList.add('live');c.el.inert=true;stack[0].el.style.zIndex=1;
  anim(stack[0].el,[{opacity:0},{opacity:1}],{duration:still.matches?1:200}).then(()=>{c.el.remove()});focus()};
const reset=n=>{settle();stack.forEach(e=>e.el.remove());tabScroll={};stack=[make(n)];mark()};
const tell=()=>{try{parent.postMessage({wjbti:1,lang:L,state:sub()?'sub':'guest'},'*')}catch(e){}};

let tt;const toast=(m,hi)=>{toastEl.textContent=m;toastEl.className='toast up'+(hi?' hi':'');clearTimeout(tt);tt=setTimeout(()=>toastEl.classList.remove('up'),2400)};

/* a wrapped name gives its last line's end to the leader (computeLineMetrics in Flutter) */
const fit=root=>root.querySelectorAll('.nm,.tick .a').forEach(e=>{const l=e.nextElementSibling;if(!l||!l.classList.contains('ld'))return;e.style.width='';l.style.marginInlineStart='';
  const g=document.createRange();g.selectNodeContents(e);const R=[...g.getClientRects()].filter(r=>r.width);if(R.length<2)return;
  const rows=[];R.forEach(r=>{const o=rows.find(x=>Math.abs(x.b-r.bottom)<6);if(o){o.l=Math.min(o.l,r.left);o.r=Math.max(o.r,r.right)}else rows.push({b:r.bottom,l:r.left,r:r.right})});if(rows.length<2)return;
  rows.sort((a,b)=>a.b-b.b);const w=Math.max(...rows.map(o=>o.r-o.l)),z=rows[rows.length-1];e.style.width=Math.ceil(w)+1+'px';l.style.marginInlineStart=-(w-(z.r-z.l))+'px'});
const after=el=>{fit(el);const tb=el.querySelector('[data-table]');if(tb){let r;tb.addEventListener('scroll',()=>{cancelAnimationFrame(r);r=requestAnimationFrame(()=>{const box=tb.getBoundingClientRect(),ends=Math.abs(tb.scrollLeft)+tb.clientWidth>=tb.scrollWidth-4;let best=0,bd=1e9;
    tb.querySelectorAll('button').forEach((b,i)=>{const x=b.getBoundingClientRect(),d=Math.abs(ar()?box.right-x.right:x.left-box.left);if(d<bd){bd=d;best=i}});if(ends)best=tb.children.length-1;
    el.querySelectorAll('.tl').forEach((l,i)=>l.classList.toggle('on',i===best))})},{passive:true})}};

/* ---------- order updates without repainting the page ---------- */
let sumRaf;const tick=(el,a,b)=>{cancelAnimationFrame(sumRaf);const s=performance.now(),D=still.matches?1:260;const f=x=>{const p=Math.min(1,(x-s)/D);el.textContent=Math.round(a+(b-a)*(1-(1-p)**3)).toLocaleString('en-US');if(p<1)sumRaf=requestAnimationFrame(f)};el.textContent=a.toLocaleString('en-US');sumRaf=requestAnimationFrame(f)};
const write=(id,inc)=>{const e=stack[stack.length-1],{d,k}=e.p,x=draft(d,k),N=WJ.need(),was=WJ.totals(x).kcal;
  if(inc){if(x.length>=N){toast(t(`That is all ${N}. Take one off to swap it.`,`كملت الـ${N}. شيل واحد عشان تبدّل.`),1);return}x.push(id)}else{const i=x.lastIndexOf(id);if(i<0)return;x.splice(i,1)}
  last[d]=k;const c=x.filter(i=>i===id).length,li=e.el.querySelector(`.ord[data-id="${id}"]`);li.classList.toggle('on',c>0);li.querySelector('.q').textContent=c||'';e.el.querySelector('.body').classList.toggle('full',x.length>=N);
  const s=e.el.querySelector('[data-slip]'),h=s.offsetHeight;s.innerHTML=slip(d,k);if(inc)s.querySelector(`li[data-id="${id}"]`)?.classList.add('new');tick(s.querySelector('[data-sum]'),was,WJ.totals(x).kcal);
  const dh=s.offsetHeight-h;if(dh>0)anim(s,[{transform:`translateY(${dh}px)`},{transform:'none'}],{duration:still.matches?1:200});
  if(inc)li.querySelector('.q').animate([{transform:'scale(.6)'},{transform:'none'}],{duration:still.matches?1:180,easing:EASE})};
const openDay=(d,mode)=>{if(!['open','set'].includes(WJ.status(d)))return go('day',{d},mode);const k=pending(d)??saved(d)?.kitchen;k!=null?go('order',{d,k},mode):go('kitchens',{d},mode)};

const A={
 go:v=>go(v), tab, back,
 lang:v=>{if(v===L)return;L=v;H.lang=L;H.dir=ar()?'rtl':'ltr';drawBar();settle();stack.forEach(paint);mark();tell()},
 as:v=>{WJ.load(v);drafts={};last={};reset('home');tell()},
 signup:v=>{if(v)S().plan=Number(v);go('signup',{s:1})},
 plan:v=>{S().plan=Number(v);paint(stack[stack.length-1])}, needplan:()=>toast(t('Tap one of the three plans first','اختر وحدة من الخطط الثلاث أول')),
 step:v=>go('signup',{s:Number(v)}), edit:v=>go('signup',{s:Number(v),edit:1}),
 inc:v=>{S()[v]++;paint(stack[stack.length-1])}, dec:v=>{S()[v]--;paint(stack[stack.length-1])},
 dpw:v=>{S().daysPerWeek=Number(v);S().extraOff=v==='5'?(S().extraOff??6):null;fixStart();paint(stack[stack.length-1])}, offd:v=>{S().extraOff=Number(v);fixStart();paint(stack[stack.length-1])},
 mon:v=>{S().months=Number(v);paint(stack[stack.length-1])}, start:v=>{S().start=v;paint(stack[stack.length-1])},
 subscribe:()=>{WJ.subscribe();drafts={};last={};settle();const cur=stack.pop();stack.forEach(e=>e.el.remove());stack=[make('home'),cur];mark();go('done',{},'swap');drop();tell()},
 kitchen:v=>go('kitchen',{k:Number(v)}), others:()=>stack[stack.length-2]?.n==='restaurants'?back():go('restaurants',{},'swap'),
 dish:v=>go('dish',{id:v}), shown:()=>go('dish',{id:shown}),
 show:(v,b)=>{shown=v;const e=stack[stack.length-1].el;e.querySelectorAll('.dish').forEach(o=>o.setAttribute('aria-pressed',o===b));const s=e.querySelector('.stage');s.innerHTML=plate(v,Math.min(innerWidth-24,400));s.firstChild.animate([{opacity:0,transform:`translateX(${ar()?-24:24}px)`},{opacity:1,transform:'none'}],{duration:still.matches?1:240,easing:EASE})},
 day:v=>openDay(v), dayswap:v=>openDay(v,'swap'),
 order:(v,b)=>{const p={d:b.dataset.d,k:Number(v)};stack[stack.length-1].n==='order'?go('order',p,'swap'):go('order',p)},
 orderfrom:v=>go('order',{d:nextOpen(),k:Number(v)}),
 other:()=>{const {d}=stack[stack.length-1].p;stack[stack.length-2]?.n==='kitchens'?(settle(),(f=>{const to=stack[stack.length-1];paint(to);mark();move(f,to,true).then(()=>f.el.remove());focus()})(stack.pop())):go('kitchens',{d},'back')},
 add:v=>write(v,1), less:v=>write(v,0), hint:()=>toast(t('Tap a dish above to write it down','اضغط على طبق فوق وينكتب هنا'),1),
 save:async v=>{const e=stack[stack.length-1],{d,k}=e.p;if(!WJ.pick(d,k,draft(d,k)))return toast(t('This day can no longer change','ما يمكن تغيير هذا اليوم'),1);delete drafts[d];delete last[d];
  /* hand the ticket over the counter */
  const s=e.el.querySelector('[data-slip]');busy=true;await anim(s,[{transform:'none'},{transform:'translateY(-46%)',opacity:1,offset:.6},{transform:'translateY(-80%)',opacity:0}],{duration:still.matches?1:240,easing:'cubic-bezier(.5,0,.8,.4)'});s.style.visibility='hidden';busy=false;
  while(stack.length>2&&['kitchens','order','day','kitchen','restaurants','notices','dish'].includes(stack[stack.length-2].n)){stack.splice(stack.length-2,1)[0].el.remove()}
  go('saved',{d},'swap');drop()},
};
const drop=()=>{const x=stack[stack.length-1].el.querySelector('[data-drop]');if(x)anim(x,[{transform:'translateY(-40px)',opacity:0},{transform:'none',opacity:1}],{duration:still.matches?1:300,delay:still.matches?0:140})};

const bar=document.createElement('nav'), toastEl=document.createElement('div');bar.className='bar';toastEl.className='toast';toastEl.setAttribute('role','status');
const drawBar=()=>{bar.setAttribute('aria-label',t('Main','القائمة'));bar.innerHTML=[['home','home',t('Home','الرئيسية')],['meals','myMeals',t('My Meals','وجباتي')],['subscription','subscription',t('Subscription','الاشتراك')],['profile','profile',t('Profile','حسابي')]].map(([v,i,l])=>`<button data-a="tab" data-v="${v}">${ic('ic_bn_fill_'+i,'')}${ic('ic_bn_'+i,'')}<span>${l}</span></button>`).join('')};
app.append(bar,toastEl);
app.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!busy&&b&&!b.closest('[inert]')&&!b.disabled)A[b.dataset.a](b.dataset.v,b)});
document.addEventListener('touchstart',()=>{},{passive:true});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!busy)back()});

/* start */
H.lang=L;H.dir=ar()?'rtl':'ltr';drawBar();
const sc=q.get('screen')||'home';
if(sc==='choose'&&!sub())WJ.load('sub');
if(TABS.includes(sc))reset(sc);
else{reset(sc==='choose'?'meals':'home');const n=sc==='choose'?'kitchens':sc==='signup'?'signup':'restaurants';stack.push(make(n,n==='kitchens'?{d:nextOpen()}:{s:1}));mark()}
tell();
const refit=()=>stack.forEach(e=>fit(e.el));
Promise.allSettled([...document.fonts].map(f=>f.load())).then(()=>document.fonts.ready).then(()=>requestAnimationFrame(refit));
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(refit,80)});
})();
