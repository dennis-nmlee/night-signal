// Night Signal • hands-on tasks for the cab and the streets
(() => {
'use strict';
const seq = (n,f) => Array.from({length:n},(_,i)=>f(i)).join('');
const clamp = (x,a,b) => Math.min(b,Math.max(a,x));
const calm = () => document.body.classList.contains('calm') || matchMedia('(prefers-reduced-motion: reduce)').matches;
const rand = seed => () => ((seed = Math.imul(seed,1664525)+1013904223 >>> 0) / 4294967296);
const gradient = (id,colors,vertical=true) => '<linearGradient id="'+id+'" x2="'+(vertical?0:1)+'" y2="'+(vertical?1:0)+'">'+colors.map((v,i)=>'<stop offset="'+(i/(colors.length-1))+'" stop-color="'+v+'"/>').join('')+'</linearGradient>';
const setText=(el,val)=>{if(el.textContent!==val)el.textContent=val};
const halo = (id,color) => '<radialGradient id="'+id+'"><stop stop-color="'+color+'"/><stop offset="1" stop-color="'+color+'" stop-opacity="0"/></radialGradient>';

// The wheels carry a fixed point in world space. The overhead wire and shopfronts
// move with the camera, while the stop line and track share the tram’s scale.
function street(depot) {
 const r=rand(depot?92:370);
 const flats=seq(22,i=>{
   const y=Math.round(r()*60), roof=i%5===0;
   const windows=['','',''];
   for(let j=0;j<45;j++){
     const lit=r()<.34,bright=r()>.5;
     windows[lit?(bright?2:1):0]+='M'+(3+7*(j%5))+' '+(4+10*Math.floor(j/5))+'h4v6h-4z';
   }
   return '<g transform="translate('+i*39+' '+y+')"><rect width="38" height="154" fill="'+['#172b33','#2b434a','#3b4649'][i%3]+'"/>'+
     (roof?'<path d="M6 0v-8h22V0m-3-8v-12" stroke="#203539" stroke-width="2" fill="#234048"/>':'')+
     windows.map((path,j)=>'<path d="'+path+'" fill="'+['#111e27','#a57649','#e9a856'][j]+'"/>').join('')+'</g>';
 });
 const near=seq(8,i=>{
   const y=Math.round(66+r()*32),h=154-y;
   return '<g transform="translate('+i*110+' '+y+')"><rect width="110" height="'+h+'" fill="'+(i%2?'#3d3732':'#382f2d')+'"/><path d="M5 0h100v'+h+'H5z" fill="#132529"/>'+
    seq(12,j=>'<rect x="'+(7+16*(j%6))+'" y="'+(4+16*Math.floor(j/6))+'" width="12" height="12" fill="'+(r()<.65?'url(#mc-gilt)':'#233a3b')+'"/>')+
    '<rect x="-2" width="114" y="'+(h-35)+'" height="5" fill="#172026"/><path fill="url(#mc-glass)" d="M4 '+(h-28)+'h100v26H4z"/>'+
    seq(7,j=>'<path stroke="#302928" stroke-width="3" d="M'+(7+j*15)+' '+(h-30)+'v30"/>')+
    '<path d="M2 '+(h-42)+'h106l4 12H-2z" fill="'+(depot?'#3b4851':i%2?'#6d312e':'#194540')+'"/><path d="M1 '+(h-31)+'h108" stroke="#efb46b" stroke-width="1.6"/>'+
    (i%2===0?'<rect x="6" y="-11" width="16" height="47" rx="2" fill="#752a25" stroke="#d88846"/><text x="14" y="2" text-anchor="middle" fill="#ffdc8a" font-size="12" font-weight="bold">'+(depot?'車':i%4?'茶':'金')+'<tspan x="14" dy="15">'+(depot?'廠':i%4?'樓':'行')+'</tspan></text>':'')+
    '<path d="M104 '+h+'v-77h-15" fill="none" stroke="#172124" stroke-width="3"/><circle cx="89" cy="'+(h-76)+'" r="32" fill="url(#mc-amber)"/><rect x="83" width="13" height="3" y="'+(h-77)+'" fill="#ffebaf"/></g>';
 });
 return `<svg class="mc-view" aria-hidden="true" viewBox="0 0 420 213"><defs>
 ${gradient('mc-haze',['#162634','#597782','#bc915e'])}
 ${gradient('mc-road',['#574537','#1a2e32','#0c2029'])}
 ${gradient('mc-gilt',['#b76a2a','#eca751','#ffeaaf','#d77a3e'])}
 ${gradient('mc-glass',['#da8b42','#81502a','#352823'])}
 ${gradient('mc-tram',['#1e5047','#0c3534','#286057'])}
 ${halo('mc-amber','#ffb64b')}${halo('mc-ruby','#ff5338')}
 <pattern id="mc-city" width="858" height="199" patternUnits="userSpaceOnUse">${flats}</pattern>
 <pattern id="mc-shops" width="880" height="159" patternUnits="userSpaceOnUse">${near}</pattern>
 <pattern id="mc-refl" width="220" height="215" patternUnits="userSpaceOnUse">${seq(86,i=>'<rect x="'+Math.round(r()*220)+'" width="'+Math.round(1+r()*24)+'" y="'+Math.round(156+r()*56)+'" height="1" fill="'+(i%2?'#f2bb6b':'#addbd6')+'" opacity="'+(.05+r()*.4).toFixed(2)+'"/>')}</pattern>
 </defs>
 <rect width="420" height="175" fill="url(#mc-haze)"/>
 <rect class="mc-sky" x="-860" width="1750" height="146" fill="url(#mc-city)" opacity=".77"/>
 <rect class="mc-shops" x="-880" width="1760" height="156" fill="url(#mc-shops)"/>
 <path d="M0 154H420V213H0z" fill="url(#mc-road)"/>
 <rect class="mc-puddles" x="-220" y="155" width="660" height="58" fill="url(#mc-refl)"/>
 <path d="M0 62H420 M0 23Q143 67 420 43 M0 48Q221 60 420 15" fill="none" stroke="#07181b" stroke-width="1.8"/>
 <path d="M0 175H420 M0 184H420" stroke="#818988" stroke-width="2"/>
 <path d="M0 178H420 M0 187H420" stroke="#07181b" stroke-width="3"/>
 <g class="mc-marker"><rect y="162" width="64" height="32" fill="#92f6bf" opacity=".54"/>
 <path d="M0 166v28h64v-28" stroke="#cbffdf" stroke-width="2" fill="none"/>
 <path d="M73 155v-78" stroke="#182827" stroke-width="5"/><rect x="62" y="57" width="22" height="41" rx="5" fill="#121618" stroke="#717776"/>
 <circle cx="73" cy="68" r="31" fill="url(#mc-ruby)"/><circle cx="73" cy="68" r="7" fill="#ff685b"/><circle cx="73" cy="87" r="7" fill="#2e3328"/>
 <path d="M60 157h24" stroke="#10161f" stroke-width="6"/></g>
 <g class="mc-car">
 <ellipse cx="65" cy="176" rx="78" ry="5" fill="#07151b" opacity=".8"/>
 ${[23,34,88,99].map(x=>'<circle cx="'+x+'" cy="169" r="7" fill="#0a0d12" stroke="#747273"/><circle cx="'+x+'" cy="169" r="2.6" fill="#654e3f"/>').join('')}
 <path d="M74 104L39 62h8M71 102L48 62" stroke="#141b1c" fill="none" stroke-width="2.3"/>
 <path d="M4 170v-66q0-7 9-7h97q10 0 10 7v66z" fill="url(#mc-tram)" stroke="#142624" stroke-width="2"/>
 <path d="M1 104q0-8 11-8h100q10 0 10 8z" fill="#e1cca3" stroke="#35281c"/>
 <g fill="url(#mc-gilt)" stroke="#382923" stroke-width="1">
 ${seq(18,i=>'<rect x="'+(8+(i%9)*12)+'" y="'+(i<9?107:134)+'" width="10" height="15" rx="1"/>')}</g>
 <path stroke="#391f17" stroke-width="3" fill="none" d="M1 125h121M1 152h121M4 168h116"/>
 <path stroke="#deae72" d="M1 124h121M1 151h121M4 166h116"/>
 <rect x="10" y="134" width="18" height="30" fill="#112f2d" stroke="#d8a762"/><path d="M19 134v30" stroke="#d8a762"/>
 <text x="94" y="165" fill="#ffda95" font-size="13" font-weight="bold">37</text>
 <circle cx="119" cy="157" r="24" fill="url(#mc-amber)"/><circle cx="119" cy="157" r="3" fill="#fff1c1"/>
 <path d="M113 183h14l-7 10z" fill="#fff5d6"/></g></svg>`;
}
Cab.add('brake',{
 '1c':{title:'The red light',aim:'Roll forward. Hold the brake when the gold pin reaches the green strip. Stop before the light.',hint:'The pin predicts where you’ll stop. Hold the brake until the speed hits zero. Release to creep forward if you stop short.'},
 '8c':{title:'Into the depot',aim:'The rails are wet. Hold the brake as soon as the gold pin reaches the smaller green strip.',hint:'The pin shows where you’d stop if you braked now. Keep holding until you stop. Release to roll a little farther.'}
},function(ctx) {
 const late=ctx.key==='8c', el=ctx.el, $=s=>el.querySelector('.mc-'+s);
 const length=late?76:62, margin=late?2.1:3.8, speed=late?6.35:5.45, decel=late?1.45:1.73;
 const max=length+margin*2, scale=32/margin;
 el.innerHTML=`<div class="mc-station">${street(late)}
  <div class="mc-data"><span><b class="mc-speed"></b> km/h</span><span class="mc-distance"></span></div>
  <div class="mc-gauge"><span style="left:${(length-margin)*100/max}%;width:${2*margin*100/max}%"></span><i></i></div>
  <div class="mc-meta"><span>Predicted stop</span><span>Stop here</span></div></div>
  <button type="button" class="mc-brake">Roll forward</button>`;
 const car=$('car'), marker=$('marker'), sky=$('sky'), shops=$('shops'), wet=$('puddles'), pin=$('gauge i'), btn=$('brake'), sp=$('speed'), dist=$('distance');
 let d=ctx.saved?.d??length, v=ctx.saved?.v??speed, tries=ctx.saved?.tries||0;
 let running=false, braking=false, done=false, frame=0,last=0,sinceSave=0;
 const save=()=>ctx.save({d,v,tries});
 function paint(){
   const pos=length-d;
   const front=129+pos*109/length, pan=pos*scale-(front-129);
   car.setAttribute('transform','translate('+(front-120)+' 0)');
   marker.setAttribute('transform','translate('+(front+d*scale-32)+' 0)');
   if(!calm()){
     sky.setAttribute('transform','translate('+((-pan*.32)%858)+' 0)');
     shops.setAttribute('transform','translate('+(-(pan%880))+' 0)');
     wet.setAttribute('transform','translate('+(-(pan%220))+' 0)');
   }
   const stop=d-v*v/(2*decel);
   pin.style.left=clamp((length-stop)*100/max,0,99)+'%';
   const cue=Math.abs(stop)<=margin;
   setText(sp,(v*3.6).toFixed(1));
   setText(dist,done?'Stopped':Math.abs(d)<.5?'At the mark':Math.round(Math.abs(d))+' m '+(d<0?'past centre':'to centre'));
   if((btn.dataset.cue==='now')!==cue||!btn.dataset.cue)btn.dataset.cue=cue?'now':'wait';
   if((btn.dataset.press==='yes')!==braking||!btn.dataset.press)btn.dataset.press=braking?'yes':'no';
   setText(btn,done?'Stopped':!running?(d<length?'Resume':tries?'Try again':'Roll forward'):
      braking?(v===0?'Let go to roll':'Keep holding'):cue?'Brake now · hold':stop<0?'Too far':'Hold to brake');
 }
 function finish(){
   if(done)return;
   running=false;done=true;braking=false;v=0;
   cancelAnimationFrame(frame);paint();btn.disabled=true;
   ctx.win(late?'You eased 37 into the depot.':'You stopped at the light with all twelve tarts intact.');
 }
 function loop(now){
   if(done||!running||!ctx.alive())return;
   const dt=last===0?0:Math.min((now-last)*.001,.115);
   last=now;
   if(ctx.paused()){
     braking=false;running=false;last=0;save();paint();return;
   }
   const before=v;
   v=clamp(v+(braking?-decel:1.14)*dt,0,speed/(1+.18*Math.min(4,tries)));
   d-=.5*(v+before)*dt;
   if(d < -margin){
     tries++;running=false;braking=false;d=length;v=speed/(1+.18*Math.min(4,tries));last=0;
     ctx.miss('Past the mark. Try again at a slower speed and brake a little earlier.');
     save();paint();return;
   }
   if(v===0&&braking){
     if(d<=margin){finish();return}
     if(before>0)ctx.say('A little short. Let go, then brake again when the pin reaches green.');
   }
   paint();sinceSave+=dt;if(sinceSave>.6){save();sinceSave=0}
   frame=requestAnimationFrame(loop);
 }
 const down=()=>{
   if(done||ctx.paused())return;
   if(!running){
     running=true;last=0;ctx.fx('run');ctx.say('Watch the gold pin. The tram takes a few seconds to stop.');
     frame=requestAnimationFrame(loop);
   } else {braking=true;ctx.fx('tap')}
   save();paint();
 };
 const up=()=>{if(!done&&braking){braking=false;save();paint()}};
 let lastTouch=-1e4;
 btn.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0)return;
   e.preventDefault();lastTouch=performance.now();
   btn.setPointerCapture(e.pointerId);down();
 };
 btn.onpointerup=btn.onpointercancel=btn.onlostpointercapture=()=>{lastTouch=performance.now();up()};
 btn.oncontextmenu=e=>e.preventDefault();
 btn.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)down()}};
 btn.onkeyup=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();up()}};
 btn.onblur=up;
 btn.onclick=e=>{if(!e.detail&&performance.now()-lastTouch>850)braking?up():down()};
 paint();
 return {solve(){d=0;finish()},destroy(){done=true;cancelAnimationFrame(frame)}};
});

// Rain on the outside mirror. Save the wiped cells, never image data.
Cab.add('wipe',{
 '1d':{title:'Rain on the mirror',aim:'Rub the wet glass to see who’s behind you. Clear enough to fill the bar.',hint:'Sweep all the way across the glass, then work down in rows. Taps also clear the rain.'}
},function(ctx){
 const el=ctx.el,W=840,H=468,R=54,nx=70,ny=39;
 el.innerHTML=`<div class="mc-mirror"><img src="${ctx.pic('n13')}" alt="The Bank stop in the rear-view mirror" draggable="false"><canvas class="mc-pane" width="${W}" height="${H}" role="button" tabindex="0" aria-label="Wipe the mirror. Rub the glass or press space for each sweep."></canvas></div>
 <div class="mc-wipe-info"><span>Clear view</span><progress max="100"></progress><b></b></div>`;
 const canvas=el.querySelector('canvas'), c=canvas.getContext('2d');
 const meter=el.querySelector('progress'),pct=el.querySelector('.mc-wipe-info b');
 const grid=new Set(ctx.saved?.cells||[]);
 const goal=nx*ny*.74;
 let done=false, touch=null, prev=null, lastTick=0, lastSave=0;
 function mist(){
   const r=rand(2035),g=c.createLinearGradient(0,0,0,H);
   g.addColorStop(0,'#8c9ea5');g.addColorStop(.55,'#4c696d');g.addColorStop(1,'#273f45');
   c.globalAlpha=.91;c.fillStyle=g;c.fillRect(0,0,W,H);
   for(let i=0;i<64;i++){
     const x=r()*W,y=r()*H,t=r()**2*80+8;
     const b=c.createRadialGradient(x,y,t*.15,x,y,t);
     b.addColorStop(0,i%3?'#eaffff':'#ffe6ab');b.addColorStop(1,'#d6ede700');
     c.globalAlpha=.08+r()*.22;c.fillStyle=b;c.fillRect(x-t,y-t,t*2,t*2);
   }
   for(let i=0;i<1850;i++){
     const x=r()*W,y=r()*H,t=.8+Math.pow(r(),6)*9,tall=1+r()*.65;
     c.globalAlpha=.15+r()*.6;
     c.save();c.translate(x,y);c.scale(1,tall);
     if(t>6){
       c.fillStyle='rgba(222,246,248,.24)';c.fillRect(-t*.22,-r()*70,t*.42,18);
     }
     c.beginPath();c.arc(0,0,t,0,Math.PI*2);
     const drop=c.createLinearGradient(0,-t,0,t);
     drop.addColorStop(0,'#243943');drop.addColorStop(.58,'#456062');drop.addColorStop(1,'#ddffff');
     c.fillStyle=drop;c.fill();
     c.beginPath();c.arc(-t*.24,-t*.48,t*.23,0,Math.PI*2);
     c.fillStyle=i%2?'#ffffeb':'#fff5d7';c.fill();c.restore();
   }
   c.globalAlpha=1;c.globalCompositeOperation='destination-out';c.fillStyle='#000';
   for(const k of grid){
     c.beginPath();c.arc((k%nx+.5)*12,(Math.floor(k/nx)+.5)*12,10,0,Math.PI*2);c.fill();
   }
 }
 function progress(){
   meter.value=done?100:Math.min(99,Math.floor(grid.size*100/goal));
   pct.textContent=meter.value+'%';
 }
 function finish(){
   if(done)return;
   done=true;touch=null;c.clearRect(0,0,W,H);canvas.tabIndex=-1;canvas.style.touchAction='auto';progress();
   ctx.win('It’s May waving. The others are right behind her.');
 }
 const save=()=>{if(!done)ctx.save({cells:Array.from(grid)})};
 function paint(x,y){
   c.beginPath();c.arc(x,y,R,0,Math.PI*2);c.fill();
   const col=Math.floor(x/12),row=Math.floor(y/12);
   for(let j=Math.max(0,row-5);j<=Math.min(ny-1,row+5);j++){
     for(let i=Math.max(0,col-5);i<=Math.min(nx-1,col+5);i++){
       if(((i+.5)*12-x)**2+((j+.5)*12-y)**2<R*R)grid.add(j*nx+i);
     }
   }
 }
 function stroke(x,y){
   if(done||ctx.paused())return;
   const a=prev||[x,y],n=Math.max(1,Math.ceil(Math.hypot(x-a[0],y-a[1])/12));
   for(let i=1;i<=n;i++)paint(a[0]+(x-a[0])*i/n,a[1]+(y-a[1])*i/n);
   prev=[x,y];
   const now=performance.now();
   if(now-lastTick>315){ctx.fx('tap');lastTick=now}
   if(now-lastSave>260){save();lastSave=now}
   progress();if(grid.size>=goal)finish();
 }
 function point(e){
   const b=canvas.getBoundingClientRect();
   stroke(clamp((e.clientX-b.left)*W/b.width,0,W),clamp((e.clientY-b.top)*H/b.height,0,H));
 }
 canvas.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0||done||ctx.paused())return;
   e.preventDefault();touch=e.pointerId;canvas.setPointerCapture(touch);prev=null;point(e);save();
 };
 canvas.onpointermove=e=>{if(touch===e.pointerId)point(e)};
 canvas.onpointerup=canvas.onlostpointercapture=canvas.onpointercancel=e=>{
   if(touch===e.pointerId){touch=null;prev=null;save()}
 };
 function sweep(){
   if(done||ctx.paused())return;
   let best=0,score=-1;
   for(let row=0;row<5;row++){
     let left=0;
     for(let j=row*8*nx;j<Math.min(ny,(row+1)*8)*nx;j++)if(!grid.has(j))left++;
     if(left>score){score=left;best=row}
   }
   const y=best*96+46;
   prev=[0,y];stroke(W,y);prev=null;save();
 }
 canvas.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();sweep()}};
 canvas.onclick=e=>{if(!e.detail&&performance.now()-lastTick>850)sweep()};
 mist();progress();
 return {solve:finish,destroy(){done=true}};
});

function gong(i){
 const hue=[['#f6d48c','#945a21'],['#e3ffff','#4d7d78'],['#ffc3a3','#ae5540'],['#e5e4ff','#756e94']][i];
 return `<svg viewBox="0 0 100 116" aria-hidden="true"><defs>
 <radialGradient id="mc-dome${i}" cx=".33" cy=".2" r=".79"><stop stop-color="#fffdeb"/><stop offset=".13" stop-color="${hue[0]}"/><stop offset=".39" stop-color="${hue[1]}"/><stop offset=".81" stop-color="#372f2b"/><stop offset=".96" stop-color="${hue[1]}"/><stop offset="1" stop-color="${hue[0]}"/></radialGradient>
 ${gradient('mc-rim'+i,['#211918',hue[0],hue[1],'#2a2822',hue[0]],false)}
 </defs>
 <circle class="mc-lamp" cx="50" cy="11" r="7"/>
 <ellipse cx="50" cy="71" rx="47" ry="43" fill="#051012"/>
 <circle cx="50" cy="66" r="45" fill="url(#mc-rim${i})" stroke="#110c0c" stroke-width="2"/>
 <circle cx="50" cy="66" r="39" fill="url(#mc-dome${i})" stroke="#352d28" stroke-width="2"/>
 <circle cx="50" cy="66" r="34" stroke="${hue[0]}" stroke-opacity=".45" fill="none"/>
 <path d="M23 50Q34 30 59 36" stroke="#fffadc" opacity=".67" stroke-width="3" stroke-linecap="round" fill="none"/>
 <circle cx="50" cy="67" r="9" fill="url(#mc-rim${i})" stroke="#342319"/>
 <path d="M45 72l10-10" stroke="#2b211a" stroke-width="2.6"/></svg>`;
}
Cab.add('bells',{
 '2b':{title:'Call the studio',aim:'Play Kit’s call sign. Tap the bells in the same order as the lights.',hint:'Say each number as it lights up. Replay as often as you like. A wrong tap keeps the right ones.'},
 '6b':{title:'Ring the garage',aim:'Call Bo on the workshop line. Watch the lights, then tap the same bells in order.',hint:'Listen for two short groups. Press replay to hear the whole call again. Your good taps stay lit.'}
},function(ctx){
 const el=ctx.el,garage=ctx.key==='6b',order=garage?[3,1,4,1,2,3,2]:[1,3,2,4,2];
 el.innerHTML=`<div class="mc-panel">
 <div class="mc-plate">${garage?'GARAGE · 夜班':'STUDIO · 電台'}</div>
 <div class="mc-seq">${seq(order.length,()=>'<span></span>')}</div>
 <div class="mc-rack">${seq(4,i=>'<button type="button" class="mc-bell" data-bell="'+(i+1)+'" aria-label="Bell '+(i+1)+'">'+gong(i)+'<b>'+(i+1)+'</b></button>')}</div></div>
 <button type="button" class="mc-play">Play call</button>`;
 const buttons=[...el.querySelectorAll('.mc-bell')], slots=[...el.querySelectorAll('.mc-seq span')],play=el.querySelector('.mc-play');
 const s={count:ctx.saved?.count||0,heard:!!ctx.saved?.heard};
 let stage='idle',frame=0,prev=0,ms=0,index=-1,flash=0;
 function sync(){
   slots.forEach((a,i)=>{
     const lit=stage==='playing'&&i===index;
     a.textContent=i<s.count||lit?order[i]:'·';
     a.className=lit?'mc-listen':i<s.count?'mc-entered':'';
   });
   buttons.forEach(b=>b.disabled=!s.heard||stage!=='idle');
   play.disabled=stage==='done';
   play.textContent=stage==='done'?'Call sent':stage==='playing'?'Start over':s.heard?'Replay call':'Play call';
 }
 function light(n){
   buttons.forEach((b,i)=>b.classList.toggle('mc-lit',n===i+1));
 }
 function clear(){light(0);clearTimeout(flash);cancelAnimationFrame(frame)}
 function tick(now){
   if(!ctx.alive()||stage!=='playing')return;
   const step=prev?Math.min(120,now-prev):0;prev=now;
   if(!ctx.paused()){
     ms+=step;
     if(index<0||ms>=(garage&&index===2?1180:790)){
       ms=0;index++;
       if(index===order.length){
         stage='idle';s.heard=true;ctx.save(s);light(0);sync();
         ctx.say(s.count?'Continue from the next empty spot.':'Your turn. Tap the bells in order.');return;
       }
       const n=order[index];light(n);ctx.fx('chime'+(n-1));sync();
     } else if(ms>540)light(0);
   }
   frame=requestAnimationFrame(tick);
 }
 play.onclick=()=>{
   if(stage==='done'||ctx.paused())return;
   clear();stage='playing';prev=0;ms=0;index=-1;sync();
   ctx.say('Watch the lamps above the bells.');frame=requestAnimationFrame(tick);
 };
 function finish(){
   if(stage==='done')return;
   clear();stage='done';s.heard=true;s.count=order.length;sync();
   buttons.forEach(b=>b.classList.add('mc-lit'));
   ctx.win(garage?'Bo answered your call.':'You got through to Kit’s studio.');
 }
 buttons.forEach((b,i)=>b.onclick=()=>{
   if(ctx.paused()||!s.heard||stage!=='idle')return;
   light(i+1);clearTimeout(flash);flash=setTimeout(()=>light(0),300);
   if(order[s.count]!==i+1){
     ctx.miss('That’s a different bell. Replay the call and pick up at number '+(s.count+1)+'.');return;
   }
   ctx.fx('chime'+i);s.count++;sync();
   if(s.count===order.length)finish();
   else{ctx.save(s);ctx.say(s.count+' of '+order.length+' in place.')}
 });
 sync();
 return {solve:finish,destroy(){stage='done';clear()}};
});

// Traffic flows independently in each lane. Each tap moves from one refuge to
// the next. The signal allows time to cross before the next vehicle arrives.
const vehicles=['#b83f30','#ce9342','#a9ccbe','#1f8275'];
function laneArt(i,onFoot){
 const long=!onFoot&&(i===1||i===3);
 const width=long?80:52;
 const x=width/2,body=vehicles[i];
 return `<g class="mc-lane" transform="translate(0 ${55+64*i})">
   <rect y="-20" width="420" height="40" fill="url(#mc-lane)"/>
   <path d="M0 -21h420M0 21h420" stroke="#8b8f7d" stroke-width="1"/>
   <path d="M0 -16h420M0 16h420" stroke="#e1a850" stroke-dasharray="15 12" opacity=".75"/>
   <g transform="scale(${i%2?-1:1} 1) translate(${i%2?-420:0} 0)">
   <path d="M16 0h21l-7-6m7 6l-7 6" stroke="#cbdad9" stroke-width="3" fill="none" opacity=".5"/>
   ${seq(3,j=>`<g class="mc-traffic" data-offset="${j-1}">
     <path d="M${x-8} -8l87 -21v21L${x} 2zM${x-8} 8l87 21V8L${x} -2z" fill="url(#mc-lights)"/>
     <rect x="${-x-2}" y="-13" width="${width+6}" height="28" rx="8" fill="#090e10" opacity=".8"/>
     <rect x="${-x}" y="-12" width="${width}" height="24" rx="6" fill="${body}" stroke="#1d1b18"/>
     <path d="M${-x+1} -11h${width-4}M${-x+1} 11h${width-4}" stroke="#f8e6c8" opacity=".6"/>
     <rect x="${-x+6}" y="-10" width="${width-15}" height="20" rx="4" fill="#132a31"/>
     <rect x="${-x+12}" y="-9" width="${width-28}" height="18" rx="3" fill="${long?body:'#dcdbcd'}"/>
     ${long?'<path d="M-20 -6h34v12h-34z" fill="#e2dcc4" opacity=".5"/>':'<rect x="-5" y="-6" width="5" height="12" fill="#ffc35d" stroke="#392916"/>'}
     <path d="M${x-3} -10v6m0 8v6" stroke="#fffbbd" stroke-width="3"/><path d="M${-x+1} -11v6m0 10v6" stroke="#ff7755" stroke-width="3"/>
   </g>`)}
   </g></g>`;
}
function streetMap(onFoot,lanes){
 const H=lanes*64+45;
 return `<svg class="mc-view" viewBox="0 0 420 ${H}" aria-hidden="true">
 <defs>${gradient('mc-lane',['#172124','#30464c','#213639','#142022'])}
 ${gradient('mc-lights',['#fff2ae88','#fff2ae00'],false)}
 ${gradient('mc-slate',['#273332','#162422','#273838'],false)}
 ${halo('mc-roadlamp','#fcca68')}</defs>
 <rect fill="url(#mc-slate)" width="420" height="${H}"/>
 ${seq(lanes+1,i=>`<g transform="translate(0 ${23+i*64})">
  <path d="M0 0h420" stroke="#51615c" stroke-width="19" stroke-dasharray="17 1"/>
  <path d="M0 0h171M249 0h171" stroke="#9b9380" stroke-width="12" opacity=".19"/>
  ${[58,325].map((x,j)=>`<g transform="translate(${x} 0)">
  <rect x="-22" y="-9" rx="7" width="44" height="18" fill="#182720"/>
  <ellipse rx="20" ry="7" fill="#37523a"/>
  <circle cx="-8" r="7" fill="#526e43"/><circle cx="5" r="8" fill="#3e5d3e"/>
  <circle cx="37" r="21" fill="url(#mc-roadlamp)"/><circle cx="37" r="4" fill="#ffdf90"/></g>`).join('')}
 </g>`)}
 <rect x="180" width="60" height="${H}" fill="#1d3032"/>
 ${seq(lanes,i=>laneArt(i,onFoot))}
 ${onFoot?seq(lanes,i=>`<path d="M181 ${39+i*64}h58M181 ${71+i*64}h58" stroke="#ffeac7" stroke-width="3" stroke-dasharray="6 4"/>`):
   '<path d="M200 0v301M220 0v301" stroke="#141719" stroke-width="5"/><path d="M200 0v301M220 0v301" stroke="#d9c894" stroke-width="1.7"/>'}
 <g class="mc-active"><rect x="182" y="-22" width="56" height="44" rx="4" fill="none" stroke-width="3" stroke-dasharray="6 4"/>
   <rect x="142" y="19" width="36" height="27" rx="5" fill="#0e1918" stroke="#506962"/>
   <circle cx="160" cy="32" r="9" fill="currentColor"/><path class="mc-sign" d="M154 32h12" stroke="#132523" stroke-width="3" fill="none"/></g>
 <g class="mc-human">${onFoot?`
   <circle cx="210" cy="0" r="18" fill="#0a1a19" opacity=".6"/>
   <path d="M205 -6v-13M216 1v-14" stroke="#eadac2" stroke-width="6" stroke-linecap="round"/>
   <g transform="translate(210 0)">
    ${seq(8,i=>'<path transform="rotate('+45*i+')" d="M0 0L-7 -16Q0 -13 7 -16z" fill="'+(i%2?'#608ab3':'#4b7597')+'"/>')}
    <circle r="3" fill="#bfdbe7"/></g>`:`
   <rect x="196" y="-17.5" width="28" height="35" rx="5" fill="#154f3b" stroke="#ffcf79" stroke-width="2"/>
   <path d="M200 -13h20M200 13h20" stroke="#fae9c4" stroke-width="4"/>
   <text x="210" y="6" fill="#ffda95" font-weight="bold" font-size="15" text-anchor="middle">37</text>`}
 </g></svg>`;
}
Cab.add('crossing',{
 '4c':{title:'Clear the junctions',aim:'Get 37 across the busy streets. Tap Cross when the light beside the tram turns green.',hint:'Watch the light by the tram. Move one street at a time. If it turns red, another gap will come.'},
 '7d':{title:'Alongside May',aim:'Walk back to Bank with May. Tap Cross at each green light to reach the next island.',hint:'The blue umbrella is May. Wait for the green light beside it before each crossing.'}
},function(ctx){
 const el=ctx.el,onFoot=ctx.key==='7d',lanes=onFoot?3:4;
 el.innerHTML=`<div class="mc-station">${streetMap(onFoot,lanes)}
   <div class="mc-data"><span class="mc-count"></span><b class="mc-now" aria-live="polite"></b></div>
 </div><button type="button" class="mc-cross" aria-label="Cross">Cross</button>`;
 const group=el.querySelector('.mc-human'), signal=el.querySelector('.mc-active'), shape=el.querySelector('.mc-sign');
 const counter=el.querySelector('.mc-count'), nowText=el.querySelector('.mc-now'),btn=el.querySelector('.mc-cross');
 const traffic=Array.from(el.querySelectorAll('.mc-lane')).map(row=>Array.from(row.querySelectorAll('.mc-traffic')));
 const gaps=[360,385,322,390], speeds=onFoot?[87,72,102]:[93,116,85,108];
 let greenAt=-1000,at=ctx.saved?.at||0,ms=0,clear=false,done=false,frame=0,last=0,step=0;
 function draw(){
   const reduced=calm(), target=lanes-at-1;
   clear=false;
   traffic.forEach((row,i)=>{
     const x=((lanes-1-i)*138+ms*.001*speeds[i])%gaps[i];
     const free=x>(onFoot?64:81) && x<gaps[i]-(onFoot?64:81)-.43*speeds[i];
     if(i===target)clear=free;
     row.forEach((v,j)=>{
       const xpos=210+(reduced?(free?gaps[i]*.5:0):x)+(j-1)*gaps[i];
       v.setAttribute('transform','translate('+xpos+' 0)');
     });
   });
   if(clear&&!step)greenAt=ms;
   const y=23+64*(lanes-at);
   group.setAttribute('transform','translate(0 '+(y-(step&&!reduced?64*step/.37:0))+')');
   signal.setAttribute('transform','translate(0 '+(y-32)+')');
   signal.style.display=done||step?'none':'';
   signal.style.color=clear?'#8debb1':'#ff7662';
   signal.setAttribute('stroke',clear?'#8debb1':'#ff7662');
   shape.setAttribute('d',clear?'M155 32l4 4 6-8':'M154 32h12');
   setText(counter,at+' of '+lanes+(onFoot?' lanes':' streets'));
   const status=done?'Across':step?'Crossing…':clear?'Go now':'Wait';
   if(nowText.textContent!==status)nowText.textContent=status;
   nowText.style.color=clear||done?'var(--jade)':'var(--gold)';
   const active=clear&&!step;
   if((btn.dataset.cue==='now')!==active||!btn.dataset.cue)btn.dataset.cue=active?'now':'wait';
   if(btn.disabled!==(done||!!step))btn.disabled=done||!!step;
   if(done)btn.textContent='Across';
 }
 function loop(t){
   if(done||!ctx.alive())return;
   if(!ctx.paused()){
     const dt=last?Math.min(t-last,70):0;
     ms+=dt;
     if(step){
       step=Math.max(0,step-dt*.001);
       if(!step&&at===lanes){finish();return}
     }
     draw();
   }
   last=t;frame=requestAnimationFrame(loop);
 }
 function finish(){
   if(done)return;
   done=true;at=lanes;step=0;cancelAnimationFrame(frame);draw();
   ctx.win(onFoot?'You reached the stop with May at 12:04.':'You got 37 through the junctions.');
 }
 btn.onclick=()=>{
   if(done||step||ctx.paused())return;
   if(!clear&&ms-greenAt>185){ctx.fx('error');ctx.miss('Still red. Wait until the lamp turns green.');return}
   greenAt=-1000;ctx.fx('tap');at++;step=.37;
   if(at<lanes){ctx.save({at});ctx.say('')}
   draw();
 };
 draw();frame=requestAnimationFrame(loop);
 return {solve:finish,destroy(){done=true;cancelAnimationFrame(frame)}};
});
})();
