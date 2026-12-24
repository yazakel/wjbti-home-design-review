(()=>{
const Q=new URLSearchParams(location.search),K='../kit/',$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
let lang=WJ.lang;
const ar=()=>lang==='ar',t=(e,a)=>ar()?a:e,calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const EASE='cubic-bezier(.22,1,.36,1)',app=$('#app'),bar=$('#bar');
const say=s=>{$('#live').textContent='';setTimeout(()=>$('#live').textContent=s,30)};

/* ---------- look of each kitchen ---------- */
const COL={carrot:['#FF552C','#1F1245'],pine:['#005130','#fff'],pink:['#FD75FD','#1F1245'],mauve:['#55438E','#fff'],lime:['#F1FFB6','#1F1245']};
/* wheel order, colour, the dish shown on the wheel */
const LOOK=[[8,'carrot','p8_1'],[2,'pine','p2_1'],[1,'pink','r1_1'],[5,'mauve','r5_0'],[7,'lime','r7_2'],[4,'carrot','p4_1'],[3,'pine','p3_1'],[6,'pink','p6_0'],[10,'mauve','p10_1'],[11,'lime','r11_2'],[9,'pink','p9_1']];
const WH=LOOK.map(([id,c,f])=>({id,c,f,color:COL[c][0]})),look=id=>WH.find(w=>w.id===id)||{id,c:'mauve',color:COL.mauve[0]};
const vars=id=>{const c=COL[look(id).c];return`--k:${c[0]};--kt:${c[1]}`};
const TILT={r1_0:-72,r1_1:-72,r1_2:-72,p1_1:-78,p6_0:-66,r6_1:-70,r6_2:-62};
/* logo files carry very different empty margins; this evens them out */
const Z={10:1.6,3:1.7,7:1.35,9:1.35,8:1.1,4:1.15,2:1.12},PAD=[0,1,3,6,9,11];
const logoImg=id=>`<img src="${K}${WJ.kitchen(id).logo}" alt="" draggable="false" style="transform:scale(${Z[id]||1})">`;
const logo=(id,st='')=>`<span class="lg${PAD.includes(id)?' pad':''}" style="${st}">${logoImg(id)}</span>`;
const bdi=s=>`<bdi>${s}</bdi>`,kn=id=>bdi(WJ.kitchen(id).name),dn=m=>bdi(ar()?m.ar:m.en);
const ownerOf=id=>WJ.kitchens.find(k=>k.meals.some(m=>m.id===id));

/* a cut-out plate, scaled to fit w by h, centred on its own origin */
function dish(f,w,h,sh=true){const c=CUT[f],[x,y,bw,bh]=c.b,r=TILT[f]||0,a=Math.abs(r)*Math.PI/180;
  const iw=bw*c.s[0],ih=bh*c.s[1],rw=iw*Math.cos(a)+ih*Math.sin(a),rh=iw*Math.sin(a)+ih*Math.cos(a),s=Math.min(w/rw,h/rh),W=iw*s,H=ih*s;
  return`<span class="dish"><span class="cut${sh?' sh':''}" style="display:block;width:${W.toFixed(1)}px;height:${H.toFixed(1)}px;margin:${(-H/2).toFixed(1)}px 0 0 ${(-W/2).toFixed(1)}px;transform:rotate(${r}deg)"><span style="clip-path:polygon(${c.p.split(' ').map(q=>q.replace(',','% ')+'%').join(',')})"><img src="${K}food/${f}.webp" alt="" draggable="false" style="width:${(100/bw).toFixed(2)}%;height:${(100/bh).toFixed(2)}%;left:${(-x/bw*100).toFixed(2)}%;top:${(-y/bh*100).toFixed(2)}%"></span></span></span>`}

const ico=(p,s=24,w=2)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const chev=(s=20)=>`<span class="dir" style="display:grid;flex:none">${ico('<path d="M9 5l7 7-7 7"/>',s)}</span>`;
const PLUS='<path d="M12 5v14M5 12h14"/>',MINUS='<path d="M5 12h14"/>',X='<path d="M6 6l12 12M18 6L6 18"/>',TICK='<path d="M5 13l4 4L19 7"/>';

/* ---------- words ---------- */
const dt=(d,o)=>WJ.fmt(d,lang,o).replace(/[,،]/g,''),dl=d=>dt(d),ds=d=>dt(d,{weekday:'short',day:'numeric'});
const kc=n=>`<span class="num">${n.toLocaleString('en-US')} ${t('kcal','سعرة')}</span>`,gp=n=>`<span class="num">${n} ${t('g protein','غ بروتين')}</span>`;
const SEP=()=>t(', ','، ');
const nDays=n=>n===1?t('1 day','يوم واحد'):n===2?t('2 days','يومين'):t(n+' days',n<=10?n+' أيام':n+' يوم');
const nDish=n=>n===1?t('1 dish','طبق واحد'):n===2?t('2 dishes','طبقين'):t(n+' dishes',n+' أطباق');
const nMeal=n=>n===1?t('1 meal','وجبة واحدة'):n===2?t('2 meals','وجبتين'):t(n+' meals',n<=10?n+' وجبات':n+' وجبة');
const nSnack=n=>n===0?t('no snacks','بدون سناك'):n===1?t('1 snack','سناك واحد'):t(n+' snacks',n===2?'سناكين':n+' سناكات');
const mix=()=>{const s=WJ.state;return nMeal(s.mealsPerDay)+(s.snacksPerDay?t(' and ',' و')+nSnack(s.snacksPerDay):'')};
const months=n=>n===1?t('1 month','شهر واحد'):n===2?t('2 months','شهرين'):t(n+' months',n+' أشهر');
const wdName=i=>WJ.fmt(WJ.add('2026-12-13',i),lang,{weekday:'short'});

/* ---------- the table: a whole wheel, one wedge per dish, filling up around the kitchen's logo ---------- */
const spot=(n,i,p)=>{if(n===1)return[0,-p*.42];const a=(n===4?-45:n===2?-90:0)+i*360/n;const m=n===4?[0,1,3,2][i]*90-45:a;return[(ar()?-1:1)*p*{2:.56,3:.6,4:.68,5:.68}[n]*Math.sin(m*Math.PI/180),-p*{2:.56,3:.6,4:.68,5:.68}[n]*Math.cos(m*Math.PI/180)]};
const size=(n,p)=>p*{1:1.25,2:.92,3:.88,4:.86,5:.7}[n];
function table(D,n,kid,ids,{hits=false,hub=null,sh=true}={}){
  const p=D/2,c=kid==null?'#1F1245':look(kid).color,rad=Math.PI/180,sw=360/n,pt=d=>`${p+p*Math.sin(d*rad)} ${p-p*Math.cos(d*rad)}`;let g='',pl='',ht='';
  for(let i=0;i<n;i++){const m=n===4?[0,1,3,2][i]*90+45-90:(n===2?-90:0)+i*sw,mid=n===4?[-45,45,-135,135][i]:m,q=(ar()?-1:1)*mid,on=!!ids[i];
    const shape=n===1?`<circle cx="${p}" cy="${p}" r="${p}" class="w" `:`<path class="w" d="M${p} ${p}L${pt(q-sw/2)}A${p} ${p} 0 ${sw>180?1:0} 1 ${pt(q+sw/2)}Z" `;
    g+=shape+`fill="#1F1245" stroke="#312065" stroke-width="4"/>`+shape+`data-w="${i}" fill="${c}" stroke="#312065" stroke-width="4" style="opacity:${on?1:0}"/>`;
    const[x,y]=n===4?[(ar()?-1:1)*(i%2?1:-1)*p*.47,(i<2?-1:1)*p*.47]:spot(n,i,p),w=size(n,p);
    pl+=`<div class="pl" data-p="${i}" style="left:${p+x}px;top:${p+y}px">${on?dish(ids[i],w,w*.8,sh):''}</div>`;
    if(hits){const m2=on&&WJ.meal(ids[i]);ht+=`<button class="hit" data-h="${i}" style="left:${p+x-w*.46}px;top:${p+y-w*.4}px;width:${w*.92}px;height:${w*.8}px;${on?'':'display:none'}" ${on?`aria-label="${t('Remove','شيل')} ${ar()?m2.ar:m2.en}"`:''}><span class="x">${ico(MINUS,14,3)}</span></button>`}}
  const h=Math.round(D*(n===1?.2:n===5?.24:.25)),hy=n===1?p*1.62:p;
  return`<div class="table" style="width:${D}px;height:${D}px"><svg aria-hidden="true">${g}</svg>${pl}<div class="hub${hub!=null?' lime':PAD.includes(kid)?' pad':''}" style="width:${h}px;height:${h}px;margin:${-h/2}px;top:${hy}px;${hub!=null?`font-size:${h*.42}px`:''}">${hub!=null?hub:logoImg(kid)}</div>${ht}</div>`}

/* ---------- screen stack ---------- */
const S={},TABS=['home','meals','subscription','profile'];
let stack=[],busy=0;
const top=()=>stack[stack.length-1];
function paint(p,keep){const y=keep?p.el.scrollTop:0,i=keep&&$('.scroll',p.el),iy=i?i.scrollTop:0,sx=keep&&$('.strip',p.el),x=sx?sx.scrollLeft:0;
  if(p.wheel)p.wheel.stop();p.wheel=null;
  p.el.className='page'+(TABS.includes(p.name)?' tab':['restaurants','kitchen','dish','day'].includes(p.name)?' barred':' fix')+(['choose','saved','welcome'].includes(p.name)?' flow':'');
  if(p.el.classList.contains('flow'))p.el.classList.remove('fix');
  p.el.innerHTML=S[p.name](p);const was=p.first;S[p.name].after&&S[p.name].after(p,keep);const moved=was!==p.first;
  p.el.scrollTop=y;const j=$('.scroll',p.el);if(j)j.scrollTop=iy;const k=$('.strip',p.el);if(k&&keep&&!moved)k.scrollLeft=x}
function make(name,a={}){const el=document.createElement('main');el.tabIndex=-1;const p={name,a,el};app.append(el);paint(p);return p}
function chrome(){const n=top().name,tab=[...stack].reverse().find(p=>TABS.includes(p.name));
  const away=['signup','choose','dishes','saved','welcome'].includes(n);bar.classList.toggle('away',away);
  bar.innerHTML=[['home','home','Home','الرئيسية'],['meals','myMeals','My Meals','وجباتي'],['subscription','subscription','Subscription','الاشتراك'],['profile','profile','Profile','حسابي']].map(b=>{const on=tab&&tab.name===b[0];return`<button data-tab="${b[0]}" class="${on?'on':''}"${on?' aria-current="page"':''}><i><img src="${K}icons/ic_bn_${on?'fill_':''}${b[1]}.svg" width="24" height="24" alt=""></i>${t(b[2],b[3])}</button>`}).join('')}
/* forward: the new screen comes from the end side. back: it leaves the way it came. mirrored in Arabic */
function slide(inn,out,fwd,done){const d=(ar()?-1:1)*(fwd?1:-1);inn.classList.remove('hid');inn.style.zIndex=fwd?2:1;if(out)out.style.zIndex=fwd?1:2;
  const fin=()=>{inn.style.zIndex='';if(out){out.style.zIndex='';out.classList.add('hid')}done&&done()};
  if(!out||calm())return fin();
  busy=performance.now()+262;const o={duration:260,easing:EASE};
  inn.animate([{transform:`translateX(${fwd?d*100:d*28}%)`},{transform:'none'}],o);out.animate([{transform:'none'},{transform:`translateX(${fwd?-d*28:-d*100}%)`}],{...o,fill:'forwards'});
  setTimeout(()=>{fin();[inn,out].forEach(e=>e.getAnimations().forEach(a=>a.cancel()))},262)}
function push(name,a,drop=[]){if(performance.now()<busy)return;const old=top(),p=make(name,a);const dead=stack.filter(x=>drop.includes(x.name));
  stack=stack.filter(x=>!drop.includes(x.name));stack.push(p);chrome();slide(p.el,old.el,true,()=>dead.forEach(x=>x.el.remove()));p.el.focus({preventScroll:true})}
function pop(n=1){if(performance.now()<busy||stack.length<2)return;n=Math.min(n,stack.length-1);const out=stack.splice(-n),p=top();
  paint(p,true);chrome();slide(p.el,out[out.length-1].el,false,()=>out.forEach(x=>x.el.remove()));p.el.focus({preventScroll:true})}
const popTo=f=>{let i=stack.length-1;while(i>0&&!f(stack[i]))i--;pop(stack.length-1-i)};
const keepY={};
function tab(name){if(performance.now()<busy)return;const old=top(),cur=stack[0];keepY[cur.name]=cur.el.scrollTop;
  if(cur.name===name){if(stack.length>1)return pop(99);cur.el.scrollTo({top:0,behavior:calm()?'auto':'smooth'});return}
  const dead=stack;const p=make(name);p.el.scrollTop=keepY[name]||0;stack=[p];chrome();
  slide(p.el,old.el,TABS.indexOf(name)>TABS.indexOf(cur.name),()=>dead.forEach(x=>x.el.remove()))}
const tell=()=>{try{parent.postMessage({wjbti:1,lang,state:WJ.state.view},'*')}catch(e){}};
function setLang(l){lang=l;document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr';stack.forEach(p=>paint(p,true));stack.length&&chrome();tell()}
function reset(view){for(const k in keepY)delete keepY[k];for(const k in draft)delete draft[k];stack.forEach(p=>p.el.remove());stack=[];WJ.load(view);WJ.save();stack=[make('home')];chrome();tell()}

/* ---------- shared pieces ---------- */
const LOGO=`<div class="logo"><img src="${K}brand/splash_logo.png" alt="Wjbti"></div>`;
const nav=(title,r='')=>`<header class="nav"><button class="bk" data-a="back" aria-label="${t('Back','رجوع')}"><span class="dir" style="display:grid">${ico('<path d="M15 5l-7 7 7 7"/>')}</span></button><h1>${title}</h1>${r}</header>`;
const AD=()=>{const m=WJ.meal('r6_0');return`<button class="ad" data-a="kitchen" data-v="6" aria-label="${t('Ad','إعلان')}: ${WJ.kitchen(6).name}"><img class="ph" src="${K}${m.img}" alt=""><span class="tx"><span class="tag">${t('Ad','إعلان')}</span><b>${kn(6)}</b><span class="dn">${dn(m)}</span><span class="go">${t('See the menu','شوف المنيو')}${chev(16)}</span></span></button>`};
const stageH=()=>`<div class="stage" role="group" tabindex="0" aria-label="${t('Kitchens. Swipe, or use the arrow keys','المطاعم. اسحب أو استخدم الأسهم')}"><div class="hub-o"></div><div class="dome" aria-live="polite"><div></div></div><button class="turn prev" aria-label="${t('Previous kitchen','المطبخ السابق')}"><span><span class="dir" style="display:grid">${ico('<path d="M9 5l7 7-7 7"/>',22,2.5)}</span></span></button><button class="turn fwd" aria-label="${t('Next kitchen','المطبخ التالي')}"><span class="dir" style="display:grid">${ico('<path d="M9 5l7 7-7 7"/>',22,2.5)}</span></button></div>`;
const face=(it,g)=>logo(it.id,`left:${-g.lg/2}px;top:${g.top}px;width:${g.lg}px;height:${g.lg}px`)+dish(it.f,g.w,g.h).replace('class="dish"',`class="dish" style="left:0;top:${-g.dishR}px"`);
const VH=()=>app.clientHeight,safe=()=>{const d=document.createElement('div');d.style.cssText='position:fixed;padding:var(--st) 0 var(--sb);visibility:hidden';document.body.append(d);const h=d.offsetHeight;d.remove();return h};
const wall=(attr,on)=>`<div class="grid4">${[8,2,10,0,3,4,1,7,5,11,9,6].filter(i=>attr!=='spin'||i).map(i=>`<button class="lg${PAD.includes(i)?' pad':''}" data-a="${attr}" data-v="${i}" aria-label="${WJ.kitchen(i).name}">${logoImg(i)}</button>`).join('')}${attr==='spin'?'<span style="background:var(--mist)"></span>':''}</div>`;

/* ---------- guest home ---------- */
S.home=p=>WJ.state.view==='sub'?subHome():guestHome();
function guestHome(){
  const w=a=>{const q=d=>[40+36*Math.sin(d*Math.PI/180),40-36*Math.cos(d*Math.PI/180)].map(v=>v.toFixed(1)).join(' ');return a.map((c,i)=>`<path d="M40 40L${q(i*60-30)}A36 36 0 0 1 ${q(i*60+30)}Z" fill="${c}" stroke="#fff" stroke-width="2"/>`).join('')};
  const sz={100:[92,34],150:[118,46],200:[144,58]};
  return`<header class="top">${LOGO}<button class="link" data-a="sub">${t('Open as Sara','افتح كسارة')}</button></header>
  <div class="scene"><h1 class="hl">${t('One plan. A different kitchen each day','خطة وحدة، وكل يوم مطبخ غير')}</h1>${stageH()}
    <div class="band"><button class="cta" data-a="signup">${t('Choose Your Plan','اختر خطتك')}</button></div></div>
  ${AD()}
  <section class="sec plans"><h2>${t('How much protein do you want?','كم بروتين تبي؟')}</h2><p class="sub2">${t('The number is your grams of protein, and of carbs','الرقم هو غرامات البروتين، ومثلها كارب')}</p>
    ${WJ.plans.map(q=>`<button class="plan" data-a="signup" data-v="${q.id}"><span class="plate"><i class="disc" style="width:${sz[q.id][0]}px;height:${sz[q.id][0]}px;font-size:${sz[q.id][1]}px">${q.id}</i></span><span class="t"><span class="n">${t(q.en,q.ar)}</span>${gp(q.protein)}<br>${t(`${q.carbs} g carbs, ${q.fat} g fat`,`${q.carbs} غ كارب، ${q.fat} غ دهون`)}</span>${chev()}</button>`).join('')}</section>
  <section class="sec how"><h2>${t('How it works','كيف تشتغل الخطة')}</h2><ol>
    <li><span class="fig"><svg width="80" height="80" aria-hidden="true"><circle cx="40" cy="40" r="36" fill="#312065"/><circle cx="40" cy="40" r="20" fill="#F1FFB6"/></svg></span><div><b>${t('Buy one plan','اشترك بخطة وحدة')}</b><p>${t('Set the protein, carbs and days that suit you','حدد البروتين والكارب والأيام اللي تناسبك')}</p></div></li>
    <li><span class="fig"><svg width="80" height="80" aria-hidden="true">${w(['#FF552C','#005130','#FD75FD','#55438E','#FF552C','#FD75FD'])}<circle cx="40" cy="40" r="14" fill="#F1FFB6" stroke="#fff" stroke-width="2"/></svg></span><div><b>${t('Pick a kitchen for each day','اختر مطبخ لكل يوم')}</b><p>${t('Then your meals from its menu, 3 working days ahead. Friday is not a working day','وبعدها وجباتك من المنيو، قبل 3 أيام عمل. الجمعة مو يوم عمل')}</p></div></li>
    <li><span class="fig"><span style="position:absolute;left:40px;top:40px">${dish('p4_1',74,74)}</span></span><div><b>${t('We deliver','نوصلها لك')}</b><p>${t('To your address in Kuwait','على عنوانك في الكويت')}</p></div></li></ol></section>
  <section class="wall"><button class="hd" style="width:100%" data-a="restaurants"><span><b>${t('12 kitchens, one plan','12 مطبخ في خطة وحدة')}</b><small>${t('See all restaurants','شوف كل المطاعم')}</small></span>${chev(24)}</button>${wall('kitchen')}</section>`}
S.home.after=(p,keep)=>{const st=$('.stage',p.el);
  if(st){const used=[...$$('.top,.hl,.band',p.el)].reduce((a,e)=>a+e.offsetHeight,0),room=VH()-used-bar.offsetHeight;
    const H=Math.max(272,Math.min(384,room-14-Math.min(128,Math.max(84,room-14-384))));
    p.wheel=Wheel(st,{H,items:WH,face,rtl:ar(),calm,index:p.idx!=null?p.idx:+(Q.get('k')||0),arrive:!keep&&!Q.has('k'),onFront:(_,i)=>p.idx=i,onTap:it=>push('kitchen',{id:it.id}),
      cap:it=>{const m=WJ.meal(it.f);return`<div class="k">${kn(it.id)}</div><div class="d"><span>${dn(m)}</span></div><div class="m">${kc(m.kcal)}</div>`}})}
  /* days that can't change need nothing, so the strip opens with the first open day in view */
  const f=$('.day.first',p.el);if(f&&p.first!==f.dataset.v){p.first=f.dataset.v;const s=$('.strip',p.el),a=s.getBoundingClientRect(),b=f.getBoundingClientRect(),k=60;s.scrollLeft+=ar()?Math.min(0,b.left-a.left-k):Math.max(0,b.right-a.right+k)}};

/* ---------- subscriber home ---------- */
const next=()=>WJ.days().find(d=>['today','set','locked','open','auto'].includes(WJ.status(d)));
function subHome(){const s=WJ.state,d=next(),pk=d&&s.picks[d],open=WJ.openDays(),n=WJ.need(),isT=d===WJ.today;
  const room=VH()-safe()-64-60,D=Math.round(Math.max(144,Math.min(268,room-(ar()?16:0)-(pk?(n>4?152:n>2?104:54):60)-40-64-110-(room>640?142:76))));
  const hero=pk?`<div class="scene hero"><h1>${isT?t('Today from ','اليوم من '):dl(d)+t(' from ',' من ')}${kn(pk.kitchen)}</h1><button data-a="day" data-v="${d}" aria-label="${t('See the day','شوف اليوم')}" style="display:block;margin:auto">${table(D,n,pk.kitchen,pk.meals)}</button></div>
    <div class="names">${pk.meals.map(i=>`<button data-a="dish" data-v="${i}">${dn(WJ.meal(i))}<small>${kc(WJ.meal(i).kcal)}</small></button>`).join('')}</div>`
  :`<div class="scene hero"><h1>${t('Your plan starts ','خطتك تبدأ ')}${dl(d)}</h1><button data-a="choose" data-v="${d}" aria-label="${t('Choose meals for','اختر وجبات')} ${dl(d)}" style="display:block;margin:auto">${table(D,n,null,[],{hub:ico(PLUS,Math.round(D*.12),2.5)})}</button><p style="padding-top:12px;font-size:16px">${t(`Nothing chosen yet. Pick a kitchen, then fill the table with ${nDish(n)}`,`ما اخترت شي للحين. اختر مطبخ واملأ الطاولة بـ${nDish(n)}`)}</p></div>`;
  const list=WJ.days().filter(x=>x!==WJ.today).slice(0,14);
  return`<header class="top">${LOGO}<div class="where">${isT||pk?dl(WJ.today):dl(WJ.today)}${s.area?`<br>${t(s.area.en,s.area.ar)}`:''}</div></header>
  ${hero}
  <section class="coming" ${pk?'':'style="border:0"'}><div class="hd"><div><h2>${open.length?t(`${nDays(open.length)} to choose`,`باقي ${nDays(open.length)} تختارها`):t('Every day is chosen','كل الأيام محددة')}</h2><p>${open.length?t(`${ds(open[0])}: choose by ${ds(WJ.chooseBy(open[0]))}`,`${ds(open[0])}: اختر قبل نهاية ${ds(WJ.chooseBy(open[0]))}`):t('Your plan ends ','خطتك تنتهي ')+dl(s.end)}</p></div>${open.length?`<button class="small" data-a="choose" data-v="${open[0]}">${t('Choose','اختر')} ${ds(open[0])}</button>`:''}</div>
    <div class="strip">${list.map(x=>dayTile(x,open[0])).join('')}<button class="day all" data-tab="meals">${t('All days','كل الأيام')}${chev(20)}</button></div></section>
  ${AD()}${statusBlock()}`}
function dayTile(d,first){const s=WJ.status(d),p=WJ.state.picks[d];
  if(s==='off')return`<div class="day off"><span>${ds(d)}</span><span style="font-size:13px;line-height:17px">${t('No delivery','ما في توصيل')}</span></div>`;
  if(s==='set'||s==='locked')return`<button class="day set ${look(p.kitchen).c}" data-a="${s==='set'?'choose':'day'}" data-v="${d}" style="${vars(p.kitchen)}" aria-label="${dl(d)}, ${WJ.kitchen(p.kitchen).name}, ${s==='set'?t('Change','تغيير'):t('Too late to change','فات وقت التغيير')}"><span>${ds(d)}</span>${logo(p.kitchen)}<span>${s==='set'?t('Change','تغيير'):t('Set','محدد')}</span></button>`;
  if(s==='auto')return`<button class="day all" data-a="day" data-v="${d}"><span>${ds(d)}</span><span>${t('We pick','نختار لك')}</span></button>`;
  return`<button class="day open${d===first?' first':''}" data-a="choose" data-v="${d}"><span>${ds(d)}</span><span class="plus${d===first?' now':''}">${ico(PLUS,22,2.5)}</span><span>${t('Choose','اختر')}</span></button>`}
function ring(){const{done,total}=WJ.progress(),g=Math.min(1.4,360/total*.16),s=360/total,q=(d,r)=>[64+r*Math.sin(d*Math.PI/180),64-r*Math.cos(d*Math.PI/180)].map(v=>v.toFixed(2)).join(' ');
  return`<span class="ring"><svg width="128" height="128" aria-hidden="true" class="dir">${[...Array(total)].map((_,i)=>{const a=i*s+g,b=(i+1)*s-g;return`<path d="M${q(a,44)}L${q(a,64)}A64 64 0 0 1 ${q(b,64)}L${q(b,44)}A44 44 0 0 0 ${q(a,44)}Z" fill="${i===done-1&&WJ.status(WJ.today)==='today'?'#FF552C':i<done?'#F1FFB6':'#7A69B0'}"/>`}).join('')}</svg><div><strong>${done}</strong>${t('of ','من ')+total}</div></span>`}
const planName=()=>{const p=WJ.plan(WJ.state.plan);return t(p.en,p.ar)+' '+p.id};
const left=()=>{const{done,total}=WJ.progress(),l=total-done;return done?(l?t(`${nDays(l)} left after today`,`باقي ${nDays(l)} بعد اليوم`):t('Today is your last day','اليوم آخر يوم')):t('Starts ','تبدأ ')+dl(WJ.state.start)};
const statusBlock=()=>`<button class="status" data-tab="subscription">${ring()}<span style="flex:1"><b>${planName()}</b>${left()}<br>${mix()}${t(' a day',' كل يوم')}</span>${chev()}</button>`;

/* ---------- my meals ---------- */
const guestTab=(h,x)=>`<div class="moment" style="min-height:100%"><div class="mid">${table(220,4,null,[],{hub:''})}</div><h1>${h}</h1><p>${x}</p><div class="foot"><button class="cta lime" data-a="signup">${t('Choose Your Plan','اختر خطتك')}</button></div></div>`;
S.meals=()=>{if(WJ.state.view!=='sub')return guestTab(t('Your table is empty','طاولتك فاضية'),t('Choose a plan first, then pick a kitchen and meals for each day','اختر خطة أول، وبعدها اختر مطبخ ووجبات لكل يوم'));
  const open=WJ.openDays();let mo='';
  return`<header class="tabhead"><h1>${t('My Meals','وجباتي')}</h1><p>${open.length?t(`${nDays(open.length)} still to choose`,`باقي ${nDays(open.length)} ما اخترتها`):t('Every day is chosen','كل الأيام محددة')}</p>${open.length?`<button class="cta lime" style="margin-top:14px" data-a="choose" data-v="${open[0]}">${t('Choose','اختر')} ${dl(open[0])}</button>`:''}</header>
  ${WJ.days().map(d=>{const m=dt(d,{month:'long',year:'numeric'}),h=m!==mo?`<h2 class="mo">${mo=m}</h2>`:'';return h+mealRow(d)}).join('')}<div style="height:16px"></div>`};
function mealRow(d){const s=WJ.status(d),p=WJ.state.picks[d],date=`<div class="dt">${dt(d,{weekday:'short'})}<b>${+d.slice(8)}</b></div>`;
  if(s==='off')return`<div class="row offd">${date}<p>${t('No delivery','ما في توصيل')}</p></div>`;
  if(s==='open')return`<div class="row">${date}<button class="blk open" data-a="choose" data-v="${d}"><span class="plus">${ico(PLUS,22,2.5)}</span><span class="tx"><b>${t('Choose meals','اختر الوجبات')}</b><span>${t('By ','قبل نهاية ')}${dl(WJ.chooseBy(d))}</span></span></button></div>`;
  if(s==='auto')return`<div class="row">${date}<button class="blk auto" data-a="day" data-v="${d}"><span class="tx"><b>${t('We pick for you','نختار لك')}</b><span>${t('Too late to choose this day','فات وقت الاختيار لهذا اليوم')}</span></span></button></div>`;
  const T=WJ.totals(p.meals);
  return`<div class="row">${date}<button class="blk ${look(p.kitchen).c}" style="${vars(p.kitchen)}" data-a="${s==='set'?'choose':'day'}" data-v="${d}">${logo(p.kitchen)}<span class="tx"><b>${kn(p.kitchen)}</b><span>${kc(T.kcal)}</span><span>${s==='today'?t('Today','اليوم'):s==='set'?`<u>${t('Change','تغيير')}</u>`:t('Too late to change','فات وقت التغيير')}</span></span><span class="pk">${table(74,WJ.need(),p.kitchen,p.meals,{sh:false})}</span></button></div>`}

/* one day, looking only: today, or too late to change */
S.day=p=>{const d=p.a.date,s=WJ.status(d),k=WJ.state.picks[d];
  const why=s==='locked'||s==='auto'?`<p class="note">${t(`Meals need 3 working days' notice, and Friday doesn't count. The first day you can change now is ${dl(WJ.firstEditable)}`,`تغيير الوجبات يحتاج 3 أيام عمل، والجمعة ما تنحسب. أول يوم تقدر تغيره الحين هو ${dl(WJ.firstEditable)}`)}</p>`:'';
  if(!k)return nav(dl(d))+`<div class="tabletop">${table(200,WJ.need(),null,[],{hub:''})}</div><div style="padding:16px">${why}<h2>${t('Wjbti picks this day for you','وجبتي تختار لك هذا اليوم')}</h2></div>`;
  const T=WJ.totals(k.meals);
  return nav(s==='today'?t('Today','اليوم')+' '+dl(d):dl(d))+`<div class="tabletop">${table(Math.min(264,VH()*.34),WJ.need(),k.kitchen,k.meals)}</div><div style="padding:16px">${why}
  <button class="rowlink" data-a="kitchen" data-v="${k.kitchen}">${logo(k.kitchen)}<span class="tx"><b>${kn(k.kitchen)}</b><small>${kc(T.kcal)}${SEP()}${gp(T.protein)}</small></span>${chev()}</button>
  ${k.meals.map(i=>dishRow(i)).join('')}</div>`};
const dishRow=i=>{const m=WJ.meal(i);return`<button class="rowlink" data-a="dish" data-v="${i}"><span class="pic2">${dish(i,64,52,false)}</span><span class="tx"><b>${dn(m)}</b><small>${kc(m.kcal)}${SEP()}${gp(m.protein)}</small></span>${chev()}</button>`};

/* ---------- choosing 1: the wheel picks the kitchen ---------- */
const draft={};   // draft[date]={kid,by:{kitchen:[dish ids]}}. Dishes stay with their kitchen until the day is saved
const D_=d=>draft[d]||(draft[d]=(()=>{const p=WJ.state.picks[d];return p?{kid:p.kitchen,by:{[p.kitchen]:[...p.meals]}}:{kid:null,by:{}}})());
const can=d=>['set','open'].includes(WJ.status(d));
function choose(d,kid){if(!can(d))return push('day',{date:d});const f=D_(d);if(kid!=null&&WJ.kitchen(kid).meals.length)f.kid=kid;push(f.kid!=null?'dishes':'choose',{date:d})}
S.choose=p=>{const d=p.a.date;return nav(t('Kitchen for ','مطبخ ')+dl(d))+`<div class="scene">${stageH()}<div class="band"><button class="cta" data-a="usek"></button></div></div>
  <section class="kwall"><h2>${t('Or jump to a kitchen','أو انتقل لمطبخ')}</h2>${wall('spin')}</section>`};
S.choose.after=(p,keep)=>{const d=p.a.date,f=D_(d);
  /* start on the kitchen after yesterday's, so the rotation carries on by itself */
  if(p.idx==null){const near=[-1,-2,-3,-4,1].map(i=>WJ.state.picks[WJ.add(d,i)]).filter(Boolean).map(x=>x.kitchen),at=id=>WH.findIndex(w=>w.id===id);
    p.idx=f.kid!=null?at(f.kid):near.length?(at(near[0])+1)%WH.length:0;if(f.kid==null)for(let i=0;i<WH.length&&near.includes(WH[p.idx].id);i++)p.idx=(p.idx+1)%WH.length}
  const btn=$('[data-a=usek]',p.el);
  p.wheel=Wheel($('.stage',p.el),{H:Math.max(290,Math.min(384,VH()-safe()-52-76-130)),items:WH,face,rtl:ar(),calm,index:p.idx,arrive:!keep,
    onFront:(it,i)=>{p.idx=i;btn.dataset.v=it.id;const n=(f.by[it.id]||[]).length;btn.innerHTML=`<span>${n?t(`Back to your ${nDish(n)}`,`ارجع لاختياراتك (${n})`):t('Choose from ','اختر من ')+kn(it.id)}</span>`;$$('.grid4 button',p.el).forEach(b=>b.classList.toggle('on',+b.dataset.v===it.id))},
    onTap:it=>useKitchen(it.id),
    cap:it=>{const n=(f.by[it.id]||[]).length;return`<div class="k">${n?t(`${n} picked`,`اخترت ${n}`):nMeal(WJ.kitchen(it.id).count)}</div><div class="d"><span>${kn(it.id)}</span></div><div class="m">${t('Tap to choose','اضغط للاختيار')}</div>`}})};
function useKitchen(id){const p=top(),d=p.a.date;D_(d).kid=id;const u=stack[stack.length-2];if(u&&u.name==='dishes'&&u.a.date===d)pop();else push('dishes',{date:d})}

/* ---------- choosing 2: fill the table ---------- */
S.dishes=p=>{const d=p.a.date,f=D_(d),k=WJ.kitchen(f.kid),n=WJ.need(),ids=f.by[f.kid]||(f.by[f.kid]=[]),other=Object.entries(f.by).filter(([i,a])=>+i!==f.kid&&a.length);
  const D=Math.round(Math.max(176,Math.min(256,VH()*.29)));
  return nav(dl(d),`<button class="r" data-a="swap">${t('Change kitchen','غيّر المطبخ')}</button>`)+`<div class="tabletop">${table(D,n,f.kid,ids,{hits:true})}</div>
  <div class="scroll">${other.length?`<p class="note">${other.map(([i,a])=>t(`Your ${nDish(a.length)} from ${kn(+i)} ${a.length===1?'is':'are'} kept until you save this day`,`اختياراتك من ${kn(+i)} (${a.length}) محفوظة لين تحفظ هذا اليوم`)).join('<br>')}</p>`:''}
    <p class="hint">${t(`${mix()} from `,`${mix()} من `)}${kn(k.id)}${t('. The same dish can go on more than once','. تقدر تكرر نفس الطبق')}</p>
    <div class="tiles">${k.meals.map(m=>`<div class="tile" data-t="${m.id}"><button class="add" data-a="add" data-v="${m.id}" aria-label="${t('Add','أضف')} ${ar()?m.ar:m.en}"><span class="pic">${dish(m.id,138,88)}</span><span><b>${dn(m)}</b><small>${kc(m.kcal)}${SEP()}${gp(m.protein)}</small></span></button><span class="cnt" hidden></span><button class="less" hidden data-a="less" data-v="${m.id}" aria-label="${t('Remove','شيل')} ${ar()?m.ar:m.en}"><i>${ico(MINUS,16,3)}</i></button></div>`).join('')}</div>
    <p class="hint" style="margin:14px 0 0">${t(`${nDish(k.meals.length)} shown here. The full app has all ${k.count}`,`${nDish(k.meals.length)} هنا. التطبيق الكامل فيه ${k.count}`)}</p></div>
  <div class="savebar"><div class="tx" aria-live="polite"></div><button class="cta" data-a="save"></button></div>`};
S.dishes.after=p=>sync(p);
function sync(p,msg){const f=D_(p.a.date),ids=f.by[f.kid],n=WJ.need(),T=WJ.totals(ids),full=ids.length===n;
  $$('.tile',p.el).forEach(e=>{const c=ids.filter(i=>i===e.dataset.t).length;e.classList.toggle('on',c>0);const b=$('.cnt',e);b.hidden=!c;b.style.display=c?'':'none';b.textContent=c;const l=$('.less',e);l.hidden=!c;l.style.display=c?'':'none'});
  $('.savebar .tx',p.el).innerHTML=msg||`<b>${t(`${ids.length} of ${n} on the table`,`${ids.length} من ${n} على الطاولة`)}</b>${ids.length?`${kc(T.kcal)}${SEP()}${gp(T.protein)}`:t('Tap a dish to add it','اضغط على الطبق لإضافته')}`;
  const s=$('.savebar .cta',p.el);s.classList.toggle('off',!full);s.textContent=full?t('Save the day','احفظ اليوم'):t(`${n-ids.length} to go`,`باقي ${n-ids.length}`)}
/* redraw only the wedges that changed, so nothing flickers */
function wedges(p){const f=D_(p.a.date),ids=f.by[f.kid],n=WJ.need(),T=$('.table',p.el),w=size(n,T.offsetWidth/2);
  for(let i=0;i<n;i++){const o=$(`[data-p="${i}"]`,T),h=$(`[data-h="${i}"]`,T),id=ids[i]||'';
    const had=o.dataset.id!==undefined?o.dataset.id:null;if(had===id)continue;o.dataset.id=id;o.innerHTML=id?dish(id,w,w*.8):'';$(`[data-w="${i}"]`,T).style.opacity=id?1:0;
    h.style.display=id?'':'none';if(id){const m=WJ.meal(id);h.setAttribute('aria-label',t('Remove ','شيل ')+(ar()?m.ar:m.en))}}}
function add(id){const p=top(),f=D_(p.a.date),ids=f.by[f.kid],n=WJ.need();
  if(ids.length>=n){sync(p,`<b>${t('The table is full','الطاولة كاملة')}</b>${t('Take a dish off to swap it','شيل طبق عشان تبدله')}`);if(!calm())$('.table',p.el).animate([{transform:'none'},{transform:'rotate(-3deg)'},{transform:'rotate(3deg)'},{transform:'none'}],{duration:240});return}
  ids.push(id);wedges(p);sync(p);const i=ids.length-1;
  if(!calm()){const a=$(`[data-t="${id}"] .cut`,p.el).getBoundingClientRect(),pl=$(`[data-p="${i}"]`,p.el),b=$('.cut',pl).getBoundingClientRect();
    /* the plate itself travels from the menu to its place on the table */
    const x=e=>[e.left+e.width/2,e.top+e.height/2],A=x(a),B=x(b),fl=document.createElement('div'),s=a.width/b.width;fl.className='fly';fl.innerHTML=pl.innerHTML;document.body.append(fl);
    fl.animate([{transform:`translate(${A[0]}px,${A[1]}px) scale(${s})`},{transform:`translate(${(A[0]+B[0])/2}px,${Math.min(A[1],B[1])+ (Math.abs(A[1]-B[1])*.3)}px) scale(${(s+1)/2*1.12})`,offset:.5},{transform:`translate(${B[0]}px,${B[1]}px) scale(1)`}],{duration:340,easing:'cubic-bezier(.3,.7,.3,1)',fill:'forwards'});
    pl.firstChild.animate([{opacity:0},{opacity:0,offset:.96},{opacity:1}],{duration:340});$(`[data-w="${i}"]`,p.el).animate([{opacity:0},{opacity:0,offset:.6},{opacity:1}],{duration:380});
    setTimeout(()=>fl.remove(),345);
    if(ids.length===n)setTimeout(()=>{const h=$('.table .hub',p.el);h&&h.animate([{transform:'scale(1)'},{transform:'scale(1.16)'},{transform:'scale(1)'}],{duration:320,easing:EASE})},330)}}
function drop(i){const p=top(),f=D_(p.a.date),ids=f.by[f.kid];if(i<0||i>=ids.length)return;ids.splice(i,1);wedges(p);sync(p)}
function saveDay(){const p=top(),d=p.a.date,f=D_(d),ids=f.by[f.kid],n=WJ.need();
  if(ids.length<n)return sync(p,`<b>${t(n-ids.length===1?'Add 1 more dish':`Add ${n-ids.length} more dishes`,`أضف ${nDish(n-ids.length)} بعد`)}</b>${t('Then the day is ready','وبعدها اليوم جاهز')}`);
  if(!WJ.pick(d,f.kid,ids))return push('day',{date:d});delete draft[d];push('saved',{date:d},['choose','dishes','saved','welcome'])}

/* ---------- saved: the full table turns once and settles ---------- */
S.saved=p=>{const d=p.a.date,k=WJ.state.picks[d];if(!k)return'';const T=WJ.totals(k.meals),all=WJ.openDays(),o=all.find(x=>x>d)||all[0];
  return`<div class="moment"><div class="mid spin">${table(Math.round(Math.min(300,VH()*.4)),WJ.need(),k.kitchen,k.meals)}</div><h1>${t(`${dl(d)} is set`,`${dl(d)} جاهز`)}</h1><p>${kn(k.kitchen)}<br>${nDish(k.meals.length)}${t(', ','، ')}${kc(T.kcal)}</p>
  <div class="foot">${o?`<button class="cta lime" data-a="chain" data-v="${o}">${t('Choose','اختر')} ${dl(o)}</button>`:`<p style="margin:0 auto 8px">${t('Every day in your plan is chosen','كل أيام خطتك محددة')}</p>`}<button class="ghost" data-a="done">${t('Done','تم')}</button></div></div>`};
S.saved.after=(p,keep)=>{if(!keep&&!calm())spin($('.spin',p.el))};
/* the table turns; each plate turns back by the same amount, so food stays upright */
function spin(e){if(!e)return;const o={duration:900,easing:EASE,delay:160,fill:'backwards'},s=ar()?1:-1;$('.table',e).animate([{transform:`rotate(${s*180}deg)`},{transform:'none'}],o);$$('.pl,.hub',e).forEach(x=>x.animate([{transform:`rotate(${-s*180}deg)`},{transform:'none'}],o))}

/* ---------- sign-up: build the wheel ---------- */
const nextStart=()=>{const s=WJ.state,o=[];for(let d=WJ.firstEditable;o.length<14;d=WJ.add(d,1)){const w=new Date(d+'T12:00').getDay();if(w!==5&&w!==s.extraOff)o.push(d)}return o};
function build(){const s=WJ.state,n=s.mealsPerDay+s.snacksPerDay,D=Math.round(Math.max(100,Math.min(176,VH()*.27-60)));return`<div class="build">${table(D,n,null,[],{hub:s.plan||''})}</div>`}
S.signup=p=>{const s=WJ.state,k=p.a.step||1,ed=p.a.edit,ttl=[t('Your plan','خطتك'),t('Your days','أيامك'),t('Check it','راجعها')][k-1];
  const head=nav(ttl,`<span class="r" style="display:grid;place-items:center;color:#fff">${t(`Step ${k} of 3`,`${k} من 3`)}</span>`)+`<div class="steps" role="progressbar" aria-valuemin="1" aria-valuemax="3" aria-valuenow="${k}">${[1,2,3].map(i=>`<i class="${i<=k?'on':''}"></i>`).join('')}</div>`;
  const foot=(x,a,off)=>`<div class="foot1"><button class="cta${off?' off':''}" data-a="${a}">${x}</button></div>`,go=ed?t('Done','تم'):t('Continue','التالي');
  if(k===1)return head+`<div class="scroll" role="radiogroup"><p class="hint">${t('The number is your grams of protein, and of carbs','الرقم هو غرامات البروتين، ومثلها كارب')}</p>${WJ.plans.map((q,i)=>`<button class="opt${s.plan===q.id?' on':''}" role="radio" aria-checked="${s.plan===q.id}" data-a="plan" data-v="${q.id}"><span class="c"><i class="disc" style="width:${[58,70,82][i]}px;height:${[58,70,82][i]}px;font-size:${[22,27,32][i]}px">${q.id}</i></span><span><b>${t(q.en,q.ar)}</b><small>${gp(q.protein)}<br>${t(`${q.carbs} g carbs, ${q.fat} g fat`,`${q.carbs} غ كارب، ${q.fat} غ دهون`)}</small></span><span class="tk">${ico(TICK,16,3)}</span></button>`).join('')}</div>`+foot(s.plan?go:t('Pick a plan','اختر خطة'),ed?'back':'step2',!s.plan);
  const seg=(key,vals,lab)=>`<div class="seg">${vals.map(v=>`<button data-a="set" data-k="${key}" data-v="${v}" class="${s[key]===v?'on':''}" aria-pressed="${s[key]===v}">${lab(v)}</button>`).join('')}</div>`;
  if(k===2)return head+build()+`<div class="scroll">
    <div class="fld"><h3>${t('Meals a day','الوجبات في اليوم')}</h3>${seg('mealsPerDay',[1,2,3],v=>v)}</div>
    <div class="fld"><h3>${t('Snacks a day','السناك في اليوم')}</h3>${seg('snacksPerDay',[0,1,2],v=>v)}</div>
    <div class="fld"><h3>${t('Delivery days a week','أيام التوصيل في الأسبوع')}</h3>${seg('daysPerWeek',[5,6],v=>t(v+' days',v+' أيام'))}
      ${s.daysPerWeek===5?`<h3 style="margin-top:14px">${t('Your extra day off','يوم الراحة الإضافي')}</h3>${seg('extraOff',[6,0,1,2,3,4],wdName)}`:''}<p>${t('Friday is always off','الجمعة دايم إجازة')}</p></div>
    <div class="fld"><h3>${t('How long','المدة')}</h3>${seg('months',[1,2,3],months)}</div>
    <div class="fld"><h3>${t('First day','أول يوم')}</h3><div class="dates">${nextStart().map(d=>`<button data-a="set" data-k="start" data-v="${d}" class="${s.start===d?'on':''}" aria-pressed="${s.start===d}">${dt(d,{weekday:'short'})}<b>${+d.slice(8)}</b>${dt(d,{month:'short'})}</button>`).join('')}</div></div></div>`+foot(go,ed?'back':'step3');
  const off=[wdName(5)];if(s.extraOff!=null)off.push(wdName(s.extraOff));
  const line=(h,x,st)=>`<div class="rowlink"><span class="tx"><small>${h}</small><b>${x}</b></span><button class="chg" style="min-height:44px;padding:0 4px" data-a="edit" data-v="${st}" aria-label="${t('Change','تغيير')} ${h}">${t('Change','تغيير')}</button></div>`;
  return head+build()+`<div class="scroll" style="padding-top:4px">${line(t('Plan','الخطة'),planName(),1)}${line(t('Each day','كل يوم'),mix(),2)}${line(t('Delivery','التوصيل'),t(`${s.daysPerWeek} days a week, ${off.join(' and ')} off`,`${s.daysPerWeek} أيام في الأسبوع، بدون ${off.join(' و')}`),2)}${line(t('Length','المدة'),months(s.months),2)}${line(t('First to last day','من أول يوم لآخر يوم'),`${dl(s.start)} ${t('to','إلى')} ${dl(WJ.planEnd())}`,2)}<p class="hint" style="margin-top:14px">${t('Price shows here in the real app','السعر يظهر هنا في التطبيق')}</p></div>`+foot(t('Start my plan','ابدأ خطتي'),'subscribe')};
S.welcome=()=>`<div class="moment"><div class="mid spin">${bigWheel()}</div><h1>${t('Your plan is ready','خطتك جاهزة')}</h1><p>${t(`It starts ${dl(WJ.state.start)}. Now give the first day a kitchen`,`تبدأ ${dl(WJ.state.start)}. الحين اختر مطبخ لأول يوم`)}</p><div class="foot"><button class="cta lime" data-a="chain" data-v="${WJ.state.start}">${t('Choose','اختر')} ${dl(WJ.state.start)}</button><button class="ghost" data-a="done">${t('Go to home','روح للرئيسية')}</button></div></div>`;
S.welcome.after=(p,keep)=>{if(!keep&&!calm())spin($('.spin',p.el))};
function bigWheel(){const D=Math.round(Math.min(300,VH()*.4)),p=D/2,q=d=>`${p+p*Math.sin(d*Math.PI/180)} ${p-p*Math.cos(d*Math.PI/180)}`,six=[0,1,2,3,5,6].map(i=>WH[i]);
  return`<div class="table" style="width:${D}px;height:${D}px"><svg aria-hidden="true">${six.map((w,i)=>`<path d="M${p} ${p}L${q(i*60-30)}A${p} ${p} 0 0 1 ${q(i*60+30)}Z" fill="${w.color}" stroke="#312065" stroke-width="4"/>`).join('')}</svg>${six.map((w,i)=>`<div class="pl" style="left:${p+p*.66*Math.sin(i*Math.PI/3)}px;top:${p-p*.66*Math.cos(i*Math.PI/3)}px">${dish(w.f,p*.58,p*.5)}</div>`).join('')}<div class="hub lime" style="width:${D*.27}px;height:${D*.27}px;margin:${-D*.135}px;font-size:${D*.1}px">${WJ.state.plan}</div></div>`}

/* ---------- restaurants, kitchen, dish ---------- */
S.restaurants=()=>nav(t('12 restaurants','12 مطعم'))+`<div class="rts">${[...LOOK.map(l=>l[0]),0].map(i=>{const w=look(i);return`<button class="rt ${w.c}" data-a="kitchen" data-v="${i}" style="${vars(i)}"><span class="cl">${logo(i)}${w.f?dish(w.f,112,92):''}</span><b>${kn(i)}</b><small>${nMeal(WJ.kitchen(i).count)}</small></button>`}).join('')}</div>`;
S.kitchen=p=>{const k=WJ.kitchen(p.a.id),sub=WJ.state.view==='sub',o=sub&&WJ.openDays()[0];
  return nav(t('Restaurant','المطعم'))+`<div class="kh" style="${vars(k.id)}">${logo(k.id)}<div><h1>${kn(k.id)}</h1>${nMeal(k.count)}</div></div><div style="padding:16px">
  ${k.meals.length?`${!sub?`<button class="cta" data-a="signup" style="margin-bottom:16px">${t('Choose Your Plan','اختر خطتك')}</button>`:o?`<button class="cta" data-a="choosek" data-v="${k.id}" style="margin-bottom:16px">${t(`Choose it for ${dl(o)}`,`اختره ليوم ${dl(o)}`)}</button>`:''}
  <div class="tiles">${k.meals.map(m=>`<div class="tile"><button class="add" data-a="dish" data-v="${m.id}"><span class="pic">${dish(m.id,138,88)}</span><span><b>${dn(m)}</b><small>${kc(m.kcal)}</small></span></button></div>`).join('')}</div><p class="hint" style="margin-top:14px">${t(`${nDish(k.meals.length)} shown here. The full app has all ${k.count}`,`${nDish(k.meals.length)} هنا. التطبيق الكامل فيه ${k.count}`)}</p>`
  :`<h2>${t('Its dishes are in the full app','أطباقه في التطبيق الكامل')}</h2><p class="sub2" style="margin-bottom:20px">${t('This preview has no photos for this kitchen yet','هذي النسخة ما فيها صور لهذا المطبخ')}</p><button class="cta" data-a="back">${t('See the other restaurants','شوف باقي المطاعم')}</button>`}</div>`};
S.dish=p=>{const m=WJ.meal(p.a.id),k=ownerOf(m.id),g=v=>v==null?t('Not listed','غير مذكور'):`<span class="num">${v} ${t('g','غ')}</span>`,f=(v,x,s)=>`<div><b ${s?'style="font-size:15px;line-height:29px"':''}>${v}</b><span>${x}</span></div>`;
  return nav(t('Dish','الطبق'))+`<div class="stagep" style="${vars(k.id)}">${dish(m.id,Math.min(330,innerWidth-48),Math.min(VH()*.38,300)-36)}</div><div style="padding:18px 16px"><h2>${dn(m)}</h2>
  <div class="facts">${f(m.kcal,t('kcal','سعرة'))}${f(g(m.protein),t('protein','بروتين'))}${f(g(m.carbs),t('carbs','كارب'))}${f(g(m.fat),t('fat','دهون'),m.fat==null)}</div>
  <button class="rowlink" data-a="kitchen" data-v="${k.id}">${logo(k.id)}<span class="tx"><b>${kn(k.id)}</b><small>${nMeal(k.count)}</small></span>${chev()}</button></div>`};

/* ---------- subscription, profile ---------- */
S.subscription=()=>{const s=WJ.state;if(s.view!=='sub')return guestTab(t('No plan yet','ما عندك خطة للحين'),t('One plan covers all 12 kitchens','خطة وحدة تشمل كل الـ12 مطبخ'));
  const off=[wdName(5)];if(s.extraOff!=null)off.push(wdName(s.extraOff));const p=WJ.plan(s.plan),l=(h,x)=>`<div class="rowlink"><span class="tx"><small>${h}</small><b>${x}</b></span></div>`;
  return`<header class="tabhead"><h1>${planName()}</h1></header><div class="status" style="margin:0;padding-top:0">${ring()}<span style="flex:1"><b>${left()}</b>${t('Delivery days so far','أيام التوصيل لين الحين')}</span></div>
  <div style="padding:8px 16px 16px">${l(t('Target','الهدف'),t(`${p.protein} g protein, ${p.carbs} g carbs, ${p.fat} g fat`,`${p.protein} غ بروتين، ${p.carbs} غ كارب، ${p.fat} غ دهون`))}${l(t('Dates','التواريخ'),`${dl(s.start)} ${t('to','إلى')} ${dl(s.end)}`)}${l(t('Each day','كل يوم'),mix())}${l(t('No delivery on','ما في توصيل يوم'),off.join(t(' and ',' و')))}${s.area?l(t('Delivery area','منطقة التوصيل'),t(s.area.en,s.area.ar)):''}
  <button class="cta" style="margin-top:16px" data-tab="meals">${t('See My Meals','شوف وجباتي')}</button></div>`};
S.profile=()=>{const s=WJ.state;return`<header class="tabhead"><h1>${s.name?t(s.name,s.nameAr):t('Profile','حسابي')}</h1><p>${s.view==='sub'?planName():t('You are looking around as a guest','تتصفح كضيف')}</p></header><div class="sec" style="padding-top:24px">
  <div class="fld"><h3>${t('Language','اللغة')}</h3><div class="seg"><button lang="en" data-a="lang" data-v="en" class="${ar()?'':'on'}" aria-pressed="${!ar()}">English</button><button lang="ar" data-a="lang" data-v="ar" class="${ar()?'on':''}" aria-pressed="${ar()}">العربية</button></div></div>
  <div class="fld"><h3>${t('Try the prototype as','جرب النموذج كـ')}</h3><button class="rowlink" data-a="guest"><span class="tx"><b>${t('Start again as guest','ابدأ من جديد كضيف')}</b><small>${t('Clears what you chose','يمسح اللي اخترته')}</small></span>${chev()}</button><button class="rowlink" data-a="sub"><span class="tx"><b>${t('Open as Sara','افتح كسارة')}</b><small>${t('A subscriber part way through a plan','مشتركة في نص خطتها')}</small></span>${chev()}</button></div></div>`};

/* ---------- what taps do ---------- */
const A={back:()=>pop(),
  signup:v=>{if(v)WJ.state.plan=+v;push('signup',{step:1})},restaurants:()=>push('restaurants'),kitchen:v=>push('kitchen',{id:+v}),dish:v=>push('dish',{id:v}),day:v=>push('day',{date:v}),
  choose:v=>choose(v),choosek:v=>choose(WJ.openDays()[0],+v),usek:v=>useKitchen(+v),spin:v=>{const p=top();p.el.scrollTo({top:0,behavior:calm()?'auto':'smooth'});p.wheel.to(WH.findIndex(w=>w.id===+v))},
  swap:()=>{const p=top(),u=stack[stack.length-2];if(u&&u.name==='choose')pop();else push('choose',{date:p.a.date})},
  add,less:v=>{const f=D_(top().a.date);drop(f.by[f.kid].lastIndexOf(v))},save:saveDay,
  chain:v=>{if(!can(v))return push('day',{date:v});const f=D_(v);push(f.kid!=null?'dishes':'choose',{date:v},['saved','welcome'])},done:()=>popTo(p=>!['saved','welcome','signup'].includes(p.name)),
  plan:v=>{WJ.state.plan=+v;paint(top(),true)},step2:()=>{if(WJ.state.plan)push('signup',{step:2})},step3:()=>push('signup',{step:3}),edit:v=>push('signup',{step:+v,edit:1}),
  set:(v,e)=>{const s=WJ.state,k=e.dataset.k;s[k]=k==='start'?v:+v;if(k==='daysPerWeek')s.extraOff=s.daysPerWeek===5?(s.extraOff==null?6:s.extraOff):null;const o=nextStart();if(!o.includes(s.start))s.start=o[0];
    const p=top(),q=$('.dates',p.el),x=q.scrollLeft;paint(p,true);$('.dates',p.el).scrollLeft=x},
  subscribe:()=>{WJ.subscribe();stack[0].el.scrollTop=0;tell();push('welcome',{},['signup','restaurants','kitchen','dish']);if(stack[0].name!=='home'){const h=stack[0];h.el.remove();const n=make('home');n.el.classList.add('hid');stack[0]=n}},
  lang:v=>setLang(v),guest:()=>reset('guest'),sub:()=>reset('sub')};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a],[data-tab],[data-h]');if(!b||performance.now()<busy)return;
  if(b.dataset.tab)return tab(b.dataset.tab);if(b.dataset.h)return drop(+b.dataset.h);const f=A[b.dataset.a];f&&f(b.dataset.v,b)});
document.addEventListener('dragstart',e=>e.preventDefault());
let rz,lastH=innerHeight+'x'+innerWidth;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{const n=innerHeight+'x'+innerWidth;if(n!==lastH){lastH=n;stack.forEach(p=>paint(p,true))}},120)});

/* ---------- start ---------- */
document.documentElement.lang=lang;document.documentElement.dir=ar()?'rtl':'ltr';
const want=Q.get('screen')||'home',sub=WJ.state.view==='sub';
stack=[make(TABS.includes(want)?want:'home')];chrome();
const more=want==='signup'&&!sub?['signup',{step:1}]:want==='restaurants'?['restaurants',{}]:want==='choose'&&sub?['choose',{date:WJ.openDays()[0]}]:null;
if(more){const p=make(...more);stack[0].el.classList.add('hid');stack.push(p);chrome()}
tell();
})();
