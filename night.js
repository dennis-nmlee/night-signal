'use strict';
(()=>{
const $=s=>document.querySelector(s), app=$('#app'), panel=$('#panel');
const icons={
 sound:'<path d="M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8M19 5q7 7 0 14"/>',
 mute:'<path d="M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6"/>',
 gear:'<path d="M4 7h9m4 0h3M4 17h3m4 0h9"/><circle cx="15" cy="7" r="2.5"/><circle cx="9" cy="17" r="2.5"/>',
 log:'<path d="M3 4q5-1 9 2 4-3 9-2v15q-5-1-9 2-4-3-9-2zM12 6v15"/>',
 go:'<path d="M3 12h17m-7-7 7 7-7 7"/>',
 tram:'<rect x="5" y="5" width="14" height="13" rx="2"/><path d="M8 2h8m-4 0v3m0 0v6m-7 0h14M9 18l-3 4m9-4 3 4M8 21h8M9 14.5h.1m5.9 0h.1"/>',
 cross:'<path d="M5 5l14 14M5 19 19 5"/>',
 radio:'<path d="M2 11v2m4-5v8m4-13v18m4-15v12m4-9v6m4-4v2"/>',
 pin:'<path d="M6 3h12v18l-6-4-6 4z"/>',
 ticket:'<path d="M3 5h18v4a3 3 0 0 0 0 6v4H3v-4a3 3 0 0 0 0-6zM15 7v2m0 2v2m0 2v2"/>',
 check:'<path d="M4 12l5 5L20 6"/>',
 hint:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 2.8q-1 .2-1 2M12 17h.05"/>',
 menu:'<path d="M4 6h16M4 12h16M4 18h16"/>'
};
const icon=n=>'<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7">'+icons[n]+'</svg>';
const asset=f=>window.ASSETS?.[f]||f+'?v=4', pic=s=>asset(s+'.webp'), num=n=>String(n).padStart(2,'0');
const names=['Locals','Proof','Crew'], goals=['Word gets around','It’s in writing','The crew will help'];
const stage=['scene','tram','scene','radio','scene','tram','scene','tram','case','scene','choice','result','end','end','ticket'];
const slot={1:0,5:1,7:2,3:3,8:4}, scenes=[0,2,4,6,9];
const fresh=()=>({c:0,p:0,saved:null,choices:[],wins:{},last:null,ending:null,started:false});
let state=fresh(),book={sound:true,volume:80,motion:true,large:false,unlocked:[],medals:{},furthest:0},cached=true;
const types=Cab.check();
const key='night-signal-37-v2';
function restore(d){
 const g=d?.game;
 if(!g || !Number.isInteger(g.c) || !STORY[g.c] || !Number.isInteger(g.p) || g.p<0) return;
 state={...fresh(),...g};
 Object.assign(book,d.book);
 // Each new slot identifies the old card it contains. Migrate once, including
 // partially answered puzzles, without resetting attempts or help.
 const order=STORY[g.c].legacyOrder;
 if((d.schema??2)<3 && g.p===8 && Array.isArray(g.saved?.sel) && Array.isArray(order)){
  state.saved.sel=g.saved.sel.map(i=>order.indexOf(i)).filter(i=>i>=0);
 }
 // v2 could count repeated practice submissions as campaign steps. Preserve
 // the earned result, or return to the decision if no reply was ever made.
 if((d.schema??2)<4){
  // Keep every completed position, score and story choice. A replaced game
  // starts on a clean board. The unchanged ones keep their input.
  const kind=Cab.job(g.c,g.p)?.type;
  if(kind==='radio'&&g.saved){
    const want=g.c===4?1:0;
    state.saved=g.saved.b===want?{...g.saved,b:0}:null;
  }else if(kind && !['case','route'].includes(kind))state.saved=null;
  // An older shift may already have played all its maps, radios or cases.
  // Don't ask it to repeat them again. Unplayed jobs stay in free practice.
  state.retired=[];
  for(const [type,nums] of [['route',[0,1,2]],['radio',[3]],['case',[4]]]){
   const played=Object.keys(state.wins).filter(k=>nums.includes(+k.split('-')[1])).length;
   let left=Math.max(0,2-played);
   for(let c=g.c;c<8;c++)for(const p of Cab.phases){
    if(c===g.c&&p<g.p)continue;
    if(Cab.job(c,p).type===type&&left--<=0)state.retired.push(c+'-'+p);
   }
  }
 }
 if(g.p>=11){
  const final=g.c===STORY.length-1;
  const hasEnding=final && Number.isInteger(g.ending) && !!ENDINGS[g.ending];
  state.p=final?(hasEnding?Math.min(14,Math.max(12,g.p)):10):
   ([0,1,2].includes(g.choices?.[g.c])?11:10);
  state.saved=null;
  if(!hasEnding)state.ending=null;
 }
}
function skipRetired(){
 while(state.retired?.includes(state.c+'-'+state.p)){
  const k=state.c+'-'+slot[state.p];
  const mark={perfect:false,legacy:true};state.wins[k]=mark;book.medals[k]??=mark;
  state.saved=null;state.p++;
 }
}
try{restore(JSON.parse(localStorage.getItem(key)));skipRetired()}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify({schema:4,game:state,book}))}catch{cached=false}}
let home=true,destroy=null,practice=null,track='menu',menuType='',revision=null;
const game=()=>practice||state;
const score=(cho=state.choices)=>names.map((_,i)=>cho.filter(v=>v===i).length);
const stars=(wins=state.wins)=>Object.values(wins).filter(w=>w.perfect).length;
const first=(s)=>s.split('|').map(p=>'<p>'+p+'</p>').join('');
const btn=(id,title,cls='cta')=>'<button class="'+cls+'" data-do="'+id+'">'+title+(cls==='cta'?icon('go'):'')+'</button>';
const tool=(id,n,name)=>'<button class="tool" data-do="'+id+'" aria-label="'+name+'" title="'+name+'">'+icon(n)+'</button>';
const soundBtn=()=>tool('sound',book.sound?'sound':'mute',book.sound?'Mute sound':'Enable sound');
function audioStart(){
 if(book.sound && !Score.enabled){Score.volume(book.volume/100);Score.enable(true)}
}
function music(s,rain=true){track=s;Score.music(s);Score.rain(rain)}
function prefs(){
 document.body.classList.toggle('calm',!book.motion);
 document.body.classList.toggle('big',!!book.large);
}
const rail=(c,p)=>'<div class="rail" aria-label="Chapter '+(c+1)+' of 8">'+STORY.map((d,i)=>'<i class="'+(i<c?'done':i===c?'here':'')+'"></i>').join('')+'</div>';
const badge=(k,n)=>'<span class="badge b'+k+'">'+names[k]+' '+n+'</span>';
const support=(ch=state.choices)=>'<div class="support">'+score(ch).map((v,k)=>badge(k,v)).join('')+'</div>';
function header(g){
 const d=STORY[g.c];
 return '<header><button class="station" data-do="'+(practice?'return':'log')+'">'+icon(practice?'cross':'tram')+'<span>'+(practice?'End practice':num(g.c+1)+' &nbsp; '+d.place)+'</span></button>'+rail(g.c,g.p)+'<nav>'+(practice?'':tool('log','log','Shift log'))+soundBtn()+tool('options','menu','Menu')+'</nav></header>';
}
function cover(){
 music('menu');
 let has=state.started,done=state.p>=12;
 return '<section class="cover"><div class="poster" style="background-image:url('+pic('hero')+')"></div><div class="rain"></div><div class="shade"></div>'+
 '<header class="front"><div class="location">'+icon('tram')+' HONG KONG <i></i> 2035</div><nav>'+soundBtn()+tool('options','gear','Settings')+'</nav></header>'+
 '<div class="hero"><img class="logo" src="'+asset('logo.svg')+'" alt="Night Signal 夜行電車">'+
 '<div class="pitch">'+(has?(done?'Shift complete<br>'+book.unlocked.length+' of 7 endings found':'Chapter '+num(state.c+1)+' · '+STORY[state.c].place+'<br>'+STORY[state.c].title):'You drive the last tram.<br>People forget you can hear them.')+'</div>'+
 '<div class="entry">'+btn('play',has?(done?'View ending':'Resume shift'):'Start shift')+btn(has?'log':'help',icon(has?'log':'hint')+(has?'Shift log':'How to play'),'link')+'</div></div>'+
 '<footer><span>'+(has&&!done?'CH. '+num(state.c+1)+' / 08':'8 CHAPTERS &nbsp;·&nbsp; 40 PUZZLES')+'</span><span>'+(!cached?'SESSION ONLY':has?'SAVED ON THIS DEVICE':'')+'</span></footer></section>';
}
function toast(c,p){
 const prev=slot[p-1],r=state.wins[c+'-'+prev];if(!r||r.legacy)return '';
 const j=Cab.job(c,p-1);
 if(j?.mount)return '<div class="toast '+(r.perfect?'gold':'')+'">'+(r.perfect?'✦ ':'✓ ')+j.title+'</div>';
 return '<div class="toast '+(r.perfect?'gold':'')+'">'+(r.perfect?'✦':'✓')+' '+(prev===3?(r.perfect?'Clear signal':'Signal found'):prev===4?(r.perfect?'Right first time':'Case solved'):(r.perfect?'Perfect route':'Route clear')+' · '+r.moves+' turns')+'</div>';
}
function cinematic(art,kicker,title,words,next,heading,stamp=''){
 return '<section class="cinema"><div class="still '+(/^(n11|n20|n21|n22|n31|n43|n51|n52|n61|n70|n81|n83|day[124578]|two|full|mike|bus|staff|oranges|ledger|audition|lost|daisy|cook|van|card|signed|files|workshop|roster|notice|boots|n82|crowd|tart|tea|n80|n13|n73|n72|n33)$/.test(art)?'wide':'')+'" data-art="'+art+'" style="--scene:url('+pic(art)+')"><img src="'+pic(art)+'" alt="">'+(heading||'')+'</div>'+
 '<article class="prose">'+stamp+'<div class="kicker">'+kicker+'</div><h1>'+title+'</h1>'+first(words)+btn('next',next)+'</article></section>';
}
function wordsFor(c,i){
 const words=STORY[c].scenes[i][3],follow=STORY[c].follow;
 if(!follow||i!==follow[0])return words;
 const line=follow[1][state.choices[c-1]];
 return line?words+'|'+line:words;
}
function scene(g,d){
 const idx=scenes.indexOf(g.p),s=d.scenes[idx];
 const job=Cab.job(g.c,g.p+1);
 const label=idx===4?(g.c===7?'Talk to Lan':'Choose what to say'):state.retired?.includes(g.c+'-'+(g.p+1))?'Continue':job.type==='route'?(g.c===0?'Start the run':'Plan the route'):job.type==='radio'?'Tune the radio':job.title;
 const chapter=idx===0?'<div class="chapter"><small>'+d.clock+' &nbsp; / &nbsp; '+d.zh+'</small><strong>'+d.title+'</strong></div>':'';
 return cinematic(s[0],s[1],s[2],wordsFor(g.c,idx),label,chapter,toast(g.c,g.p));
}
function desk(g,d,kind){
 const t=slot[g.p],job=Cab.job(g.c,g.p),title=job.title;
 const cap=practice?'Practice':(Cab.phases.indexOf(g.p)+1)+' / 5';
 const art=job.type==='wipe'?d.art:kind==='radio'?'radio':kind==='case'?d.scenes[3][0]:kind==='tram'?d.art:d.scenes[Math.min(3,Cab.phases.indexOf(g.p))][0];
 return '<section class="desk"><aside><img src="'+pic(art)+'" alt=""><div class="asideInfo"><div class="kicker">'+d.clock+' &nbsp; / &nbsp; '+d.zh+'</div><h2>'+d.place+'</h2><div class="sub">'+d.title+'</div><div class="checks">'+[0,3,1,2,4].map(i=>'<div class="'+(i===t?'now':state.wins[g.c+'-'+i]?'past':'')+'"><b>'+(state.wins[g.c+'-'+i]?'✓':'')+'</b>'+Cab.bySlot(g.c,i).title+'</div>').join('')+'</div></div></aside>'+
 '<div class="board"><div class="boardtop"><div class="kicker">'+icon(kind==='case'?'pin':kind==='cab'?'ticket':kind)+' '+cap+'</div><h1>'+title+'</h1></div><div id="module"></div></div></section>';
}
function record(g,result){
 if(g!==game() || slot[g.p]===undefined)return;
 const id=g.c+'-'+slot[g.p];
 if(!book.medals[id]?.perfect)book.medals[id]=result;
 if(!practice) {
  state.wins[id]=result;state.saved=null;
  if(g.p===8&&Cab.job(g.c,g.p).type==='case'){state.p++;save();return}
  advance();
 } else {
  save();practice=null;
  // Remove all controls and callbacks from the completed practice board
  // before opening the prize or letting the player switch dialogs.
  render();
  openPanel('prize',result.perfect?'Perfect run':'Practice complete','<p>'+STORY[g.c].place+' · '+Cab.job(g.c,g.p).title+'</p><p>Your shift is saved where you left it.</p>'+btn('return','Return to shift')+btn('practiceList','More practice','line'),true);
 }
}
function evidence(g,d){
 const [title,q,docs,ok,why]=d.case, m=$('#module');let x=g.saved||{sel:[],miss:0,help:false,feedback:false};g.saved=x;
 function show(){
  m.innerHTML='<div class="evidence"><p class="q">'+q+'</p><div class="docs">'+docs.map(([name,line,reason],i)=>{
   let sel=x.sel.includes(i);
   return '<button class="doc" data-card="'+i+'" aria-pressed="'+sel+'"><span><b>'+name+'</b><i>'+(sel?'✓':String.fromCharCode(65+i))+'</i></span>'+line+(x.feedback&&sel?'<em>'+reason+'</em>':'')+'</button>'
  }).join('')+'</div><p class="report" aria-live="polite">'+(x.feedback?'Those two don’t answer the question. Try another pair.':x.help?'Look closely at '+docs[ok[0]][0]+'. Which other clue goes with it?':x.sel.length+' / 2 selected · Choose two clues.')+'</p><div class="row"><button class="line" id="clue">'+(x.help?'Show pair':'Hint')+'</button><button class="cta" id="pair" '+(x.sel.length!==2?'disabled':'')+'>Check pair '+icon('go')+'</button></div></div>';
  m.querySelectorAll('[data-card]').forEach(b=>b.onclick=()=>{let idx=+b.dataset.card;
   if(x.sel.includes(idx))x.sel=x.sel.filter(i=>i!==idx);
   else {if(x.sel.length===2)x.sel.shift();x.sel.push(idx)}
   x.feedback=false;Score.fx('tap');save();show();
  });
  $('#clue').onclick=()=>{if(x.help)x.sel=[...ok];x.help=true;x.feedback=false;show();save()};
  $('#pair').onclick=()=>{
   if(!ok.every(i=>x.sel.includes(i))){Score.fx('error');x.feedback=true;x.miss++;save();show();return}
   Score.fx('win');record(g,{perfect:!x.miss&&!x.help,hints:+x.help});
   if(g===state)render();
  };
 }
 show();
}
function choices(g,d){
 const last=g.c===7,values=score(),opts=last?FINALS:d.options;
 const info=last?[
   values[0]>=2?'May’s found someone to cover the shop.':'No one can cover the shop before nine.',
   values[1]>=2?'The clerk signed your 12:21 arrival slip.':'Only your notebook says 12:21.',
   values[2]>=2?'Bo has a second team every night.':'Bo borrowed a team for one night.'
 ].join(' '):g.c===0?'Each reply earns one point. Two of each will open an extra ending.':'Pick one reply. It changes who can help later.';
 const stakes=last?[
   values[1]>=3?'You have everyone’s work schedule.':'You only have one night’s count.',
   values[0]>=3?'The regulars will bring friends.':'You’ll be relying on callers.',
   values[1]>=2?'You can track overtime too.':'No one is tracking overtime.',
   'The baker can sign before nine.'
 ]:[];
 return '<section class="decision"><div class="decidePicture" data-art="'+d.scenes[4][0]+'" style="--scene:url('+pic(d.scenes[4][0])+')"><img src="'+pic(d.scenes[4][0])+'" alt=""></div><article><div class="kicker">'+(last?'Friday morning &nbsp; / &nbsp; East Depot':'On the day shift &nbsp; / &nbsp; '+num(g.c+1)+' of 07')+'</div><h1>'+(last?'What do you tell Lan?':d.choice)+'</h1><p>'+info+'</p><div class="team">'+support()+btn('allies','Details','textlink')+'</div>'+
 opts.map(([title,desc],i)=>{
 const lock=last&&((i===2&&values[2]<3)||(i===3&&Math.min(...values)<2));
 return '<button class="option" '+(lock?'disabled':'data-do="choose'+i+'"')+'><span><strong>'+title+'</strong><small>'+(lock?(i===2?'Needs 3 Crew':'Needs 2 each in Locals, Proof and Crew'):desc+(last?'<span class="stakes">'+stakes[i]+'</span>':''))+'</small></span>'+(last?(lock?'◇':icon('go')):badge(i,'+1'))+'</button>'
 }).join('')+'</article></section>';
}
function endingFor(i,counts=score()){return [counts[1]>=3?1:0,counts[0]>=3?3:2,counts[1]>=2?5:4,6][i]}
function aftermath(g,d){
 const k=g.choices[g.c],opt=d.options[k],un=score()[k];
 return cinematic(opt[3],names[k]+' +1 &nbsp; / &nbsp; '+goals[k],opt[0],opt[2],g.c===6?'Try the new time':'Next chapter',null,un===2||un===3?'<div class="toast gold">✦ '+names[k]+' '+un+' · '+(un===2?['May can call in a favour','The clerk will sign your times','Bo can get a second team']:['The regulars will bring friends','You can check work schedules','The crew will try a month'])[k]+'</div>':'');
}
function epilogue(g){
 const [name,art,h,body,endArt,time,h2,body2]=ENDINGS[g.ending];
 return g.p===12?cinematic(art,'Ending &nbsp; / &nbsp; '+name,h,body,'What happened next'):
 cinematic(endArt,time,h2,body2,'Collect your ticket');
}
function ticket(){
 const s=stars();
 return '<section class="curtain" style="background-image:linear-gradient(#041012af,#041012de),url('+pic('hero')+')"><article class="stub"><div class="kicker">'+icon('tram')+' NIGHT SIGNAL &nbsp; / &nbsp; 夜行電車</div><h1>'+ENDINGS[state.ending][0]+'</h1><p>Ending '+num(state.ending+1)+' of 07 &nbsp; · &nbsp; '+book.unlocked.length+' found</p><div class="perf"><b>'+Object.keys(state.wins).length+'<small>Puzzles</small></b><b>8<small>Chapters</small></b><b>'+s+'<small>Perfect / 40</small></b></div><p class="note">'+(s>=25?'A note from Fong falls out of your pocket. “You still owe me for the trousers.”':'WESTERN MARKET &nbsp; → &nbsp; EAST DEPOT')+'</p>'+btn('remix','Explore other endings')+btn('log','Shift log','line')+btn('home','Title screen','link')+'</article></section>';
}
function advance(){
 if(state.p===11){state.c++;state.p=0}
 else state.p++;
 skipRetired();
 state.saved=null;
 book.furthest=Math.max(book.furthest,state.c);
 save();render();
}
function cleanup(){if(typeof destroy==='function')destroy();destroy=null}
function render(){
 cleanup();prefs();
 const g=game(),job=Cab.job(g.c,g.p),k=job?(job.mount?'cab':job.type==='route'?'tram':job.type):stage[g.p],d=STORY[g.c];
 const intro=home&&!practice;
 app.className=intro?'intro':'play '+k;
 if(intro){delete app.dataset.slot;app.innerHTML=cover()}
 else{
  music(g.p>=9?'dawn':g.p===0?'menu':k==='tram'?(g.c>2?'danger':'route'):k==='radio'?'route':'memory',g.p<9);
  let block;
  if(k==='scene')block=scene(g,d);
  else if(k==='choice')block=choices(g,d);
  else if(k==='result')block=aftermath(g,d);
  else if(k==='end')block=epilogue(g);
  else if(k==='ticket')block=ticket();
  else block=desk(g,d,k);
  app.innerHTML=header(g)+block;
  if(job)app.dataset.slot=job.key;else delete app.dataset.slot;
  const at=g.p;
  let opts={sound:Score.fx,saved:g.saved,calm:!book.motion||matchMedia('(prefers-reduced-motion: reduce)').matches,
    paused:()=>panel.open,pic,onSave:data=>{if(g===game()&&g.p===at){g.saved=data;if(!practice)save()}},
    onWin:r=>{if(g===game()&&g.p===at)record(g,r)}};
  if(k==='cab')destroy=Cab.mount($('#module'),job,opts);
  if(k==='tram')destroy=Routes.mount($('#module'),g.c*3+slot[g.p],opts);
  if(k==='radio')destroy=Tuner.mount($('#module'),g.c,opts);
  if(k==='case')evidence(g,d);
  if(g.p===9){
    const a=$('.prose');a.querySelector('h1').insertAdjacentHTML('beforebegin','<div class="proof">'+d.case[4]+'</div>');
  }
 }
 window.scrollTo(0,0);
 const heading=$('h1');if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true})}
}
function closePanel(){
 if(panel.open)panel.close();
 menuType='';
}
function openPanel(type,title,body){
 menuType=type;
 panel.innerHTML='<div class="dialogtop"><h2 id="modalTitle">'+title+'</h2>'+tool('close','cross','Close')+'</div><div class="inside">'+body+'</div>';
 if(!panel.open)panel.showModal();
 panel.scrollTop=0;
}
function allies(){
 return '<p>Each daytime choice adds a point. You keep every point until the end.</p>'+support()+
 '<p><b>Locals</b> · With 2 points May can find someone to cover a shift. With 3 the regulars bring their friends to Kit’s show.</p><p><b>Proof</b> · With 2 points the clerk will sign your times and you can check overtime. With 3 you also have everyone’s work schedule.</p><p><b>Crew</b> · With 2 points Bo can put together a second team. With 3 the garage will try a new plan for a month.</p><p><b>Two of each</b> brings all three groups together. Once you finish, change earlier replies to try all seven endings.</p>';
}
function help(){
 openPanel('help','Your night shift','<p>You’re Kai Lau. You used to fix trams in Hong Kong. Now you drive number 37. At night you listen to the passengers. By day you decide who gets to hear what you heard.</p>'+
 '<h3>Five jobs a chapter</h3><p>There are 40 puzzles and '+Object.keys(types).length+' ways to play. Each comes up once or twice. Look for the short instructions above each job.</p>'+
 '<h3>Stuck?</h3><p>Tap Hint for a tip. Tap again for help finishing. You can always finish the story. Stars are just for fun.</p>'+
 '<p>On a route, collect the gold diamonds and reach the square. On the radio, line up the two waves. When you see four clues, pick the two that answer the question.</p>'+
 '<p>Your place is saved in this browser. Open the shift log to read past scenes or replay a finished puzzle by choice. Replays won’t change your story.</p>'+btn('close','Got it'));
}
function log(){
 let list='<div class="team">'+support()+btn('allies','Support','textlink')+'</div>';
 for(let i=0;i<=state.c;i++){
  const d=STORY[i],decision=state.choices[i],now=state.c===i;
  list+='<details '+(now?'open':'')+'><summary>'+num(i+1)+' &nbsp; '+d.place+'</summary><div class="recap"><b>'+d.title+'</b>'+
  (state.wins[i+'-4']?'<p>'+d.case[4]+'</p>':'<p>Shift in progress</p>')+
  (decision!=null?'<p>'+badge(decision,'+1')+' '+d.options[decision][0]+'</p>':'')+
  btn('read'+i,'Read scenes','line')+'</div></details>';
 }
 openPanel('log','Shift log',list+'<p>'+stars()+' perfect this shift · '+stars(book.medals)+' best of 40</p>'+
 btn('practiceList','Replay puzzles','line')+(book.unlocked.length?btn('gallery','Ending collection','line'):'')+(state.p>=12?btn('remix','Explore other endings'):''));
}
function read(i){
 const d=STORY[i],val=state.choices[i];
 openPanel('read',d.place,d.scenes.map(([a,b,h,words],k)=>i===state.c&&state.p<scenes[k]?'':'<h3>'+h+'</h3>'+first(wordsFor(i,k))).join('')+(val==null?'':'<h3>'+d.options[val][0]+'</h3><p>'+d.options[val][1]+'</p><p>'+d.options[val][2]+'</p>')+btn('log','Back to log','line'));
}
function options(){
 openPanel('options',home?'Settings':'Pause menu',(!home?btn('close','Resume'):'')+
 '<label class="setting">Sound <input type="checkbox" id="sound" '+(book.sound?'checked':'')+'></label>'+
 '<label class="setting">Volume <input type="range" id="vol" min="0" max="100" value="'+book.volume+'"></label>'+
 '<label class="setting">Atmospheric motion <input type="checkbox" id="motion" '+(book.motion?'checked':'')+'></label>'+
 '<label class="setting">Larger story text <input type="checkbox" id="large" '+(book.large?'checked':'')+'></label>'+
 btn('help','How to play','line')+(state.started&&!practice?btn('log','Shift log','line'):'')+
 btn('credits','Credits & music','line')+(practice?btn('return','End practice','line'):!home?btn('home','Save & exit to title','line'):'')+
 (state.started&&!practice?btn('restart','New shift','link'):'')+'<p class="fine">'+(cached?'Autosaves in this browser on this device.':'Saving unavailable. Keep this tab open.')+'</p>');
 for(let k of ['sound','motion','large'])$('#'+k).onchange=e=>{book[k]=e.target.checked;prefs();save();if(k==='sound')switchSound()};
 $('#vol').oninput=e=>{book.volume=+e.target.value;Score.volume(book.volume/100);save()};
}
function switchSound(){
 if(book.sound)audioStart();else Score.enable(false);
 const sound=app.querySelector('[data-do="sound"]');if(sound)sound.outerHTML=soundBtn();save()
}
function practiceMenu(){
 let s='';
 STORY.forEach((d,i)=>{
  let list=[0,3,1,2,4].map(j=>{
   let id=i+'-'+j,res=book.medals[id];
   if(!res)return '';
   return btn('try'+id,(res.perfect?'✦ ':'✓ ')+Cab.bySlot(i,j).title,'line');
  }).join('');
  if(list)s+='<details><summary>'+num(i+1)+' &nbsp; '+d.place+'</summary>'+list+'</details>';
 });
 openPanel('practiceList','Replay puzzles',s?'<p>Only replay the jobs you want. Your story stays where you left it. ✦ means perfect.</p>'+s:'<p>Finish a puzzle to unlock free practice.</p>');
}
function remix(reset=false){
 if(reset)revision=[...state.choices];
 let counts=score(revision);
 let html='<p>Change any reply, then talk to Lan again. You’ll keep your puzzle scores and the endings you’ve seen.</p><div class="team">'+support(revision)+'</div>';
 revision.forEach((v,i)=>{html+='<label class="selectrow">'+STORY[i].place+'<select data-revise="'+i+'">'+names.map((n,j)=>'<option value="'+j+'" '+(v===j?'selected':'')+'>'+n+' · '+STORY[i].options[j][0]+'</option>').join('')+'</select></label>'});
 html+='<p id="gatehint">Three passes · '+(Math.min(...counts)>=2?'ready':'needs 2 each')+'<br>Work schedules · '+(counts[1]>=3?'ready':'needs 3 Proof')+'<br>Friends at the stop · '+(counts[0]>=3?'ready':'needs 3 Locals')+'<br>Overtime records · '+(counts[1]>=2?'ready':'needs 2 Proof')+'<br>One-month test · '+(counts[2]>=3?'ready':'needs 3 Crew')+'</p>'+btn('gate','Talk to Lan again');
 let position=reset?0:panel.scrollTop;
 openPanel('remix','Change your replies',html);panel.scrollTop=position;
 panel.querySelectorAll('select').forEach(s=>s.onchange=()=>{revision[+s.dataset.revise]=+s.value;remix()});
}
function credits(){
 openPanel('credits','Night Signal','<div class="kicker">夜行電車 &nbsp; / &nbsp; Hong Kong 2035</div><p>A story about the people on a Hong Kong tram. The people and tram service are fictional. The routes are puzzles.</p><h3>Original score</h3><p>Created with Sound. Mixed for transitions, volume and looping. Tap a track to listen.</p>'+
 ['Night Signal','Switch Points','Crossing Time','An Upstairs Light','First Morning'].map((s,i)=>btn('song'+i,icon('radio')+' '+s,'line')).join('')+
 '<p>Story, software and art direction by OpenAI Codex. Illustrations generated with OpenAI image generation. Title lettering based on Bebas Neue and Noto Serif HK.</p>');
}
function action(id){
 if(!id)return;
 if(id==='sound'){book.sound=!book.sound;switchSound();return}
 audioStart();Score.fx('tap');
 if(id==='close'){closePanel();return}
 if(id==='options')return options();
 if(id==='help')return help();
 if(id==='log')return log();
 if(id==='allies')return openPanel('allies','How points work',allies()+btn('close','Back to shift','line'));
 if(id==='practiceList')return practiceMenu();
 if(id==='credits')return credits();
 if(id.startsWith('song')){
  if(!book.sound){book.sound=true;switchSound()}
  Score.music(['menu','route','danger','memory','dawn'][+id[4]]);
  panel.querySelectorAll('[data-do^="song"]').forEach(el=>el.classList.toggle('playing',el.dataset.do===id));return
 }
 if(id==='gallery')return openPanel('gallery','Endings · '+book.unlocked.length+' / 7',ENDINGS.map((a,i)=>book.unlocked.includes(i)?'<details><summary>'+num(i+1)+' &nbsp; '+a[0]+'</summary><h3>'+a[2]+'</h3>'+first(a[3])+'<h3>'+a[6]+'</h3>'+first(a[7])+'</details>':'<div class="locked">'+num(i+1)+' &nbsp; Unseen</div>').join('')+btn('allies','How to unlock','line'));
 if(id==='remix')return remix(true);
 if(id==='gate'){state.choices=[...revision];state.p=10;state.ending=null;home=false;save();closePanel();render();return}
 if(id.startsWith('read'))return read(+id.slice(4));
 if(id.startsWith('try')){
  const [i,j]=id.slice(3).split('-').map(Number);
  practice={c:i,p:[1,5,7,3,8][j],saved:null};closePanel();render();return;
 }
 if(id==='return'||id==='home'){
  practice=null;if(id==='home')home=true;
  if(id==='return'&&menuType==='prize')home=false;
  closePanel();render();return
 }
 if(id==='restart')return openPanel('restart','Start over?','<p>Your current shift and decisions will be replaced. Collected endings and best puzzle marks stay on this device.</p>'+btn('reset','Start a new shift')+btn('close','Cancel','line'));
 if(id==='play'||id==='reset'){
  if(id==='reset')state=fresh();
  closePanel();home=false;state.started=true;save();render();Score.fx('bell');return
 }
 if(id==='next')return advance();
 if(id.startsWith('choose')){
  const i=+id.slice(-1);
  if(state.c===7){
   const v=score();
   if((i===2&&v[2]<3)||(i===3&&Math.min(...v)<2))return;
   state.ending=endingFor(i);if(!book.unlocked.includes(state.ending))book.unlocked.push(state.ending);
   state.p=12;save();render();Score.fx('bell');
  }else {state.choices[state.c]=i;advance()}
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-do]');
 if(b&&!b.disabled)action(b.dataset.do);
});
panel.addEventListener('close',()=>{if(!panel.open){menuType='';Score.music(track)}});
panel.addEventListener('click',e=>{if(e.target===panel&&e.clientX<panel.getBoundingClientRect().left)closePanel()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.open){e.preventDefault();options()}});

prefs();save();render();
})();
