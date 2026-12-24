(()=>{
const q=new URLSearchParams(location.search),K='../kit/',$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
let lang=WJ.lang;
const t=(e,a)=>lang==='ar'?a:e,L=s=>`<bdi>${s}</bdi>`,S=()=>WJ.state,isSub=()=>S().view==='sub';
const calm=matchMedia('(prefers-reduced-motion: reduce)'),EASE='cubic-bezier(.22,1,.36,1)';
const stage=$('#stage'),nav=$('#nav'),sheet=$('#sheet');
const say=s=>{$('#live').textContent='';setTimeout(()=>$('#live').textContent=s,30)};

/* ---------- small parts ---------- */
const arrow=(s=20,w=2)=>`<svg class="arrow" aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 20 20" fill="none"><path d="M7.4248 16.6004L12.8581 11.1671C13.4998 10.5254 13.4998 9.47539 12.8581 8.83372L7.4248 3.40039" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const ico=(d,s=20,w=2)=>`<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const plus=s=>ico('M10 4v12M4 10h12',s),minus=s=>ico('M4 10h12',s),tick=(s,w)=>ico('M3.5 10.5l4.2 4.2L16.5 5.8',s,w),cross=(s,w)=>ico('M5 5l10 10M15 5L5 15',s,w),lock=s=>ico('M4.5 9h11v7.5h-11zM7 9V6.5a3 3 0 0 1 6 0V9',s);
const wave=(n,d)=>{let p='';for(let i=0;i<=240;i++){const a=i/120*Math.PI,r=1-d+d*Math.cos(n*a);p+=(i?'L':'M')+(50+50*r*Math.cos(a)).toFixed(1)+' '+(50+50*r*Math.sin(a)).toFixed(1)}return p+'Z'};
const W14=wave(14,.055),W16=wave(16,.045);
const sticker=(txt,cls='',p=W16,fill='#FD75FD')=>`<div class="sticker ${cls}"><svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none"><path fill="${fill}" d="${p}"/></svg><span>${txt}</span></div>`;
/* close crops, so mixed photo backgrounds mostly fall away: [zoom, x%, y%] */
const Z={r1_0:[1.45,80,62],r1_1:[1.45,80,62],r1_2:[1.45,80,62],p1_1:[1.6,65,55],r2_1:[1.15,50,50],r2_2:[1.1,50,52],r3_0:[1.7,50,56],r3_1:[1.15,60,52],r3_2:[1.35,58,45],p3_1:[1.15,52,50],r4_0:[1.5,53,45],r4_1:[1.35,48,45],p4_1:[1.15,48,50],r5_1:[1.9,50,50],r6_0:[1.9,48,56],r6_1:[1.3,48,48],r6_2:[1.25,42,50],p6_0:[1.1,48,50],r7_2:[1.2,45,52],p7_0:[1.2,50,55],p7_1:[1.2,50,55],r9_0:[1.15,50,60],r9_1:[1.5,50,50],r9_2:[1.25,50,48],p9_1:[1.2,50,48],r10_0:[1.4,50,50],r10_1:[1.3,60,50],r10_2:[1.2,50,48],p10_0:[1.3,48,52],p10_1:[1.3,50,50],r11_0:[1.35,50,50],r11_1:[1.25,50,54],r11_2:[1.2,50,50],p11_1:[1.25,50,48]};
const zoom=id=>{const z=Z[id];return z?`style="transform:scale(${z[0]});transform-origin:${z[1]}% ${z[2]}%"`:''};
const shot=(id,tag='span')=>`<${tag} class="shot"><img src="${K+WJ.meal(id).img}" alt="" draggable="false" ${zoom(id)}></${tag}>`;
const dish=m=>L(lang==='ar'?m.ar:m.en),raw=m=>lang==='ar'?m.ar:m.en;
const kcal=n=>`${Math.round(n)} ${t('kcal','سعرة')}`;
const INSET=[0,1,5,6,11],logo=(k,tag='span')=>`<${tag} class="lg ${INSET.includes(k)?'in':''}" ${k===5?'style="background:#F7F7F7"':''}><img src="${K+WJ.kitchen(k).logo}" alt="" draggable="false"></${tag}>`;
const day=(d,o)=>WJ.fmt(d,lang,o).replace(/[,،]/g,''),long=d=>day(d,{weekday:'long',day:'numeric',month:'long'}),wd=d=>day(d,{weekday:'long'}),short=d=>day(d,{day:'numeric',month:'short'});
const slab=(txt,attr,sub='')=>`<button class="slab" ${attr}><span>${txt}${sub?`<small>${sub}</small>`:''}</span>${arrow(26,2.6)}</button>`;
const back=()=>`<button class="back" data-act="back">${arrow()}${t('Back','رجوع')}</button>`;
const top=(h,p='',extra='')=>`<header class="top hd"><div class="toprow">${back()}${extra}</div><h2 tabindex="-1">${h}</h2>${p?`<p>${p}</p>`:''}</header>`;
const tabTop=(h,p='')=>`<header class="top hd"><h2 tabindex="-1" style="padding-top:12px">${h}</h2>${p?`<p>${p}</p>`:''}</header>`;
const scr=(body,foot='')=>`<div class="scroll">${body}</div>${foot?`<div class="foot">${foot}</div>`:''}`;
const nMeals=n=>t(n===1?'1 meal':`${n} meals`,n===1?'وجبة وحدة':n===2?'وجبتين':`${n} وجبات`),nSnacks=n=>t(n===0?'no snacks':n===1?'1 snack':`${n} snacks`,n===0?'بدون سناك':n===1?'سناك واحد':'2 سناك');
const nDays=n=>t(n===1?'1 day':`${n} days`,n===1?'يوم واحد':n===2?'يومين':n<11?`${n} أيام`:`${n} يوم`);
const nDish=n=>t(n===1?'1 dish':`${n} dishes`,n===1?'طبق واحد':n===2?'طبقين':n<11?`${n} أطباق`:`${n} طبق`);
const nMonths=n=>t(n===1?'1 month':`${n} months`,['','شهر','شهرين','3 شهور'][n]);
const perDay=()=>t(`${nMeals(S().mealsPerDay)} and ${nSnacks(S().snacksPerDay)} a day`,`${nMeals(S().mealsPerDay)} و${nSnacks(S().snacksPerDay)} في اليوم`);
const dowName=n=>wd(WJ.add('2026-12-13',n));

/* ---------- unfinished picking, kept per day and per restaurant so nothing is lost ---------- */
const drafts={};
const saved=d=>S().picks[d];
const draft=d=>drafts[d]||(drafts[d]=saved(d)?{k:saved(d).kitchen,by:{[saved(d).kitchen]:[...saved(d).meals]},edit:true}:{k:null,by:{}});
const ids=d=>{const x=drafts[d];return x&&x.k!=null&&x.by[x.k]||[]};
const changed=d=>{const x=drafts[d],s=saved(d);return!!(x&&x.edit&&s&&(x.k!==s.kitchen||ids(d).join()!==s.meals.join()))};
const partial=d=>WJ.status(d)==='open'?ids(d):[];

/* ---------- screens ---------- */
const ad=(small='')=>`<button class="ad ${small}" data-go="restaurant" data-k="1" aria-label="${t('Ad: Abieta, see the menu','إعلان: Abieta، شوف المنيو')}">
 <span class="shot"><img src="${K}food/r1_1.webp" alt="" draggable="false"></span><span class="txt"><img class="logo" src="${K}logos/logo_1.webp" alt=""><span class="nm">${L('Abieta')}</span><span class="sm">${dish(WJ.meal('r1_1'))}</span><span class="go">${t('See the menu','شوف المنيو')}${arrow(16)}</span></span>${sticker(t('Ad','إعلان'),'',W14)}</button>`;
const macros=n=>t(`${n} g protein<br>${n} g carbs<br>50 g fat`,`${n} غ بروتين<br>${n} غ كارب<br>50 غ دهون`);
const step=(n,h,p)=>`<li><div class="num" aria-hidden="true">${n}</div><div><h3>${h}</h3><p>${p}</p></div></li>`;
const choosePlan=()=>slab(t('Choose Your Plan','اختر خطتك'),'data-go="signup"');

const guestHome=()=>scr(`<header class="top gh"><div class="toprow"><img class="brand" src="${K}brand/splash_logo.png" alt="Wjbti"><button class="txtbtn" data-act="lang" data-v="${t('ar','en')}">${t('عربي','English')}</button></div>
 <h1 tabindex="-1">${t('12 kitchens,<br>one plan','<b>12 مطبخ</b><i>باشتراك واحد</i>')}</h1><p class="lead">${t('Meals from a different kitchen each day','كل يوم أكلك من مطبخ مختلف في الكويت')}</p></header>
 ${choosePlan()}${ad()}
 <section aria-label="${t('Plans','الخطط')}">${WJ.plans.map(p=>`<button class="plan t${p.id}" data-go="signup" data-plan="${p.id}"><span><h3>${t(p.en,p.ar)}</h3><span class="sm">${macros(p.id)}</span></span><span class="num">${p.id}</span></button>`).join('')}</section>
 <section class="kitchens dark"><h2>${t('A different kitchen each day','كل يوم مطبخ مختلف')}</h2>
 <button class="quilt" data-go="restaurants" aria-label="${t('See all 12 restaurants','شوف كل المطاعم')}">${[0,2,1,8,7,6,4,11,5,10,9,3].map(i=>logo(i)).join('')}</button>
 <button class="plain" data-go="restaurants">${t('See all 12 restaurants','شوف المطاعم كلها')}${arrow()}</button></section>
 <section class="how"><h2>${t('How it works','شلون تبدأ')}</h2><ol>${step(1,t('Choose a plan','اختر خطتك'),t('100, 150 or 200, by protein and carbs','100 أو 150 أو 200، حسب البروتين والكارب'))}${step(2,t('Pick your meals','اختر وجباتك'),t('Each day from a different kitchen. Changes need 3 working days’ notice.','كل يوم من مطبخ مختلف. وأي تغيير بلّغنا عنه قبلها بـ 3 أيام عمل.'))}${step(3,t('We deliver','نوصلها لك'),t('To your address in Kuwait','على عنوانك في الكويت'))}</ol></section>${choosePlan()}`);

const by=d=>d===WJ.today?t('today','اليوم'):day(d);
const nextOpen=()=>WJ.openDays()[0];
const left=()=>{const n=WJ.openDays().length;return t(`${nDays(n)} still to choose`,`باقي ${nDays(n)} تختار وجباتها`)};
const chooseSlab=d=>{const n=partial(d).length;return slab(n?t(`Finish ${day(d)}`,`كمّل ${day(d)}`):t(`Choose ${day(d)}`,`اختر ${day(d)}`),`data-act="day" data-d="${d}"`,n?t(`${n} of ${WJ.need()} dishes picked`,`اخترت ${n} من ${WJ.need()}`):`${t(`${nDays(WJ.openDays().length)} open. ${WJ.chooseBy(d)===WJ.today?'Choose this one ':'This one by '}`,`باقي ${nDays(WJ.openDays().length)}، وهذا لين `)}${by(WJ.chooseBy(d))}`)};
const stName={set:['chosen','مختار'],locked:['chosen, too late to change','مختار، فات وقت التغيير'],open:['still to choose','باقي تختاره'],off:['no delivery','بدون توصيل'],today:['today','اليوم'],auto:['too late to choose, we pick','فات الوقت، نختار لك']};
const mark={set:tick(16,2.6),locked:lock(16),open:plus(16),off:'',today:'',auto:lock(16)};
const strip=()=>`<section class="strip dark" aria-label="${t('Coming days','الأيام الجاية')}">${WJ.days(8).filter(d=>d>WJ.today).slice(0,7).map(d=>{const s=WJ.status(d);return`<button class="s-${s}" data-act="day" data-d="${d}" aria-label="${day(d)}, ${t(...stName[s])}">${day(d,{weekday:'short'}).replace('ال','')}<b>${D(d)}</b>${mark[s]||`<span>${t('Off','إجازة')}</span>`}</button>`}).join('')}</section>`;
const D=d=>+d.slice(8);
const progress=()=>{const p=WJ.progress();return`<div class="days" aria-hidden="true">${Array.from({length:p.total},(_,i)=>`<i${i<p.done?' class="on"':''}></i>`).join('')}</div><div class="ends sm"><span>${short(S().start)}</span><span>${p.done?t(`Delivery day ${p.done} of ${p.total}`,`يوم التوصيل ${p.done} من ${p.total}`):t(`${p.total} delivery days`,`${p.total} يوم توصيل`)}</span><span>${short(S().end)}</span></div>`};
const subHome=()=>{const p=saved(WJ.today),pl=WJ.plan(S().plan),n=nextOpen(),wm=`<div class="toprow"><div class="word" role="img" aria-label="Wjbti"></div></div>`;
 const head=p?`<header class="top">${wm}<div class="tdy"><div><p class="sm">${t('Today, ','اليوم، ')}${long(WJ.today)}</p><h1 tabindex="-1">${L(WJ.kitchen(p.kitchen).name)}</h1></div>${logo(p.kitchen)}</div></header>
  <section class="meals4" aria-label="${t('Today’s meals','وجبات اليوم')}">${p.meals.map((id,i)=>{const m=WJ.meal(id);return`<button class="meal" data-go="dish" data-id="${id}">${shot(id)}<span class="cap"><b>${dish(m)}</b><span class="sm">${i<S().mealsPerDay?t(`Meal ${i+1}`,`وجبة ${i+1}`):t('Snack','سناك')}${t(', ','، ')}${kcal(m.kcal)}</span></span></button>`}).join('')}</section>`
 :`<header class="top hd">${wm}<p style="padding-top:12px">${t('Your first delivery','أول توصيل لك')}</p><h1 tabindex="-1" style="font-size:calc(var(--w)*.13);padding:0 var(--pad)">${day(S().start,{weekday:'long',day:'numeric',month:'long'})}</h1><p style="padding-top:12px">${n?t('Fill each day with dishes from one kitchen.','املأ كل يوم بأطباق من مطبخ واحد.'):''}</p></header>${n?`<button class="empty4" style="width:100%" data-act="day" data-d="${n}" aria-label="${t('Choose','اختر')} ${day(n)}">${Array.from({length:WJ.need()},(_,i)=>partial(n)[i]?shot(partial(n)[i]):'<i class="slotx" style="background:var(--mauve);border:0"></i>').join('')}</button>`:''}`;
 return scr(`${head}${n?chooseSlab(n):`<button class="plain s-set" data-tab="meals"><span>${t('Every day is chosen','كل أيامك مختارة')}</span>${tick(22,2.6)}</button>`}${strip()}${ad('small')}
 <button class="status dark" style="width:100%" data-tab="subscription"><span class="srow"><span><h2>${t(pl.en,pl.ar)}</h2><span>${perDay()}</span></span>${sticker(pl.id)}</span>${progress()}</button>`)};

/* sign-up */
const steps=n=>`<div class="steps" role="img" aria-label="${t(`Step ${n} of 3`,`الخطوة ${n} من 3`)}">${[1,2,3].map(i=>`<i class="${i<=n?'on':''}"></i>`).join('')}</div>`;
const stepNo=n=>`<span class="sm">${t(`Step ${n} of 3`,`الخطوة ${n} من 3`)}</span>`;
const planScreen=()=>{const s=S().plan;return`<header class="top hd" style="padding-bottom:16px"><div class="toprow">${back()}${stepNo(1)}</div><h2 tabindex="-1">${t('Pick your plan','أي خطة تناسبك؟')}</h2></header>${steps(1)}
 <div class="bands">${WJ.plans.map(p=>`<button class="band now t${p.id}" data-act="plan" data-v="${p.id}" aria-pressed="${s===p.id}" aria-label="${t(p.en,p.ar)} ${p.id}"><span class="r"><b>${t(p.en,p.ar)}</b><u>${p.id}</u></span><span class="num" aria-hidden="true">${p.id}</span><span class="mac">${macros(p.id)}</span></button>`).join('')}</div>
 <div class="foot" id="planfoot"></div>`};
const placeBands=(el,still)=>{const box=$('.bands',el);if(!box)return;const sel=S().plan;
 $('#planfoot',el).innerHTML=sel?slab(t(`Take ${sel}`,`آخذ ${sel}`),'data-go="days"'):`<button class="slab wait" aria-disabled="true"><span>${t('Tap a plan','اضغط على خطة')}</span></button>`;
 $('#planfoot',el).style.background=sel?'':'var(--mauve)';
 const H=box.clientHeight,y3=Math.min(H*.47,H-84-el.clientWidth*.38),k=WJ.plans.findIndex(p=>p.id===sel),s=64;
 $$('.band',box).forEach((b,i)=>{b.classList.toggle('now',!!still);const y=k<0?[0,.45,1][i]*y3:i<=k?i*s:H-(3-i)*s;b.style.transform=`translateY(${Math.round(y)}px)`;b.classList.toggle('sel',i===k);b.classList.toggle('slim',k>=0&&i!==k);b.setAttribute('aria-pressed',i===k)})};
const blocks=(key,vals,name,cls='')=>`<div class="blocks ${cls}" role="group">${vals.map(v=>`<button data-act="set" data-key="${key}" data-v="${v}" aria-pressed="${String(S()[key])===String(v)}">${name(v)}</button>`).join('')}</div>`;
const startDates=()=>{const o=[];for(let d=WJ.firstEditable;o.length<14;d=WJ.add(d,1))if(WJ.dow(d)!==5&&WJ.dow(d)!==S().extraOff)o.push(d);return o};
const daysScreen=()=>{const s=S();return`<div class="scroll"><header class="top hd" style="padding-bottom:12px"><div class="toprow">${back()}${stepNo(2)}</div><h2 tabindex="-1">${t('Your days','أيامك')}</h2></header>${steps(2)}
 <section class="opt"><h3>${t('Meals a day','كم وجبة في اليوم')}</h3>${blocks('mealsPerDay',[1,2,3],v=>v)}</section>
 <section class="opt"><h3>${t('Snacks a day','كم سناك في اليوم')}</h3>${blocks('snacksPerDay',[0,1,2],v=>v)}</section>
 <section class="opt"><h3>${t('Delivery days a week','أيام التوصيل في الأسبوع')}<span>${t('Friday is always off','الجمعة دايماً إجازة')}</span></h3>${blocks('daysPerWeek',[5,6],v=>v)}
 ${s.daysPerWeek===5?`<h3>${t('Second day off','يوم الإجازة الثاني')}</h3>${blocks('extraOff',[6,0,1,2,3,4],v=>day(WJ.add('2026-12-13',v),{weekday:'short'}).replace('ال',''),'txt')}`:''}</section>
 <section class="opt"><h3>${t('For how long','المدة')}</h3>${blocks('months',[1,2,3],nMonths,'txt')}</section>
 <section class="opt" style="padding-bottom:24px"><h3>${t('First day','أول يوم')}</h3>${blocks('start',startDates(),d=>`${D(d)}<small>${day(d,{weekday:'short'}).replace('ال','')}</small>`,'dates').replace(/data-v="([\d-]{10})"/g,(m,d)=>`${m} aria-label="${long(d)}"`)}</section></div>
 <div class="foot">${slab(t('Check it','راجع اختيارك'),'data-go="check"')}</div>`};
const line=(label,val,go)=>`<button class="line" data-act="fix" data-v="${go}"><span><span class="sm">${label}</span><b>${val}</b></span><span class="chg">${t('Change','غيّر')}</span></button>`;
const offTxt=()=>S().extraOff!=null?t(`Off on ${dowName(S().extraOff)} and Friday`,`الإجازة ${dowName(S().extraOff)} والجمعة`):t('Off on Friday','الإجازة الجمعة');
const checkScreen=()=>{const s=S(),p=WJ.plan(s.plan);return scr(`<div class="tone t${p.id}"><header class="top"><div class="toprow">${back()}${stepNo(3)}</div></header>${steps(3)}<button class="sumtop" data-act="fix" data-v="signup"><span><h2 tabindex="-1">${t(p.en,p.ar)}</h2><span class="chg" style="color:inherit">${t('Change plan','غيّر الخطة')}</span></span><span class="num">${p.id}</span></button></div>
 ${line(t('Every delivery day','كل يوم توصيل'),t(`${nMeals(s.mealsPerDay)}, ${nSnacks(s.snacksPerDay)}`,`${nMeals(s.mealsPerDay)}، ${nSnacks(s.snacksPerDay)}`),'days')}
 ${line(offTxt(),t(`${s.daysPerWeek} days a week`,`${nDays(s.daysPerWeek)} في الأسبوع`),'days')}
 ${line(t('First day','أول يوم'),long(s.start),'days')}
 ${line(t(`Last day ${short(WJ.planEnd())}`,`آخر يوم ${short(WJ.planEnd())}`),nMonths(s.months),'days')}
 <p class="note">${t('Price shows here in the real app','السعر يظهر هنا في التطبيق')}</p>`,slab(t('Start my plan','ابدأ اشتراكي'),'data-act="subscribe"'))};
const welcome=()=>`<div class="moment top dark">${sticker(S().plan)}<h1 tabindex="-1">${t('Your plan is ready','خطتك جاهزة')}</h1><p>${t(`First delivery ${long(S().start)}. Next, fill your days with dishes.`,`أول توصيل ${long(S().start)}. الحين املأ أيامك بالأطباق.`)}</p></div><div class="foot">${slab(t('Go to my home','ادخل على الرئيسية'),'data-act="enter"')}</div>`;

/* restaurants */
const restaurants=()=>scr(top(t('12 restaurants','12 مطعم'))+WJ.kitchens.map(k=>`<button class="rest" data-go="restaurant" data-k="${k.id}">${logo(k.id)}<span><b>${L(k.name)}</b><span class="sm">${k.count} ${t('meals','وجبة')}</span></span>${arrow()}</button>`).join(''));
const caption=m=>`<b>${dish(m)}</b><span class="sm">${kcal(m.kcal)}${t(', ','، ')}${m.protein} ${t('g protein','غ بروتين')}</span>`;
const restaurant=p=>{const k=WJ.kitchen(+p.k);return scr(`<header class="top"><div class="toprow">${back()}</div><div class="rtop"><div><h2 tabindex="-1" ${k.name.length>16?'style="font-size:32px"':''}>${L(k.name)}</h2><p>${k.count} ${t('meals on the menu','وجبة في المنيو')}</p></div>${logo(k.id,'div')}</div></header>
 ${k.meals.length?`<div class="meals4">${k.meals.map(m=>`<button class="dish" data-go="dish" data-id="${m.id}">${shot(m.id)}<span class="cap">${caption(m)}</span></button>`).join('')}</div><p class="note">${t(`${nDish(k.meals.length)} shown here. The rest are in the full app.`,`هنا ${nDish(k.meals.length)}، والباقي في التطبيق الكامل.`)}</p>`:`<p class="note">${t('Their dishes are in the full app.','أطباقهم موجودة في التطبيق الكامل.')}</p><div style="padding:0 40px"><img src="${K+k.logo}" alt="" style="width:100%"></div>`}`,isSub()?'':choosePlan())};
const dishScreen=p=>{const m=WJ.meal(p.id),k=WJ.kitchens.find(k=>k.meals.includes(m)),v=x=>x||x===0?`${x} ${t('g','غ')}`:t('Not given','غير مذكور');
 return`<div class="scroll big">${`<header class="top"><div class="toprow">${back()}</div></header>`}<div class="shot"><img src="${K+m.img}" alt="${raw(m)}"></div>
 <div class="top" style="padding-top:20px"><h2 tabindex="-1" style="padding:0 var(--pad) 20px;font-size:calc(var(--w)*${t(.08,.09)})">${dish(m)}</h2><div class="kc"><span class="num">${m.kcal}</span><span>${t('kcal','سعرة')}</span></div></div>
 <div class="three"><div><b>${v(m.protein)}</b><span class="sm">${t('Protein','بروتين')}</span></div><div><b>${v(m.carbs)}</b><span class="sm">${t('Carbs','كارب')}</span></div><div><b ${m.fat==null||m.fat===''?'style="font-size:16px"':''}>${v(m.fat===''?null:m.fat)}</b><span class="sm">${t('Fat','دهون')}</span></div></div>
 <button class="rest" ${p.d?'data-act="back"':`data-go="restaurant" data-k="${k.id}"`}>${logo(k.id)}<span><b>${L(k.name)}</b><span class="sm">${k.count} ${t('meals','وجبة')}</span></span>${arrow()}</button></div>${p.d?`<div class="foot">${ids(p.d).length<WJ.need()?`<button class="slab" data-act="addback" data-d="${p.d}" data-id="${m.id}"><span>${t(`Add to ${day(p.d)}`,`ضيفه ليوم ${day(p.d)}`)}</span>${plus(26)}</button>`:slab(t('Your day is full','يومك مكتمل'),'data-act="back"')}</div>`:''}`};

/* my meals */
const dayCard=d=>{const s=WJ.status(d),p=saved(d),x=partial(d),n=WJ.need();
 const h=(sub,tag)=>`<span class="dh"><span><b>${long(d)}</b>${sub?`<span class="sm">${sub}</span>`:''}</span><span class="tag">${tag}</span></span>`,pics=a=>`<span class="fill">${a.map(i=>shot(i)).join('')}</span>`;
 if(s==='off')return`<div class="day off">${h('',t('No delivery','بدون توصيل'))}</div>`;
 const btn=(c,b)=>`<button class="day ${c}" data-act="day" data-d="${d}">${b}</button>`;
 if(s==='open'){const nx=d===nextOpen();return btn('open'+(nx?' next':''),h(x.length?t(`${x.length} of ${n} picked`,`اخترت ${x.length} من ${n}`):`${t('Choose by','اختر قبل نهاية')} ${by(WJ.chooseBy(d))}`,`${x.length?t('Finish','كمّل'):t('Choose','اختر')}${plus(18)}`)+(x.length||nx?`<span class="fill">${Array.from({length:n},(_,i)=>x[i]?shot(x[i]):'<i class="slotx"></i>').join('')}</span>`:''))}
 if(!p)return btn('auto',h(t('We pick for you','نختار لك'),`${lock(16)}${t('Too late','فات الوقت')}`));
 const kn=L(WJ.kitchen(p.kitchen).name);
 if(s==='set')return btn('set',h(kn+t(`, change until ${by(WJ.chooseBy(d))}`,`، تقدر تغيّر لين ${by(WJ.chooseBy(d))}`),`${tick(18,2.6)}${t('Chosen','مختار')}`)+pics(p.meals));
 return btn(s,h(kn,s==='today'?t('Today','اليوم'):`${lock(16)}${t('Locked','مقفل')}`)+pics(p.meals))};
const noPlan=(h,p)=>scr(tabTop(h,p)+choosePlan()+ad());
const mealsScreen=()=>!isSub()?noPlan(t('My Meals','وجباتي'),t('Your days show here once you have a plan','أيامك تظهر هنا بعد ما تختار خطتك')):scr(tabTop(t('My Meals','وجباتي'),nextOpen()?left():t('Every day is chosen','كل أيامك مختارة'))+WJ.days().map(dayCard).join(''));

/* choosing */
const closeX=d=>`<button class="x" data-act="leave" data-d="${d}" aria-label="${t('Close','إغلاق')}">${cross(24)}</button>`;
const chooseScreen=p=>{const x=draft(p.d),used={};for(const d of WJ.days())if(d!==p.d&&saved(d)&&d>=WJ.today){const k=saved(d).kitchen;if(!used[k]||Math.abs(D(d)-D(p.d))<Math.abs(D(used[k])-D(p.d)))used[k]=d}
 return scr(top(`<span style="font-size:calc(var(--w)*${t(.083,.1)})">${t(`Who cooks ${wd(p.d)}?`,`منو يطبخ لك ${wd(p.d)}؟`)}</span>`,short(p.d)+t(', one kitchen a day','، مطبخ واحد لليوم'),closeX(p.d))+`<div class="kq">${[...WJ.kitchens.slice(1),WJ.kitchens[0]].map(k=>{const c=(x.by[k.id]||[]).length,cur=x.k===k.id&&c;return`<button class="${cur?'cur':''}" ${k.meals.length?`data-act="kitchen" data-d="${p.d}"`:'data-go="restaurant"'} data-k="${k.id}">${logo(k.id)}<span class="nm">${L(k.name)}<span class="sm">${!k.meals.length?t('In the full app','في التطبيق الكامل'):c?t(`${c} picked`,`اخترت ${c}`):used[k.id]?t('Also ','عندك ')+day(used[k.id],{weekday:'short',day:'numeric'}):nDish(k.meals.length)}</span></span></button>`}).join('')}</div>`)};
const dishesScreen=p=>{const k=WJ.kitchen(draft(p.d).k);return`<div class="scroll"><header class="top"><div class="toprow"><button class="back" data-act="back">${arrow()}${t('Kitchens','المطابخ')}</button>${closeX(p.d)}</div><div class="rtop"><div><p>${long(p.d)}</p><h2 tabindex="-1" ${k.name.length>16?'style="font-size:30px"':'style="font-size:calc(var(--w)*.09)"'}>${L(k.name)}</h2></div><div style="width:80px">${logo(k.id,'div').replace('class="lg','style="width:80px;height:80px" class="lg')}</div></div></header>
 <div class="meals4">${k.meals.map(m=>`<div class="dish" data-dish="${m.id}"><button data-act="add" data-id="${m.id}" aria-label="${t('Add','ضيف')} ${raw(m)}" tabindex="-1">${shot(m.id)}</button><button class="cap" data-go="dish" data-id="${m.id}" data-d="${p.d}">${caption(m)}</button>
 <div class="ctl"><button class="add" data-act="add" data-id="${m.id}" aria-label="${t('Add','ضيف')} ${raw(m)}">${t('Add','ضيف')}${plus(20)}</button><button class="step" data-act="less" data-id="${m.id}" aria-label="${t('Remove one','شيل واحد')} ${raw(m)}">${minus(20)}</button><span class="step n"></span><button class="step" data-act="add" data-id="${m.id}" aria-label="${t('Add another','ضيف واحد بعد')} ${raw(m)}">${plus(20)}</button></div></div>`).join('')}</div></div>
 <div class="tray foot dark"><div class="slots"></div>${sticker('','count')}<div class="act"></div></div>`};
const thumb=(id,i)=>`<button data-act="unslot" data-i="${i}" aria-label="${t('Remove','شيل')} ${raw(WJ.meal(id))}"><img src="${K+WJ.meal(id).img}" alt="" ${zoom(id)}><span class="rm">${cross(14,2.6)}</span></button>`;
const tray=(el,d)=>{const a=ids(d),n=WJ.need(),T=WJ.totals(a),full=a.length===n;
 $('.slots',el).innerHTML=Array.from({length:n},(_,i)=>a[i]?thumb(a[i],i):'<i></i>').join('');
 $('.count span',el).innerHTML=full?tick(34,3):`<bdi dir="ltr">${a.length}/${n}</bdi>`;
 const sum=`<small>${a.length?`${kcal(T.kcal)}${t(', ','، ')}${Math.round(T.protein)} ${t('g protein','غ بروتين')}`:t('The same dish twice is fine','عادي تختار نفس الطبق مرتين')}</small>`;
 $('.act',el).innerHTML=full?`<button class="slab" data-act="save"><span>${t(`Save ${day(d)}`,`احفظ ${day(d)}`)}${sum}</span></button>`:`<button class="slab wait" aria-disabled="true"><span>${a.length?t(`Pick ${n-a.length} more`,`باقي ${nDish(n-a.length)}`):t(`Pick ${nDish(n)}`,`اختر ${nDish(n)}`)}${sum}</span></button>`;
 el.style.setProperty('--x',0);$('.tray',el).style.background=full?'var(--lime)':'var(--mauve)';
 $$('.dish',el).forEach(c=>{const m=a.filter(i=>i===c.dataset.dish).length;c.classList.toggle('has',m>0);$('.n',c).textContent=m||''})};
const pop=el=>{if(el&&!calm.matches)el.animate([{transform:'rotate(8deg) scale(1.28)'},{transform:'rotate(8deg) scale(1)'}],{duration:220,easing:EASE})};
const fly=(from,to)=>{if(calm.matches||!from||!to)return;const a=from.getBoundingClientRect(),b=to.getBoundingClientRect(),i=$('img',to),c=document.createElement('img');c.className='fly';c.src=i.src;c.style.width=b.width+'px';c.style.height=b.height+'px';document.body.append(c);i.style.opacity=0;
 c.animate([{transform:`translate(${a.left}px,${a.top}px) scale(${a.width/b.width},${a.height/b.height})`},{transform:`translate(${b.left}px,${b.top}px) scale(1)`}],{duration:260,easing:EASE}).finished.finally(()=>{c.remove();i.style.opacity=''})};
const savedScreen=p=>{const x=saved(p.d),T=WJ.totals(x.meals),o=WJ.openDays(),n=o.find(d=>d>p.d)||o[0];
 return`<div class="mosaic">${x.meals.map(i=>shot(i)).join('')}</div><div class="done dark">${sticker(tick(56,3))}<h1 tabindex="-1">${t(`${wd(p.d)} is done`,`${wd(p.d)} اكتمل`)}</h1><p>${short(p.d)}${t(', ','، ')}${L(WJ.kitchen(x.kitchen).name)}${t(', ','، ')}${kcal(T.kcal)}</p></div>
 <div class="foot">${n?slab(t(`Next: ${day(n)}`,`التالي: ${day(n)}`),`data-act="nextday" data-d="${n}"`,left())+`<button class="plain" style="background:var(--white)" data-act="tomeals">${t('Back to My Meals','ارجع لوجباتي')}</button>`:slab(t('See My Meals','شوف وجباتي'),'data-act="tomeals"',t('Every day is chosen','كل أيامك مختارة'))}</div>`};

/* subscription, profile */
const row=(l,v)=>`<div class="line"><span><span class="sm">${l}</span><b>${v}</b></span></div>`;
const subscription=()=>{if(!isSub())return noPlan(t('Subscription','الاشتراك'),t('Your plan shows here once you choose one','خطتك تظهر هنا بعد ما تختارها'));const s=S(),p=WJ.plan(s.plan);
 return scr(`${tabTop(t('Subscription','الاشتراك'))}<div class="sumtop t${p.id}" style="padding-top:20px"><span><h2>${t(p.en,p.ar)}</h2><span class="sm">${macros(p.id)}</span></span><span class="num">${p.id}</span></div><section class="status">${progress()}</section>
 ${row(t('Dates','المدة'),t(`${short(s.start)} to ${short(s.end)}`,`من ${short(s.start)} إلى ${short(s.end)}`))}${row(t('Every delivery day','كل يوم توصيل'),t(`${nMeals(s.mealsPerDay)}, ${nSnacks(s.snacksPerDay)}`,`${nMeals(s.mealsPerDay)}، ${nSnacks(s.snacksPerDay)}`))}${row(t('Days off','أيام الإجازة'),s.extraOff!=null?t(`${dowName(s.extraOff)} and Friday`,`${dowName(s.extraOff)} والجمعة`):t('Friday','الجمعة'))}
 ${row(t('Delivery area','منطقة التوصيل'),s.area?t(s.area.en,s.area.ar):t('Your area shows here in the real app','منطقتك تظهر هنا في التطبيق'))}<p class="note">${t('Changes to a day need 3 working days’ notice.','أي تغيير في يوم لازم يكون قبله بـ 3 أيام عمل.')}</p>`)};
const profile=()=>scr(`${tabTop(isSub()&&S().name?t(S().name,S().nameAr):t('Profile','حسابي'))}<h3 style="padding:20px var(--pad) 12px">${t('Language','اللغة')}</h3><div class="two"><button data-act="lang" data-v="en" aria-pressed="${lang==='en'}">English</button><button data-act="lang" data-v="ar" aria-pressed="${lang==='ar'}">عربي</button></div>
 <h3 style="padding:32px var(--pad) 8px">${t('Try the prototype','جرّب النموذج')}</h3><button class="line" data-act="as" data-v="guest"><b>${t('Start again as guest','ابدأ من جديد كزائر')}</b>${arrow()}</button><button class="line" data-act="as" data-v="sub"><b>${t('Open as Sara','افتح حساب سارة')}</b>${arrow()}</button>`);

const SCREENS={home:[()=>isSub()?subHome():guestHome(),1],meals:[mealsScreen,1],subscription:[subscription,1],profile:[profile,1],signup:[planScreen],days:[daysScreen],check:[checkScreen],welcome:[welcome],restaurants:[restaurants],restaurant:[restaurant],dish:[dishScreen],choose:[chooseScreen],dishes:[dishesScreen],saved:[savedScreen]};
const TABS=['home','meals','subscription','profile'];

/* ---------- navigation: own stack, every screen keeps its own scroll ---------- */
let stack=[],busy=false;
const topOf=()=>stack[stack.length-1];
const paint=e=>{const old=$('.scroll',e.el),y=old?old.scrollTop:0,dx=$('.dates',e.el)?.scrollLeft||0,[fn,bar]=SCREENS[e.name];
 e.el.className=`screen ${bar?'bar':''} ${e.name==='days'?'tone t'+S().plan:''}`;e.el.innerHTML=fn(e.p);const n=$('.scroll',e.el);if(n)n.scrollTop=y;if(dx)$('.dates',e.el).scrollLeft=dx;
 if(e.name==='signup')placeBands(e.el,true);if(e.name==='dishes')tray(e.el,e.p.d)};
const make=(name,p={})=>{const e={name,p,el:document.createElement('section')};stage.append(e.el);paint(e);return e};
const drawNav=()=>{const cur=stack[0]&&topOf().name;nav.setAttribute('aria-label',t('Main','الرئيسي'));nav.classList.toggle('hide',!SCREENS[cur]?.[1]);
 nav.innerHTML=[['home','home',t('Home','الرئيسية')],['meals','myMeals',t('My Meals','وجباتي')],['subscription','subscription',t('Subscription','الاشتراك')],['profile','profile',t('Profile','حسابي')]].map(([n,i,l])=>`<button data-tab="${n}"${n===cur?' aria-current="page"':''}><img alt="" width="24" height="24" src="${K}icons/ic_bn_${n===cur?'fill_':''}${i}.svg">${l}</button>`).join('')};
const settle=()=>{stack.forEach((e,i)=>{const on=i===stack.length-1;e.el.classList.toggle('off',!on);e.el.inert=!on;e.el.style.zIndex=''});$$('.screen',stage).forEach(n=>{if(!stack.some(e=>e.el===n))n.remove()});busy=false};
/* kind: 1 forward, -1 back, 0 tab */
const move=(from,to,kind)=>{busy=true;to.el.classList.remove('off');to.el.inert=false;drawNav();
 const dir=(lang==='ar'?-1:1)*kind,o={duration:kind?260:140,easing:EASE,fill:'none'};
 from.el.style.zIndex=kind<0?2:1;to.el.style.zIndex=kind<0?1:2;
 let an;if(calm.matches||!kind)an=to.el.animate([{opacity:calm.matches?.6:.3},{opacity:1}],{duration:120});
 else{from.el.animate([{transform:'none'},{transform:`translateX(${kind>0?-24*dir:-100*dir}%)`}],{...o,fill:'forwards'});an=to.el.animate([{transform:`translateX(${kind>0?100*dir:24*dir}%)`},{transform:'none'}],o)}
 an.finished.catch(()=>{}).then(()=>{from.el.getAnimations().forEach(a=>a.cancel());settle();const h=$('[tabindex="-1"]:is(h1,h2)',to.el);h&&h.focus({preventScroll:true})})};
const push=(name,p,under)=>{if(busy)return;const from=topOf();if(under){const u=make(...under);u.el.classList.add('off');stack.push(u)}const e=make(name,p);stack.push(e);move(from,e,1);if(name==='saved'||name==='welcome')stamp(e.el)};
const pop1=(n=1)=>{if(busy||stack.length<2)return;const from=topOf();stack.splice(Math.max(1,stack.length-n));const e=topOf();paint(e);move(from,e,-1)};
const reset=(list,kind)=>{const from=topOf();stack=list.map(([n,p])=>make(n,p));stack.slice(0,-1).forEach(e=>e.el.classList.add('off'));if(from)move(from,topOf(),kind);else{settle();drawNav()}};
const stamp=el=>{const s=$('.sticker',el);if(s&&!calm.matches)s.animate([{transform:'rotate(-30deg) scale(1.9)',opacity:0},{transform:'rotate(-30deg) scale(1.9)',opacity:0,offset:.35},{transform:'rotate(8deg) scale(.94)',opacity:1,offset:.8},{transform:'rotate(8deg) scale(1)',opacity:1}],{duration:620,easing:'ease-out',fill:'forwards'});else if(s)s.style.transform='rotate(8deg)'};
const tell=()=>{try{parent.postMessage({wjbti:1,lang,state:S().view},'*')}catch(e){}};
const setLang=l=>{lang=l;document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr';stack.forEach(paint);drawNav();tell()};

/* ---------- sheet ---------- */
let lastFocus;
const openSheet=(h,p,body)=>{lastFocus=document.activeElement;sheet.innerHTML=`<button class="scrim" data-act="shut" aria-label="${t('Close','إغلاق')}" tabindex="-1"></button><div class="panel" role="dialog" aria-modal="true" aria-label="${h.replace(/<[^>]+>/g,'')}"><h2 tabindex="-1">${h}</h2><p>${p}</p>${body}</div>`;sheet.hidden=false;stage.inert=nav.inert=true;
 if(!calm.matches){$('.panel',sheet).animate([{transform:'translateY(100%)'},{transform:'none'}],{duration:240,easing:EASE});$('.scrim',sheet).animate([{opacity:0},{opacity:1}],{duration:160})}$('.panel h2',sheet).focus({preventScroll:true})};
const shut=()=>{sheet.hidden=true;sheet.innerHTML='';stage.inert=nav.inert=false;lastFocus&&lastFocus.isConnected&&lastFocus.focus({preventScroll:true})};
const lockedSheet=d=>{const s=WJ.status(d),p=saved(d),f=WJ.days().find(x=>['set','open'].includes(WJ.status(x)));
 if(s==='off')return openSheet(day(d),t('No delivery on this day. It is one of your days off.','ما في توصيل هاليوم، هذا من أيام إجازتك.'),`<button class="slab" data-act="shut"><span>${t('OK','تمام')}</span></button>`);
 openSheet(s==='today'?t('Today’s meals','وجبات اليوم'):t(`${day(d)} is locked`,`${day(d)} مقفل`),t(`Changes need 3 working days’ notice, so ${s==='today'?'today':'this day'} can’t be changed now.`,`التغيير لازم يكون قبلها بـ 3 أيام عمل، فما نقدر نغيّر هاليوم الحين.`),
 (p?p.meals.map(i=>`<button class="mini" data-go="dish" data-id="${i}">${shot(i)}<b>${dish(WJ.meal(i))}</b>${arrow()}</button>`).join(''):'')+(f?slab(WJ.status(f)==='set'?t(`Change ${day(f)}`,`غيّر ${day(f)}`):t(`Choose ${day(f)}`,`اختر ${day(f)}`),`data-act="day" data-d="${f}"`,t('The first day you can change','أول يوم تقدر تغيّره')):`<button class="slab" data-act="shut"><span>${t('OK','تمام')}</span></button>`))};

/* ---------- actions ---------- */
const startChoosing=(d,from)=>{const x=draft(d);if(x.k!=null&&ids(d).length)push('dishes',{d},['choose',{d}]);else push('choose',{d})};
const leave=d=>{const n=stack.findIndex(e=>['choose','dishes'].includes(e.name)),k=stack.length-n;if(changed(d))return openSheet(t('Leave without saving?','تطلع بدون حفظ؟'),t(`Your changes to ${day(d)} are not saved. The dishes you had before stay.`,`تغييراتك على ${day(d)} ما انحفظت. أطباقك السابقة تبقى مثل ما هي.`),`${slab(t('Keep choosing','أكمل الاختيار'),'data-act="shut"')}<button class="plain" data-act="discard" data-d="${d}" data-n="${k}">${t('Leave, keep the old dishes','اطلع وخل أطباقي السابقة')}</button>`);
 if(drafts[d]?.edit)delete drafts[d];else if(ids(d).length)say(t('Your picks are kept','اختياراتك محفوظة'));pop1(k)};
const useKitchen=(d,k)=>{draft(d).k=k;draft(d).by[k]=draft(d).by[k]||[];paint(topOf());push('dishes',{d})};
const ACT={
 back(){const e=topOf();if(e.name==='choose')return leave(e.p.d);pop1()},
 leave:b=>leave(b.d),shut,
 discard(b){delete drafts[b.d];shut();pop1(+b.n)},
 lang:b=>setLang(b.v),
 as(b){for(const k in drafts)delete drafts[k];WJ.load(b.v);reset([['home']],0);tell()},
 plan(b){S().plan=S().plan===+b.v?null:+b.v;placeBands(topOf().el)},
 set(b){const s=S(),k=b.key;s[k]=k==='start'?b.v:+b.v;if(k==='daysPerWeek')s.extraOff=s[k]===5?(s.extraOff??6):null;if(WJ.dow(s.start)===s.extraOff)s.start=startDates().find(d=>d>=s.start)||startDates()[0];
  const e=topOf();if(k==='daysPerWeek'||k==='extraOff')paint(e);else $$(`[data-key="${k}"]`,e.el).forEach(x=>x.setAttribute('aria-pressed',x.dataset.v===b.v))},
 fix(b){const i=stack.findIndex(e=>e.name===b.v);pop1(stack.length-1-i)},
 subscribe(){for(const k in drafts)delete drafts[k];WJ.subscribe();const from=topOf(),keep=stack[0];paint(keep);const e=make('welcome');stack=[keep,e];move(from,e,1);stamp(e.el);tell()},
 enter(){pop1()},
 day(b){shut();const s=WJ.status(b.d);if(s==='set'||s==='open')startChoosing(b.d);else lockedSheet(b.d)},
 kitchen(b){const x=draft(b.d),k=+b.k,n=ids(b.d).length;if(x.k!=null&&x.k!==k&&n)return openSheet(t(`Switch to ${WJ.kitchen(k).name}?`,`تبدّل إلى ${L(WJ.kitchen(k).name)}؟`),t(`Each day comes from one kitchen. Your ${nDish(n)} from ${WJ.kitchen(x.k).name} will wait there if you come back before saving.`,`كل يوم من مطبخ واحد. اختياراتك من ${L(WJ.kitchen(x.k).name)} (${nDish(n)}) تنتظرك هناك لو رجعت قبل الحفظ.`),`${slab(t('Switch','بدّل'),`data-act="swap" data-d="${b.d}" data-k="${k}"`)}<button class="plain" data-act="shut"><span>${t(`Stay with ${WJ.kitchen(x.k).name}`,`خلني مع ${L(WJ.kitchen(x.k).name)}`)}</span></button>`);useKitchen(b.d,k)},
 swap(b){shut();useKitchen(b.d,+b.k)},
 add(b,el){const e=topOf(),a=ids(e.p.d),n=WJ.need();if(a.length>=n){pop($('.count',e.el));return say(t('Your day is full. Remove a dish to swap it.','يومك مكتمل. شيل طبق عشان تبدّله.'))}a.push(b.id);const src=$(`[data-dish="${b.id}"] .shot`,e.el);tray(e.el,e.p.d);fly(src,$$('.slots>*',e.el)[a.length-1]);pop($('.count',e.el));
  const T=WJ.totals(a);say(`${a.length}/${n}, ${kcal(T.kcal)}`);refocus(e.el,b.id,'add')},
 less(b){const e=topOf(),a=ids(e.p.d),i=a.lastIndexOf(b.id);if(i>=0)a.splice(i,1);tray(e.el,e.p.d);pop($('.count',e.el));say(`${a.length}/${WJ.need()}`);refocus(e.el,b.id,'less')},
 unslot(b){const e=topOf(),a=ids(e.p.d);a.splice(+b.i,1);tray(e.el,e.p.d);pop($('.count',e.el));say(`${a.length}/${WJ.need()}`)},
 addback(b){const a=ids(b.d);if(a.length<WJ.need())a.push(b.id);pop1()},
 save(){if(busy)return;const d=topOf().p.d,x=drafts[d];if(!WJ.pick(d,x.k,x.by[x.k]))return;delete drafts[d];const from=topOf(),m=make('meals');m.el.classList.add('off');const e=make('saved',{d});stack=[m,e];move(from,e,1);stamp(e.el);say(t('Saved','انحفظ'))},
 nextday(b){if(busy)return;const from=topOf();const x=draft(b.d),e=make('choose',{d:b.d});paint(stack[0]);stack=[stack[0],e];if(ids(b.d).length){e.el.classList.add('off');const f=make('dishes',{d:b.d});stack.push(f);move(from,f,1)}else move(from,e,1)},
 tomeals(){paint(stack[0]);pop1()}
};
const refocus=(root,id,act)=>{if(document.activeElement===document.body){const n=$$(`[data-dish="${id}"] .ctl [data-act="${act}"]`,root).find(x=>x.offsetParent);n&&n.focus({preventScroll:true})}};
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-act],[data-go],[data-tab]');if(!b||b.getAttribute('aria-disabled')==='true')return;const v=b.dataset;
 if(v.act)return ACT[v.act]?.(v,b);
 if(busy)return;
 if(v.tab){if(topOf().name===v.tab){$('.scroll',topOf().el).scrollTo({top:0,behavior:calm.matches?'auto':'smooth'});return}return reset([[v.tab]],0)}
 if(!sheet.hidden)shut();
 if(v.go==='signup'&&v.plan)S().plan=+v.plan;
 push(v.go,{...v})});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!sheet.hidden)shut();else if(stack.length>1&&!['welcome'].includes(topOf().name))ACT.back()}});
document.addEventListener('touchstart',()=>{},{passive:true});
addEventListener('resize',()=>stack.forEach(e=>e.name==='signup'&&placeBands(e.el,true)));

/* ---------- start ---------- */
document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
const want=q.get('screen')||'home',start={signup:[['home'],['signup']],restaurants:[['home'],['restaurants']],choose:isSub()?[['meals'],['choose',{d:nextOpen()}]]:[['home']]}[want]||[[TABS.includes(want)?want:'home']];
reset(start);tell();
['icons/ic_bn_fill_home.svg','icons/ic_bn_fill_myMeals.svg','icons/ic_bn_fill_subscription.svg','icons/ic_bn_fill_profile.svg','icons/ic_bn_home.svg','brand/wjbti_logo.png','food/r1_1.webp','logos/logo_1.webp'].forEach(p=>{new Image().src=K+p});
window.__p={get stack(){return stack.map(e=>e.name)},drafts};
})();
