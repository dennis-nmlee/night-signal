// Objects and people on the night shift
(()=>{
'use strict';
const join=(items,fn)=>items.map(fn).join('');
const range=n=>Array.from({length:n},(_,i)=>i);
const title=(name,extra)=>'<div class="st-cap"><b>'+name+'</b><span>'+extra+'</span></div>';
const same=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);
const rot=(n,k)=>(n%k+k)%k;
const noop=()=>{};
const write=(e,html)=>{e.innerHTML=html};
const action=(el,f)=>{el.onclick=e=>{const b=e.target.closest('[data-i]');if(b&&!b.disabled&&!el.inert)f(+b.dataset.i,b)}};
const svg=(view,s)=>'<svg viewBox="'+view+'" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'+s+'</svg>';
const names=['Umbrella','Door key','Wristwatch','Spectacles','Hat','Camera','Scissors','Iron','Letter','Shoe','Spool'];
const stamps=[
 '<path d="M4 24a20 17 0 0 1 40 0q-5-4-10 0-5-4-10 0-5-4-10 0-5-4-10 0Z" fill="currentColor"/><path d="M24 4v33a5 5 0 0 0 10 0M14 21q0-10 10-13 10 3 10 13"/>',
 '<circle cx="14" cy="15" r="10"/><circle cx="12" cy="13" r="3"/><path d="M21 22 40 41l4-5-5-5-3 2-4-4 3-2-9-9"/>',
 '<path d="M17 13V4h14v9m0 22v9H17v-9"/><circle cx="24" cy="24" r="14"/><path d="M24 16v9l7 3"/>',
 '<circle cx="13" cy="26" r="9"/><circle cx="35" cy="26" r="9"/><path d="M22 24q2-4 4 0M5 21l6-10h5m27 10-6-10h-5"/>',
 '<path d="M10 30l4-18q1-3 10-1t11 1l4 18M10 21q12 4 27 0"/><ellipse cx="24" cy="31" rx="21" ry="5"/>',
 '<path d="M4 15h12l4-5h9l4 5h10v23H4Z"/><circle cx="25" cy="26" r="8"/><path d="M9 20h3"/>',
 '<circle cx="12" cy="36" r="7"/><circle cx="36" cy="36" r="7"/><path d="M17 31 39 6M31 31 9 6"/>',
 '<path d="M4 35q5-14 23-14h13l4 14Zm8-4h25m-4-10-3-8H16"/>',
 '<rect x="4" y="10" width="40" height="28" rx="2"/><path d="m5 11 19 16 19-16M4 37l13-15m26 15L31 23"/>',
 '<path d="M6 15v20h36q1-7-6-8L21 14q-6 9-15 1Zm1 15h32M25 18l-5 4m10 0-5 4"/>',
 '<ellipse cx="24" cy="9" rx="12" ry="4"/><path d="M12 9v29q12 8 24 0V9m-24 9 24 6m-24-1 24 6m-24-1 24 6"/>'
];
const stamp=i=>svg('0 0 48 48','<g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">'+stamps[i]+'</g>');

// Continuity check. Labels and target positions use the same coordinate system as the full frame.
Cab.add('frame',{'2c':{title:'Spot the changes',aim:'The film crew shot the wedding twice. Tap the four changes in the lower picture.',hint:'Check the lights, the camera screen, a buttonhole and the microphone.'}},c=>{
 const el=c.el,found=c.saved?.found||[];
 const marks=[[10,11,1],[18,44,0],[55.5,50,2],[77.6,11,3]];
 function paint(){
  write(el,'<div class="st-film">'+title('ADVERT 81','CHANGES · '+found.length+' / 4')+
   join([0,1],i=>'<div class="st-shot" style="background-image:url('+c.pic('n22')+')"><b>0'+(i+1)+'</b>'+
   (i?join(marks,([x,y,k],j)=>'<button data-i="'+j+'" style="left:'+x+'%;top:'+y+'%" class="st-pick st-diff'+k+(found.includes(j)?' got':'')+'" aria-label="Check '+['lamp','monitor','flower','microphone'][j]+'"><i></i></button>'):'')+'</div>')+'</div>');
 }
 function done(){paint();if(found.length===4)c.win('Same set. Same three men. Even the flowers had a second take.')}
 el.onclick=e=>{
  const b=e.target.closest('[data-i]');
  if(el.inert)return;
  if(!b){if(e.target.closest('.st-shot'))c.say('Compare the two frames and tap a change in the lower one.');return}
  const i=+b.dataset.i;if(found.includes(i))return;
  found.push(i);c.fx('bell');c.save({found});done();
 };
 paint();
 return {solve(){found.splice(0,4,0,1,2,3);done()},destroy:noop};
});

Cab.add('lost',{
 '3a':{title:'Lost upstairs',aim:'Turn over two tags at a time. Match the lost items until only the umbrella is left.',hint:'Start in one corner. Say each object out loud as you turn it over.'},
 '5c':{title:'The odd envelope',aim:'Pair up the tailor’s stock tags. One envelope in the drawer has no match.',hint:'Clear pairs along the edges first. Keep an eye on the scissors and the iron.'}
},c=>{
 const first=c.key==='3a',el=c.el;
 const items=first?[1,2,3,4,5,0,3,1,5,2,4]:[5,4,6,7,2,10,9,5,3,8,4,10,3,9,2,7,6];
 const lone=first?0:8;
 let match=c.saved?.match||[],up=c.saved?.up||[],miss=c.saved?.miss||0,timer;
 function paint(){
  const done=match.length===items.length-1;
  write(el,'<div class="st-brass">'+title(first?'LOST PROPERTY':'FONG & CO.',match.length/2+' / '+(items.length-1)/2+' PAIRS')+
   '<div class="st-tags" style="--cols:'+(first?4:5)+'">'+join(items,(v,i)=>{
    const on=done||match.includes(i)||up.includes(i);
    return '<button data-i="'+i+'" aria-label="Tag '+(i+1)+(on?', '+names[v]:'')+'" class="'+(match.includes(i)?'filed':on?'open':'')+'">'+(on?stamp(v):'<b>'+String(i+1).padStart(2,'0')+'</b>')+'</button>';
   })+'</div></div>');
  if(done)c.win(first?'One black umbrella. Still unclaimed.':'An envelope with no stock number. Fong’s been paying someone.');
 }
 action(el,i=>{
  if(match.includes(i)||up.length===1&&up[0]===i)return;
  if(up.length===2){clearTimeout(timer);up=[]}
  c.fx('tap');up.push(i);
  if(up.length===2){
    if(items[up[0]]===items[i]){match.push(...up);up=[];c.fx('bell');c.say('A pair. Set it aside.')}
    else {if(++miss===(first?7:12))c.miss('Keep going. You can still find every pair.');
      timer=setTimeout(()=>{if(c.alive()&&!el.inert){up=[];c.save({match,up,miss});paint()}},1050);}
  }
  c.save({match,up:up.length===2?[]:up,miss});paint();
 });
 paint();
 return {solve(){clearTimeout(timer);match=items.flatMap((v,i)=>v===lone?[]:[i]);paint()},destroy(){clearTimeout(timer)}};
});

// Public call box. The stop catches the dial. Every finger hole also supports a single tap.
Cab.add('patch',{
 '3b':{title:'A private line',aim:'Dial Kit’s studio off air. Drag each digit clockwise to the brass stop, or tap the numbers.',hint:'Use the private line, 3 7 0 6. The long number goes to the broadcast desk.'},
 '7b':{title:'Call the garage',aim:'Bo is on the night shift. Dial the garage number, then his extension. Drag clockwise or tap.',hint:'Garage 5 8 2 0, then night extension 1 7.'}
},c=>{
 const el=c.el,kit=c.key==='3b',answer=kit?'3706':'582017';
 let v=c.saved?.v||'',drag=null,spin=null;
 const point=i=>{const angle=(55+i*28)*Math.PI/180;return [150+108*Math.cos(angle),150-108*Math.sin(angle)]};
 write(el,'<div class="st-phone"><div class="st-dir">'+(kit?'<span>Studio · on air <b>372 971</b></span><span>Private line <b>37 06</b></span>':'<span>Garage <b>58 20</b></span><span>Day ext. <b>71</b></span><span>Night ext. <b>17</b></span>')+'</div><div class="st-disc"><div class="st-spin">'+
 join(range(10),i=>{let [x,y]=point(i);return '<button data-i="'+i+'" style="left:'+x/3+'%;top:'+y/3+'%">'+(i+1)%10+'</button>'})+'</div><div class="st-line"><small>TRAM 37</small><strong></strong><small>HONG KONG</small></div><i></i></div><button class="st-del">Delete last digit</button></div>');
 const dial=el.querySelector('.st-spin'),out=el.querySelector('strong'),del=el.querySelector('.st-del');
 function paint(){
  out.textContent=v.padEnd(answer.length,'·');del.disabled=!v;
  if(v===answer)c.win(kit?'Kit takes the call off air. You can talk in private.':'The garage picks up. Bo’s on the line.');
  else if(v.length===answer.length)c.miss('Wrong line. Delete the wrong digits and try again.');
  else c.say(v.length===4&&!kit?'Now dial the night extension.':'');
 }
 function enter(i){
  if(v.length>=answer.length||el.inert)return;
  v+=(i+1)%10;c.fx('tap');c.save({v});paint();
 }
 function turn(a){dial.style.transform='rotate('+a+'deg)'}
 function bearing(e){let r=el.querySelector('.st-disc').getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)*180/Math.PI}
 dial.onpointerdown=e=>{
  let b=e.target.closest('button');if(!b||drag||v.length>=answer.length)return;
  const i=+b.dataset.i;
  dial.style.transition='none';turn(0);drag={id:e.pointerId,i,a:bearing(e),dist:0,max:68+i*28};
  dial.setPointerCapture(e.pointerId);
 };
 dial.onpointermove=e=>{
  if(!drag||e.pointerId!==drag.id)return;
  const a=bearing(e);drag.dist=Math.min(drag.max,Math.max(0,drag.dist+rot(a-drag.a+180,360)-180));drag.a=a;turn(drag.dist);
 };
 dial.onpointercancel=dial.onlostpointercapture=()=>{drag=null;turn(0)};
 dial.onpointerup=e=>{
  if(!drag||e.pointerId!==drag.id)return;
  const {i,dist,max}=drag;drag=null;
  if(dist<8||dist>=max-21){if(dist<8)turn(Math.min(42,max));enter(i)}
  else c.say('Pull all the way round to the gold stop, or just tap the number.');
  dial.getBoundingClientRect();dial.style.transition=c.calm?'none':'transform .24s ease-out';turn(0);
 };
 dial.onclick=e=>{if(e.detail===0&&e.target.closest('button'))enter(+e.target.closest('button').dataset.i)};
 del.onclick=()=>{v=v.slice(0,-1);c.fx('tap');c.save({v});paint()};
 paint();
 return {solve(){drag=null;turn(0);v=answer;paint()},destroy:noop};
});

// Fold the daisy into a 1-stroke sketch, drawn on the tram's condensation.
Cab.add('light',{'3c':{title:'A daisy in the mist',aim:'Sketch the flower on the misty glass. Start where the leaf meets the stem. Tap from dot to dot. Use every line once.',hint:'Start where the stem meets the leaf. Go around the leaf, then up to the centre. Draw each petal out and back to the centre.'}},c=>{
 const el=c.el;
 const center=[150,119],points=[center],edges=[];
 for(let i=0;i<5;i++){
  const a=i*Math.PI*2/5;
  for(let d of [-.36,.36])points.push([150+99*Math.sin(a+d),119-99*Math.cos(a+d)]);
  edges.push([0,i*2+1],[i*2+1,i*2+2],[i*2+2,0]);
 }
 points.push([150,207],[150,278],[224,232]);edges.push([0,11],[11,12],[11,13],[13,12]);
 let path=c.saved?.path||[],pointer=null;
 const used=(a,b)=>path.some((v,i)=>i&&(path[i-1]===a&&v===b||path[i-1]===b&&v===a));
 function draw(){
   const last=path.at(-1),line=(a,b,cls)=>'<line class="'+cls+'" x1="'+points[a][0]+'" y1="'+points[a][1]+'" x2="'+points[b][0]+'" y2="'+points[b][1]+'"/>';
   const dots=points.map(([x,y],i)=>'<button data-i="'+i+'" aria-label="Dot '+(i+1)+'" style="left:'+x/3+'%;top:'+y/3+'%" class="'+(last===i?'at':path.includes(i)?'used':'')+'"><i></i></button>').join('');
   write(el,'<div class="st-glass" style="background-image:linear-gradient(#081418a6,#081418c4),url('+c.pic('n32')+')">'+
   svg('0 0 300 300',join(edges,([a,b])=>line(a,b,used(a,b)?a>=11||b===11?'g':'y':'u')))+dots+'</div><div class="st-draw"><span>'+Math.max(path.length-1,0)+' / '+edges.length+' lines</span><button data-i="-1">Undo</button></div>');
   if(path.length===edges.length+1)c.win('A daisy in the window. Tonight’s date is on.');
 }
 function mark(i){
  if(el.inert)return;
  const p=path.at(-1);if(i===p)return;
  if(i<0)path.pop();
  else if(p==null||edges.some(e=>e.includes(i)&&e.includes(p))&&!used(p,i))path.push(i);
  else{c.say('Follow a dotted line. Undo lets you go back.');return}
  c.fx('tap');c.save({path});draw();
  if(path.length<=edges.length)c.say(path.length&&!edges.some(e=>e.includes(path.at(-1))&&!used(...e))?'No way out here. Try Undo or Reset.':'');
 }
 el.style.touchAction='none';
 const on=e=>{const b=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-i]');if(b&&el.contains(b))mark(+b.dataset.i)};
 el.onpointerdown=e=>{if(e.target.closest('.st-glass')){pointer=e.pointerId;el.setPointerCapture(pointer);on(e)}};
 el.onpointermove=e=>{if(e.pointerId===pointer)on(e)};
 el.onpointerup=el.onpointercancel=()=>pointer=null;
 el.onclick=e=>{if(e.target.closest('[data-i="-1"]'))mark(-1);else if(!e.detail&&e.target.closest('[data-i]'))mark(+e.target.closest('[data-i]').dataset.i)};
 draw();
 return {solve(){path=[11,12,13,11,0,1,2,0,3,4,0,5,6,0,7,8,0,9,10,0];draw()},destroy:noop};
});

// Join an interrupted message from short clips, played in the chosen order.
Cab.add('edit',{
 '3d':{title:'Kit’s tape',aim:'Kit left a tape with her note. Tap the strips to put her question back together. Tap a strip above to take it out.',hint:'Begin with “Can we”. Kit wants to protect the couple’s privacy.'},
 '8b':{title:'The broken signal',aim:'You lost bits of the caller’s message under a bridge. Tap the strips in order to piece it together.',hint:'Start with “Could you”. He wants three tickets each night, not thirty.'}
},c=>{
 const el=c.el,early=c.key==='3d';
 const clips=early?['Can we','tell this','story','without','giving them','away?','while','where they']:['Could you','save three','seats for','my staff','every night','this month?','save thirty','my train'];
 const order=early?[3,6,1,5,2,4,7,0]:[3,7,2,0,5,1,6,4];
 const correct=range(6);
 let chosen=c.saved?.chosen||[];
 function paint(){
  const strip=i=>'<button data-i="'+i+'" class="st-strip">'+clips[i]+'</button>';
  write(el,'<div class="st-edit"><div class="st-tape"><i></i><span>FM · 37<br>TYPE I</span><i></i></div>'+
   title('MESSAGE',chosen.length+' / 6')+'<div class="st-words">'+join(chosen,strip)+(chosen.length<6?'<i></i>':'')+'</div>'+
   '<div class="st-tray">'+join(order.filter(i=>!chosen.includes(i)),strip)+'</div><button class="st-test" data-i="-1" '+(chosen.length===6?'':'disabled')+'>Check the tape</button></div>');
  c.save({chosen});
 }
 function done(){paint();c.win(early?'Kit wants the story. She can leave out the names.':'Three seats every night. Who’s calling?')}
 action(el,i=>{
  if(i<0){
   if(same(chosen,correct))done();
   else {let n=chosen.findIndex((v,j)=>v!==j);c.miss(n?'Keep the first '+n+' strip'+(n>1?'s':'')+'. Try a different strip next.':'Try starting with “'+clips[0]+'”.');}
   return;
  }
  if(chosen.includes(i))chosen.splice(chosen.indexOf(i),1);
  else if(chosen.length<6)chosen.push(i);
  else {c.say('Tap a strip in the message to take it out.');return}
  c.fx('tap');c.say('');paint();
 });
 paint();return {solve(){chosen=correct;done()},destroy:noop};
});

Cab.add('power',{
 '4b':{title:'Track lights',aim:'Some signals have gone dark. Light all nine lamps to see the work tram’s turn. Each switch flips its own lamp and the ones directly beside it, above and below.',hint:'Press the centre, then the two lamps on the bottom corners. If you’ve already started, reset first.'},
 '6a':{title:'Faulty relay',aim:'The cab relay is cutting out. Switch every lamp on. Each switch also flips the lamps immediately above, below, left and right.',hint:'After a reset, press the two top corners, then the two middle switches in the bottom row. Finish at row two, column three.'}
},c=>{
 const el=c.el,small=c.key==='4b',cols=small?3:4;
 const all=range(cols*3),answer=small?[4,6,8]:[0,3,9,10,6];
 let active=c.saved?.active||[];
 const affects=(i,j)=>Math.abs(i%cols-j%cols)+Math.abs(Math.floor(i/cols)-Math.floor(j/cols))<=1;
 function draw(){
  const on=all.filter(i=>answer.concat(active).filter(j=>affects(i,j)).length%2===0);
  write(el,'<div class="st-power">'+title(small?'SIGNAL BOX 04':'GARAGE · RELAY 6',on.length+' / '+all.length+' LIT')+
    '<div class="st-panel" style="--cols:'+cols+'">'+join(all,i=>'<button data-i="'+i+'" aria-label="Lamp '+(i+1)+'" aria-pressed="'+on.includes(i)+'"><i></i><small>'+(i+1)+'</small></button>')+'</div>'+
    '<div class="st-volts"><span>−</span><b style="width:'+on.length/all.length*82+'%"></b><span>+</span></div></div>');
  if(on.length===all.length)c.win(small?'The lights come on. Control is calling you back.':'All twelve contacts work. Bo’s still on the line.');
 }
 action(el,i=>{active=active.includes(i)?active.filter(j=>i!==j):active.concat(i);c.fx('tap');c.save({active});draw()});
 draw();return {solve(){active=answer;draw()},destroy:noop};
});

// A small deduction puzzle. No advance knowledge of the story is needed.
Cab.add('seat',{
 '5a':{title:'The back bench',aim:'Four passengers left things on the back seat. Tap an item, then its place on the bench. Tap a placed item to move it.',hint:'The hat is at the far left. The umbrella belongs between the hat and the watch.'},
 '8a':{title:'Left behind',aim:'Five regulars, five things on the seat. Use their clues to put each item back where it was. Tap an item, then a seat.',hint:'The glasses go in the middle. Put the camera at the far left and the key between them.'}
},c=>{
 const small=c.key==='5a',el=c.el,ans=small?[4,0,2,3]:[5,1,3,4,0],pile=small?[2,3,0,4]:[1,4,0,5,3];
 const clues=small?['The glasses were at the far right.','The hat was at the other end.','The umbrella was just left of the watch.']:['The glasses were in the middle.','The camera and umbrella were at opposite ends.','The key was just to the right of the camera.','The hat was next to the umbrella.'];
 let seats=c.saved?.seats||ans.map(()=>-1),picked=c.saved?.picked??-1;
 function draw(){
  write(el,'<div class="st-seat" style="--cols:'+ans.length+'">'+title('LOWER DECK','BACK BENCH')+'<div class="st-bench">'+join(seats,(v,i)=>'<button data-i="'+i+'" aria-label="Seat '+(i+1)+', '+(v>=0?names[v]:'empty')+'">'+(v>=0?stamp(v):'<b>'+(i+1)+'</b>')+'</button>')+'</div><div class="st-things">'+
   join(pile,i=>'<button data-i="'+(i+20)+'" aria-pressed="'+(picked===i)+'" '+(seats.includes(i)?'disabled':'')+'>'+stamp(i)+'<small>'+['Umbrella','Key','Watch','Glasses','Hat','Camera'][i]+'</small></button>')+
   '</div><ul>'+join(clues,x=>'<li>'+x+'</li>')+'</ul><button class="st-test" data-i="99" '+(seats.includes(-1)?'disabled':'')+'>Check the bench</button></div>');
 }
 function done(){draw();c.win('Everyone’s got their things back.');}
 action(el,i=>{
  if(i===99){if(same(seats,ans))done();else c.miss('One of the clues doesn’t fit. Tap an item on the bench to move it.');return}
  if(i>=20)picked=picked===i-20?-1:i-20;
  else if(seats[i]!==-1||picked!==-1){const old=seats[i];seats[i]=picked;picked=old}
  else {c.say('Pick something from the row below first.');return}
  c.fx('tap');c.save({seats,picked});draw();c.say(picked>=0?names[picked]+' selected. Tap a seat.':'');
 });
 draw();return {solve(){seats=ans;picked=-1;done()},destroy:noop};
});
})();
