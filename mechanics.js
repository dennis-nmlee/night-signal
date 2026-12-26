// Night Signal · the tailor's shop, the junction and the tram shed
(() => {
'use strict';
const series=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const button=(key,label,body,attrs='')=>'<button type="button" data-mx="'+key+'" aria-label="'+label+'" '+attrs+'>'+body+'</button>';
const colours=['#62bea6','#efa852','#9eafe3','#d5795d','#62a9c3','#e6cf8f'];
const box=(x,y,w=1,h=1,n=5,m=n)=>'left:'+100*x/n+'%;top:'+100*y/m+'%;width:'+100*w/n+'%;height:'+100*h/m+'%';
function station(ctx,name){
 const el=document.createElement('div');el.className='mx mx-'+name;
 ctx.el.replaceChildren(el);
 return el;
}
// Each string is the solved packing diagram. The first cell is marked on the parcel.
Cab.add('pack',{
 '2a':{title:'Fong’s parcels',aim:'Fit the parcels under the seat. Tap one, then tap a dot for its tag. Tap a packed parcel to take it out.',hint:'Put the long blue parcel across the bottom left. The red one goes in the top left.'},
 '7a':{title:'The noodle crates',aim:'Help May pack the noodle boxes. Tap a bundle, then a dot for its tag. Tap a packed bundle to take it out.',hint:'Set the square bundle in the top right. The straight one goes on the bottom right.'}
},ctx=>{
 const home=ctx.key==='2a',rows=home?['44111','54412','55522','33322']:['33366','33466','14445','11555','11222'];
 const w=5,h=rows.length,count=h+1, diagram=rows.join(''), el=station(ctx,'pack');
 const target=Array.from({length:count},(_,i)=>diagram.indexOf(String(i+1)));
 const parts=target.map((a,i)=>{
  const cells=Array.from(diagram,(c,j)=>+c===i+1?[j%w-a%w,Math.floor(j/w)-Math.floor(a/w)]:null).filter(Boolean);
  const x=Math.min(...cells.map(c=>c[0])),width=Math.max(...cells.map(c=>c[0]))-x+1,height=Math.max(...cells.map(c=>c[1]))+1;
  return {cells,x,width,height};
 });
 let pos=ctx.saved?.pos?.slice()||target.map(()=>-1),chosen=ctx.saved?.chosen??-1,finished=false,drag=null;
 const cover=(i,a)=>parts[i].cells.map(([x,y])=>[a%w+x,Math.floor(a/w)+y]);
 const visible=i=>pos[i]!==-1;
 const owner=a=>pos.findIndex((p,i)=>p>=0&&cover(i,p).some(([x,y])=>x+y*w===a));
 function fits(i,a){
  return a>=0&&a<w*h&&cover(i,a).every(([x,y])=>x>=0&&x<w&&y>=0&&y<h&&[-1,i].includes(owner(y*w+x)));
 }
 function piece(i){
  const {cells,x,width,height}=parts[i];
  const material=home?'cloth':'box';
  const bits=cells.map(([a,b],j)=>{
   const link=(dx,dy)=>cells.some(([m,n])=>m===a+dx&&n===b+dy);
   let sides='';
   for(const [k,dx,dy] of [['left',-1,0],['right',1,0],['bottom',0,1],['top',0,-1]]){
    if(!link(dx,dy))sides+='border-'+k+':2px '+(home?'dashed':'solid')+' #0a1b2099;';
   }
   return '<i style="'+box(a-x,b,1,1,width,height)+';'+sides+'">'+(!j?'<b>'+(i+1)+'</b>':'')+'</i>';
  }).join('');
  return '<div class="mx-shape '+material+'" style="--c:'+colours[i]+';--w:'+width+';--h:'+height+'">'+bits+'</div>';
 }
 function draw(){
  const done=pos.filter(p=>p>=0).length;
  const board=series(w*h,j=>{
    const i=owner(j),ok=chosen>=0&&fits(chosen,j),label=i>=0?'Remove parcel '+(i+1):'Row '+(1+Math.floor(j/w))+', column '+(j%w+1);
    return button('cell'+j,label,i>=0?'':'<span></span>','class="'+(ok?'mx-place':'')+'"');
  });
  const placed=parts.map(({x,width,height},i)=>visible(i)?'<div class="mx-packed" style="'+box(pos[i]%w+x,Math.floor(pos[i]/w),width,height,w,h)+'">'+piece(i)+'</div>':'').join('');
  el.innerHTML='<div class="mx-tray" style="aspect-ratio:5/'+h+'">'+board+placed+'</div><div class="mx-counter"><span>'+(home?'Under the seat':'In the crate')+'</span><span>'+done+' / '+count+'</span></div>'+
  '<div class="mx-shelf">'+series(count,i=>button('item'+i,'Parcel '+(i+1),visible(i)?'<span>✓</span>':piece(i),'aria-pressed="'+(chosen===i)+'" '+(visible(i)?'disabled':'')))+'</div>';
  ctx.save({pos,chosen});
  if(done===count){finished=true;ctx.win(home?'Everything fitted under the seat. Fong kept his suit spotless.':'You packed the last box. May’s crew headed back to Bank.')}
 }
 function lift(i){
  chosen=i;ctx.fx('tap');draw();
  ctx.say(Array.from({length:w*h},(_,j)=>fits(i,j)).some(Boolean)?'The lit dots show where the tag can go.':'There’s no space for this one yet. Take something out.');
 }
 function place(i,j){
  if(!fits(i,j)){ctx.say('Try a lit dot or take something out.');return}
  pos[i]=j;chosen=-1;ctx.fx('chime'+i%4);ctx.say('');draw();
 }
 el.onclick=e=>{
  const b=e.target.closest('[data-mx]');
  if(!b||finished||ctx.paused())return;
  const j=+b.dataset.mx.slice(4);
  if(b.dataset.mx.startsWith('item')){if(!visible(j))lift(j);return}
  const i=owner(j);
  if(i>=0){pos[i]=-1;lift(i)}
  else if(chosen>=0)place(chosen,j);
  else ctx.say(home?'Choose a parcel below first.':'Choose a bundle below first.');
 };
 // Keep the selected parcel visible even when the player's finger covers its tag.
 const stop=()=>{if(!drag)return;drag=null;el.querySelectorAll('.mx-lit,.mx-bad').forEach(b=>b.classList.remove('mx-lit','mx-bad'))};
 el.onpointerdown=e=>{
  const b=e.target.closest('.mx-shelf button:enabled');
  if(!b||finished||ctx.paused()||!e.isPrimary||e.button!==0)return;
  drag={i:+b.dataset.mx.slice(4),id:e.pointerId,x:e.clientX,y:e.clientY};
  b.setPointerCapture(e.pointerId);
 };
 el.onpointermove=e=>{
  if(!drag||drag.id!==e.pointerId||ctx.paused())return;
  const rect=el.querySelector('.mx-tray').getBoundingClientRect();
  const x=Math.floor((e.clientX-rect.left)*w/rect.width),y=Math.floor((e.clientY-rect.top)*h/rect.height);
  const j=x<0||x>=w||y<0||y>=h?-1:y*w+x;
  if(j===drag.j)return;
  el.querySelectorAll('.mx-lit,.mx-bad').forEach(b=>b.classList.remove('mx-lit','mx-bad'));drag.j=j;
  if(j<0)return;
  const valid=fits(drag.i,j);
  cover(drag.i,j).forEach(([x,y])=>{if(x>=0&&x<w&&y<h)el.querySelector('[data-mx=cell'+(x+y*w)+']').classList.add(valid?'mx-lit':'mx-bad')});
 };
 el.onpointerup=e=>{
  if(!drag||drag.id!==e.pointerId)return;
  const {i,j}=drag;stop();
  if(!ctx.paused()&&j>=0&&fits(i,j))place(i,j);
 };
 el.onpointercancel=stop;
 draw();
 return {solve(){stop();if(!finished){chosen=-1;pos=target.slice();draw()}},destroy(){stop();el.remove()}};
});

Cab.add('rack',{
 '2d':{title:'Silk and cotton',aim:'Fong needs the left peg free. Stack all three reels on the right. Move one at a time by tapping two pegs. Small goes on big.',hint:'Start by moving the smallest reel to the right. Move the middle reel to the centre.'},
 '6c':{title:'The spare washers',aim:'Clear the bench above the drawer. Stack every washer on the right. Tap two pegs to move the top washer. Small goes on big.',hint:'Start with the smallest on the middle peg. Move the next to the right. Build a stack of three in the middle.'}
},ctx=>{
 const spool=ctx.key==='2d',n=spool?3:4,goal=Array.from({length:n},(_,j)=>n-j);
 const el=station(ctx,spool?'thread':'steel');
 let pegs=ctx.saved?.pegs||[goal.slice(),[],[]],selected=ctx.saved?.selected??-1,history=ctx.saved?.history||[],finished=false;
 function draw(){
  const from=pegs[selected]?.at(-1);
  el.innerHTML='<div class="mx-rack">'+series(3,i=>{
   const here=selected===i,ok=from>0&&!here&&(!pegs[i].length||from<pegs[i].at(-1));
   const reels=pegs[i].map((r,k)=>'<i style="--c:'+colours[r-1]+';width:'+(38+54*r/n)+'%;bottom:'+(15+16*k)+'%" class="'+(here&&from===r?'mx-lift':'')+'"><b>'+r+'</b></i>').join('');
   return button('peg'+i,['Left peg','Middle peg','Right peg'][i]+', '+(pegs[i].length?pegs[i].join(' '):'empty'),'<span class="mx-post"></span>'+reels+'<small>'+['Left','Middle','Goal'][i]+'</small>','class="'+(ok?'mx-dest':'')+'" aria-pressed="'+here+'"');
  })+'</div><div class="mx-counter"><span>Moves &nbsp; '+history.length+'</span>'+button('undo','Undo','↶ &nbsp; Undo',history.length?'':'disabled')+'</div>';
  ctx.save({pegs,selected,history});
  if(pegs[2].length===n){el.querySelector('.mx-counter').hidden=true;finished=true;ctx.win(spool?'The thread was out of the way. Fong opened his pay book.':'You moved the washers and reached the bottom drawer.')}
 }
 el.onclick=e=>{
  const key=e.target.closest('button')?.dataset.mx;
  if(!key||finished||ctx.paused())return;
  if(key==='undo'){
   if(!history.length)return;
   const [a,b]=history.pop();pegs[a].push(pegs[b].pop());selected=-1;ctx.fx('tap');ctx.say('');draw();return;
  }
  const i=+key.slice(3),piece=pegs[selected]?.at(-1);
  if(selected===i){selected=-1;ctx.say('');ctx.fx('tap')}
  else if(selected<0){
   if(!pegs[i].length){ctx.say('First tap a peg with something on it.');return}
   selected=i;ctx.fx('tap');ctx.say('Tap a lit peg to put it down.');
  }else if(pegs[i].length&&pegs[i].at(-1)<piece){
   ctx.say('The smaller one would get stuck underneath. Try a lit peg.');ctx.fx('error');return;
  }else{
   history.push([selected,i]);pegs[i].push(pegs[selected].pop());selected=-1;ctx.fx('chime'+(piece-1));ctx.say('');
  }
  draw();
 };
 draw();
 return {solve(){if(!finished){pegs=[[],[],goal.slice()];selected=-1;history=[];draw()}},destroy(){el.remove()}};
});

Cab.add('jam',{
 '4a':{title:'A blocked junction',aim:'A van cuts across the tracks ahead. Clear a path for tram 37 to the right edge. Drag each vehicle along its length or tap it and a lit square.',hint:'Move the long vehicle on the bottom row to the right. Slide the short van above it down.'},
 '6d':{title:'The bottom drawer',aim:'Bo left the paper under the tray. Slide the brass latch to the right edge. Each piece slides along its length. Drag or tap it and a lit square.',hint:'Slide the bar in column five down one space. Raise the short bar at the far right.'}
},ctx=>{
 const road=ctx.key==='4a',el=station(ctx,road?'road':'drawer');
 // x, y, length, vertical. One coordinate per block can change.
 const blocks=road?
 [[0,2,2,0],[3,1,3,0],[2,3,2,0],[0,0,2,1],[0,5,3,0],[2,0,3,1],[1,3,2,1],[4,2,2,1]]:
 [[0,2,2,0],[3,3,2,1],[3,0,2,1],[0,3,2,0],[4,2,2,1],[5,3,3,1],[2,0,3,1],[0,5,2,0],[1,0,2,1],[2,5,3,0],[5,1,2,1]];
 const answer=road?[[4,3],[6,4],[2,0],[5,3],[7,3],[0,4]]:[[4,3],[10,0],[5,2],[9,3],[6,3],[0,3],[6,2],[9,2],[5,3],[0,4]];
 const start=blocks.map(([x,y,,v])=>v?y:x);
 let pos=ctx.saved?.pos?.slice()||start.slice(),selected=ctx.saved?.selected??-1,history=ctx.saved?.history||[],finished=false,drag=null;
 const anchor=(i,q=pos[i])=>blocks[i][3]?[blocks[i][0],q]:[q,blocks[i][1]];
 const cells=(i,q)=>{let [x,y]=anchor(i,q);return Array.from({length:blocks[i][2]},(_,k)=>x+y*6+k*(blocks[i][3]?6:1))};
 function limits(i){
  const used=new Set(blocks.flatMap((_,j)=>j===i?[]:cells(j)));
  const free=q=>q>=0&&q<=6-blocks[i][2]&&!cells(i,q).some(j=>used.has(j));
  let min=pos[i],max=min;
  while(free(min-1))min--;while(free(max+1))max++;
  return [min,max];
 }
 function tile(i){
  const [, ,n,v]=blocks[i],w=n*50-6,h=44;
  const fill=road?['#77e7bf','#b4aba0','#7994ac','#d57a5d','#c5b06d','#dfe0c7','#ba705e','#8db3b5'][i]:i?'#a38060':'#f9bc57';
  const obj=road?
  '<rect x="7" y="1" width="'+(w-15)+'" height="42" rx="6" fill="#090f12"/><rect x="1" y="3" width="'+(w-2)+'" height="38" rx="8" fill="'+fill+'" stroke="#ffc88a70"/>'+
  '<path d="M6 5H'+(w-8)+'l4 3H6z" fill="#fff5d585"/><path d="M6 39H'+(w-8)+'" stroke="#0004" stroke-width="2"/>'+
  '<rect x="8" y="8" width="'+(w-19)+'" height="28" rx="6" fill="#10232c"/><path d="M11 22H'+(w-13)+'" stroke="#59717d" stroke-width="22" stroke-dasharray="3 15"/>'+
  '<rect x="19" y="9" width="'+(w-46)+'" height="26" rx="4" fill="'+fill+'"/><path d="M'+(w-22)+' 10l5 24" stroke="#f5f6d455" stroke-width="5"/>'+
  '<path d="M4 8v7m0 14v7" stroke="#a64636" stroke-width="4"/><path d="M'+(w-3)+' 8v7m0 14v7" stroke="#ffe8b1" stroke-width="4"/>'+
  (i===0?'<text x="43" y="28" font-size="19" font-weight="800" fill="#112b2a" text-anchor="middle">37</text><path d="M71 16l6 6-6 6" fill="none" stroke="#c5ffe3" stroke-width="3"/>':
  '<path d="M36 16l-6 6 6 6 M'+(w-43)+' 16l6 6-6 6" fill="none" stroke="#101d23aa" stroke-linecap="round" stroke-width="2.5"/>'):
  '<rect x="1" y="2" width="'+(w-2)+'" height="40" rx="5" fill="'+fill+'" stroke="#e7bc81"/><rect x="4" y="5" width="'+(w-8)+'" height="34" rx="4" stroke="#553d29" fill="none"/>'+
  '<path d="M7 8H'+(w-7)+'M7 11H'+(w-7)+'" stroke="#ffe2b756" stroke-width="1.4"/><path d="M6 36H'+(w-6)+'" stroke="#0003" stroke-width="3"/>'+
  (i===0?'<rect x="14" y="12" width="44" height="20" rx="8" fill="#815628" stroke="#ffeea7"/><rect x="23" y="14" width="11" height="16" rx="3" fill="#ffcb73"/><path d="M68 14l8 8-8 8" stroke="#604420" fill="none" stroke-width="4"/>':
  '<path d="M19 16l-7 6 7 6M'+(w-19)+' 16l7 6-7 6" fill="none" stroke="#513928" stroke-width="2"/>'+
  '<rect x="28" y="18" width="'+(w-56)+'" height="8" rx="4" fill="#453829" stroke="#d6ad79"/><circle cx="'+w/2+'" cy="22" r="6" fill="#f1ca8c" stroke="#553e30"/><path d="M'+(w/2-3)+' 25l6-6" stroke="#7d674e" stroke-width="2"/>');
  return '<svg aria-hidden="true" viewBox="0 0 '+(v?h:w)+' '+(v?w:h)+'"><g '+(v?'transform="translate(44 0) rotate(90)"':'')+'>'+obj+'</g></svg>';
 }
 el.innerHTML='<div class="mx-yard"><div class="mx-grid">'+series(36,k=>'<span class="'+(k>=12&&k<18?'mx-target':'')+'"></span>')+'</div><div class="mx-arrows"></div>'+
  blocks.map(([, ,m,v],i)=>button('block'+i,i?(road?'Vehicle ':'Bar ')+i:(road?'Tram 37':'Brass latch'),tile(i),'class="mx-block" style="'+box(...anchor(i),v?1:m,v?m:1,6)+'"')).join('')+
  '<div class="mx-exit" aria-hidden="true">›</div></div><div class="mx-counter"><span></span>'+button('undo','Undo','↶ &nbsp; Undo')+'</div>';
 const tiles=Array.from(el.querySelectorAll('.mx-block')),arrows=el.querySelector('.mx-arrows');
 function render(){
  tiles.forEach((b,i)=>{
   const [x,y]=anchor(i);
   b.style.left=x*100/6+'%';b.style.top=y*100/6+'%';b.setAttribute('aria-pressed',i===selected);
  });
  el.querySelector('.mx-counter span').textContent='Moves   '+history.length;
  el.querySelector('[data-mx=undo]').disabled=!history.length;
  let html='';
  if(selected>=0){
   const i=selected,[lo,hi]=limits(i),v=blocks[i][3];
   for(let q=lo;q<=hi;q++){
    if(q===pos[i])continue;
    const back=q<pos[i],d=v?back?'up':'down':back?'left':'right';
    const [x,y]=anchor(i,q+(back?0:blocks[i][2]-1));
    html+=button('move'+q,d+' '+Math.abs(q-pos[i]),'<b>'+({left:'←',right:'→',down:'↓',up:'↑'})[d]+'</b>','style="'+box(x,y,1,1,6)+'"');
   }
  }
  arrows.innerHTML=html;
  ctx.save({pos,selected,history});
  if(pos[0]===4){el.querySelector('.mx-counter').hidden=true;finished=true;ctx.win(road?'You got 37 through. Lan checked her watch.':'The latch slipped free. You found the signed sheet.')}
 }
 function move(i,q){
  const [lo,hi]=limits(i);
  if(q===pos[i]||q<lo||q>hi)return;
  history.push([i,pos[i]]);pos[i]=q;selected=-1;
  ctx.fx(i?'tap':'run');ctx.say('');render();
 }
 function select(i){
  const [lo,hi]=limits(i);
  selected=selected===i?-1:i;
  ctx.fx('tap');ctx.say(selected<0?'':lo===hi?'Blocked. Try moving something else first.':'Tap a lit square to slide that far.');render();
 }
 let muteClick=null;
 el.onclick=e=>{
  const b=e.target.closest('[data-mx]');if(!b||ctx.paused()||finished)return;
  if(b===muteClick&&e.detail){muteClick=null;return}
  const k=b.dataset.mx;
  if(k==='undo'){
   if(!history.length)return;
   const [i,q]=history.pop();pos[i]=q;selected=-1;ctx.fx('tap');ctx.say('');render();
  }else if(k.startsWith('move')){if(selected>=0)move(selected,+k.slice(4))}
  else select(+k.slice(5));
 };
 const at=e=>blocks[drag.i][3]?e.clientY:e.clientX;
 function cancel(){
  if(!drag)return;
  drag.b.classList.remove('mx-held');drag.b.style.transform='';drag=null;
 }
 el.onpointerdown=e=>{
  const b=e.target.closest('.mx-block');muteClick=null;
  if(!b||ctx.paused()||finished||!e.isPrimary||e.button!==0)return;
  const i=+b.dataset.mx.slice(5),[lo,hi]=limits(i);
  drag={b,i,lo,hi,id:e.pointerId,unit:el.querySelector('.mx-yard').getBoundingClientRect().width/6};
  drag.start=at(e);b.setPointerCapture(e.pointerId);
 };
 el.onpointermove=e=>{
  if(!drag||drag.id!==e.pointerId||ctx.paused())return;
  const {b,i,unit,lo,hi,start}=drag,d=(at(e)-start)/unit;
  if(!drag.active&&Math.abs(d)<.12)return;
  drag.active=true;drag.q=Math.min(hi,Math.max(lo,pos[i]+d));
  const offset=(drag.q-pos[i])*unit;
  b.classList.add('mx-held');b.style.transform='translate'+(blocks[i][3]?'Y':'X')+'('+offset+'px)';
 };
 el.onpointerup=e=>{
  if(!drag||drag.id!==e.pointerId)return;
  const {i,b,q,active}=drag;cancel();
  if(active&&!ctx.paused()){
   muteClick=b;
   if(pos[i]===Math.round(q))select(i);else move(i,Math.round(q));
  }
 };
 el.onpointercancel=cancel;
 render();
 return {solve(){cancel();if(!finished){
  pos=start.slice();history=[];selected=-1;
  answer.forEach(([i,q])=>{history.push([i,pos[i]]);pos[i]=q});
  render();
 }},destroy(){cancel();el.remove()}};
});

Cab.add('pipes',{
 '7c':{title:'The spare hose',aim:'Tap the joints to turn them. Run water from the left to the hose on the right. Every pipe needs water.',hint:'Start at the lit inlet. Take the water up to the top left corner, right once, then down two rows.'},
 '8d':{title:'Both wash bays',aim:'Feed both hoses from one inlet. Tap to turn each joint. Get water through every pipe without a leak.',hint:'Run straight across the middle row. Aim the centre branch down and the right end up.'}
},ctx=>{
 const single=ctx.key==='7c',n=single?4:5,el=station(ctx,'pipes');
 // Clockwise compass bits. Inlet and outlets sit outside the tiled panel.
 const source=single?4:10,ends=single?[7]:[4,24],target=Array(n*n).fill(0);
 const connect=path=>path.slice(1).forEach((q,i)=>{
  const p=path[i],bit=[-n,1,n,-1].indexOf(q-p);
  target[p]|=1<<bit;target[q]|=1<<((bit+2)%4);
 });
 if(single)connect([4,0,1,5,9,8,12,13,14,15,11,10,6,2,3,7]);
 else {connect([10,11,12,13,14,9,8,7,6,5,0,1,2,3,4]);connect([12,17,16,15,20,21,22,23,18,19,24])}
 target[source]|=8;ends.forEach(x=>target[x]|=2);
 const turn=(v,t)=>((v<<(t%4))|(v>>(4-t%4)))&15;
 const spins=single?[1,3,0,2,0,1,0,1,3,1,2,0,1,1,0,2]:[3,0,1,0,1,1,0,1,0,2,0,1,3,1,3,2,0,1,0,3,1,1,0,3,2];
 let times=ctx.saved?.times?.slice()||spins.slice(),finished=false;
 const joint=i=>{
  const v=target[i];
  const branches=series(4,k=>v&(1<<k)?'<path d="M50 50V0" transform="rotate('+k*90+' 50 50)"/>':'');
  const collars=series(4,k=>v&(1<<k)?'<g transform="rotate('+k*90+' 50 50)"><rect x="32" y="3" width="36" height="9" rx="2" fill="#a98457" stroke="#483e32" stroke-width="2"/><path d="M35 5h30" stroke="#ffdea9" stroke-width="2"/></g>':'');
  return '<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke-linecap="round"><g stroke="#041318" stroke-width="34">'+branches+'</g><g stroke="#ab8966" stroke-width="28">'+branches+'</g><g stroke="#e5c992" stroke-width="23">'+branches+'</g><g stroke="#826649" stroke-width="19">'+branches+'</g>'+collars+'<circle cx="50" cy="50" r="19" fill="#c69f6b" stroke="#63533d" stroke-width="3"/><g stroke="currentColor" stroke-width="10">'+branches+'</g><circle cx="50" cy="50" r="9" fill="currentColor" stroke="#553f31" stroke-width="2"/><path d="M43 38q7-5 14 0" stroke="#fce2b5" stroke-width="3"/></g></svg>';
 };
 el.innerHTML='<div class="mx-flowbox"><div class="mx-valves" style="--n:'+n+'">'+series(n*n,i=>button('pipe'+i,'Turn pipe',joint(i)))+'</div>'+
 '<b class="mx-port mx-in" style="top:'+(Math.floor(source/n)+.5)*100/n+'%">›</b>'+
 ends.map(i=>'<b class="mx-port mx-out" style="top:'+(Math.floor(i/n)+.5)*100/n+'%">›</b>').join('')+
 '</div><div class="mx-counter"><span></span><span></span></div>';
 const buttons=el.querySelectorAll('button'),ports=el.querySelectorAll('.mx-out');
 function render(){
  const masks=target.map((v,i)=>turn(v,times[i])),wet=new Set();
  if(masks[source]&8)wet.add(source);
  const hoses=new Set();let leak=false;
  wet.forEach(i=>{
   for(let k=0;k<4;k++){
    if(!(masks[i]&(1<<k)))continue;
    if(i===source&&k===3)continue;
    if(ends.includes(i)&&k===1){hoses.add(i);continue}
    const j=i+[-n,1,n,-1][k],wall=(k===1&&i%n===n-1)||(k===3&&i%n===0);
    if(!wall&&(masks[j]&(1<<((k+2)%4))))wet.add(j);
    else leak=true;
   }
  });
  buttons.forEach((b,i)=>{
   b.classList.toggle('mx-flow',wet.has(i));
   b.querySelector('svg').style.transform='rotate('+90*times[i]+'deg)';
   const desc=['up','right','down','left'].filter((_,k)=>masks[i]&(1<<k)).join(', ');
   b.setAttribute('aria-label','Row '+(Math.floor(i/n)+1)+', column '+(1+i%n)+', '+desc+(wet.has(i)?', flowing':'')+'. Tap to turn.');
  });
  ports.forEach((b,i)=>b.classList.toggle('mx-fed',hoses.has(ends[i])));
  el.querySelector('.mx-counter span').textContent='Wet pipes   '+wet.size+' / '+n*n;
  el.querySelector('.mx-counter span:last-child').textContent=(single?'Hose   ':'Hoses   ')+hoses.size+' / '+ends.length;
  ctx.save({times});
  if(!leak&&wet.size===n*n&&hoses.size===ends.length){finished=true;ctx.win(single?'The spare hose ran clear. Time to check May’s walk.':'Both hoses worked. The two crews finished on time.')}
  else if(!wet.size)ctx.say('Turn the pipe beside the green arrow to let the water in.');
  else if(hoses.size===ends.length)ctx.say('The hose is running. Check the dark pipes too.');
  else ctx.say('');
  return wet.size;
 }
 let last=render();
 el.onclick=e=>{
  const b=e.target.closest('button');if(!b||finished||ctx.paused())return;
  times[+b.dataset.mx.slice(4)]++;
  const now=render();if(!finished)ctx.fx(now>last?'chime'+Math.min(3,Math.floor(now/n)):'tap');last=now;
 };
 return {solve(){if(!finished){times=times.map(t=>Math.ceil(t/4)*4);render()}},destroy(){el.remove()}};
});
})();
