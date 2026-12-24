/* The wheel. One number, pos, is the kitchen at the front (2.5 = halfway between two).
   The finger moves it one to one around the hub, a flick carries on, and a spring settles it on a kitchen. */
window.Wheel=function(stage,o){
  const {H,items,face,cap,rtl,calm}=o,N=items.length,STEP=60,dir=rtl?-1:1;
  const hubR=Math.max(116,Math.min(132,H*.345)),R=H-8,lg=Math.round(Math.max(56,Math.min(72,H*.19))),dishR=hubR+(R-6-lg-hubR)/2;
  const mod=(a,b)=>((a%b)+b)%b,rad=Math.PI/180;
  const pt=d=>`${(R*Math.sin(d*rad)).toFixed(2)} ${(-R*Math.cos(d*rad)).toFixed(2)}`;
  const hub=stage.querySelector('.hub-o'),dome=stage.querySelector('.dome'),capEl=dome.firstElementChild;
  stage.style.height=H+'px';
  dome.style.cssText=`width:${2*hubR}px;height:${2*hubR}px;margin-left:${-hubR}px;top:${H-hubR}px;padding:${Math.round(hubR*.2)}px 20px 0`;
  const slots=[0,1,2,3,4,5].map(s=>{const e=document.createElement('div');e.className='slot';
    e.innerHTML=`<svg width="${2*R}" height="${R}" viewBox="${-R} ${-R} ${2*R} ${R}" style="left:${-R}px;top:${-R}px"><path d="M0 0L${pt(-30)}A${R} ${R} 0 0 1 ${pt(30)}Z" stroke="#312065" stroke-width="4"/></svg><div></div>`;
    hub.append(e);return{e,s,k:null,p:e.querySelector('path'),b:e.lastChild}});
  let g=null,pos=o.index||0,vel=0,target=pos,raf=0,front=null,last=0;
  function draw(){
    for(const q of slots){const k=q.s+6*Math.round((pos-q.s)/6);
      if(k!==q.k){q.k=k;const it=items[mod(k,N)];q.p.dataset.k=k;q.p.setAttribute('fill',it.color);
        q.b.innerHTML=face(it,{lg,top:-(R-6),dishR,w:Math.min(192,H*.5),h:Math.min(150,R-6-lg-hubR-4)})}
      const a=dir*(k-pos)*STEP;q.e.style.transform=`rotate(${a.toFixed(3)}deg)`;q.e.style.visibility=Math.abs(a)>128?'hidden':'visible'}
    label();
  }
  function label(){
    /* under the finger: the kitchen in front. on its way: the kitchen it is going to, so a quick tap never gets the wrong one */
    const f=mod(Math.round(g&&g.on?pos:target),N);if(f!==front){front=f;capEl.innerHTML=cap(items[f]);o.onFront&&o.onFront(items[f],f)}
  }
  function spring(now){
    let dt=Math.min(.04,(now-last)/1000||.016);last=now;
    for(let n=0;n<4;n++){const h=dt/4;vel+=(-150*(pos-target)-22*vel)*h;pos+=vel*h}
    if(Math.abs(pos-target)<.0015&&Math.abs(vel)<.02){pos=target;vel=0;raf=0;draw();return}
    draw();raf=requestAnimationFrame(spring);
  }
  function settle(t){target=t;cancelAnimationFrame(raf);if(calm()){pos=t;vel=0;raf=0;draw();return}last=performance.now();label();raf=requestAnimationFrame(spring)}
  const api={step:d=>settle(Math.round(target)+d),
    to:i=>{const c=Math.round(target);let d=mod(i-c,N);if(d>N/2)d-=N;settle(c+d)},get index(){return mod(Math.round(target),N)},redraw(){front=null;for(const q of slots)q.k=null;draw()},
    stop(){cancelAnimationFrame(raf)}};
  /* touch */
  stage.addEventListener('pointerdown',e=>{if(e.target.closest('.turn')||e.button>0||g)return;
    const moving=!!raf&&Math.abs(vel)>.35;cancelAnimationFrame(raf);raf=0;vel=0;
    g={id:e.pointerId,x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,on:false,moving,k:e.target.dataset?e.target.dataset.k:null,log:[]}});
  stage.addEventListener('pointermove',e=>{if(!g||e.pointerId!==g.id)return;
    if(!g.on){const dx=Math.abs(e.clientX-g.sx),dy=Math.abs(e.clientY-g.sy);if(Math.max(dx,dy)<6)return;
      if(dy>dx&&e.pointerType!=='mouse')return;          /* vertical belongs to the page */
      g.on=true;g.x=e.clientX;g.y=e.clientY;try{stage.setPointerCapture(e.pointerId)}catch(_){}
      stage.style.cursor='grabbing';return}
    const b=stage.getBoundingClientRect(),cx=b.left+b.width/2,cy=b.top+H,rx=g.x-cx,ry=g.y-cy,r=Math.hypot(rx,ry)||1;
    /* the part of the movement that goes around the hub, so the plate stays under the finger */
    const t=((e.clientX-g.x)*-ry+(e.clientY-g.y)*rx)/r,deg=t/Math.max(r,hubR)/rad;
    pos-=dir*deg/STEP;g.x=e.clientX;g.y=e.clientY;
    g.log.push([e.timeStamp,pos]);while(g.log.length>2&&e.timeStamp-g.log[0][0]>90)g.log.shift();
    if(!g.f)g.f=requestAnimationFrame(()=>{if(g)g.f=0;draw()})});
  const end=(e,cancel)=>{if(!g||e.pointerId!==g.id)return;const q=g;g=null;stage.style.cursor='';
    if(!q.on){if(!cancel&&!q.moving&&Math.hypot(e.clientX-q.sx,e.clientY-q.sy)<10){
        const k=q.k!=null?+q.k:Math.round(pos);
        if(k===Math.round(pos)){settle(k);o.onTap&&o.onTap(items[mod(k,N)])}else settle(k)}
      else settle(Math.round(pos));return}
    const a=q.log[0],z=q.log[q.log.length-1];let v=0;
    if(a&&z&&z[0]>a[0]&&e.timeStamp-z[0]<60)v=(z[1]-a[1])/((z[0]-a[0])/1000);
    vel=calm()?0:Math.max(-14,Math.min(14,v));
    let to=Math.round(pos+Math.max(-3,Math.min(3,v*.16)));settle(to)};
  stage.addEventListener('pointerup',e=>end(e));stage.addEventListener('pointercancel',e=>end(e,true));
  stage.addEventListener('scroll',()=>{stage.scrollTop=stage.scrollLeft=0});
  stage.addEventListener('keydown',e=>{if(e.target!==stage)return;const d={ArrowRight:dir,ArrowLeft:-dir}[e.key];
    if(d){e.preventDefault();api.step(d)}else if(e.key==='Enter'){e.preventDefault();o.onTap&&o.onTap(items[api.index])}});
  stage.querySelector('.fwd').onclick=()=>api.step(1);stage.querySelector('.prev').onclick=()=>api.step(-1);
  if(o.arrive&&!calm()){const t=pos;pos=t-1;draw();setTimeout(()=>{if(!g&&target===t&&stage.isConnected)settle(t)},380)}else draw();
  return api;
};
