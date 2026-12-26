// Night Signal · the five jobs in each shift, in story order
window.Cab=(()=>{
 'use strict';
 const shifts=[
   'route radio brake wipe case',
   'pack bells frame rack overlay',
   'lost patch light edit redact',
   'jam power crossing route redact',
   'seat radio lost overlay count',
   'power bells rack jam case',
   'pack patch pipes crossing clock',
   'seat edit brake pipes count'
 ].map(line=>line.split(' '));
 const jobs={}, order=[0,3,1,2,4], phases=[1,3,5,7,8];
 const label=(c,i)=>String(c+1)+'abcde'[i];
 function add(type,levels,mount){
   for(const [key,level] of Object.entries(levels)){
     if(jobs[key])throw Error('Duplicate job '+key);
     jobs[key]={...level,key,type,mount};
   }
 }
 add('route',{'1a':{title:'First bell'},'4d':{title:'Blind corner'}});
 add('radio',{'1b':{title:'Tune the radio'},'5b':{title:'Call the depot'}});
 add('case',{'1e':{title:'The missed ride'},'6e':{title:'Before and after'}});
 const job=(c,p)=>jobs[label(c,phases.indexOf(p))];
 const bySlot=(c,s)=>jobs[label(c,order.indexOf(s))];
 function check(){
   let count={};
   shifts.forEach((shift,c)=>{
     if(shift.length!==5||new Set(shift).size!==5)throw Error('Check chapter '+(c+1));
     shift.forEach((type,i)=>{
       const key=label(c,i);
       if(jobs[key]?.type!==type)throw Error('Missing game at '+key+' / '+type);
       count[type]=(count[type]||0)+1;
       if(count[type]>2)throw Error(type+' occurs more than twice');
     });
   });
   return count;
 }
 function mount(root,level,opts){
   let closed=false,round=0,controller=null;
   const data=opts.saved?.job===level.key?{...opts.saved}:{job:level.key,help:false,miss:0,board:null,won:false};
   const save=()=>opts.onSave(data);
   const paint=()=>{
     ++round;
     controller?.destroy?.();
     const n=round,alive=()=>!closed&&n===round;
     const wasWon=data.won;
     data.won=false;
     root.innerHTML='<div class="cabbox" data-game="'+level.type+'" data-slot="'+level.key+'"><p class="cabgoal"></p><div class="cabwork"></div><div class="cabreport" role="status" aria-live="polite"></div><div class="cabfoot"><button class="cabreset" type="button">Reset</button><button class="cabhint" type="button"></button><button class="cabnext" hidden type="button">Continue <span aria-hidden="true">→</span></button></div></div>';
     const $=x=>root.querySelector('.cab'+x),el=$('work'),next=$('next'),hint=$('hint'),reset=$('reset');
     $('goal').textContent=level.aim;
     const tell=(msg,style='')=>{ if(alive()){ $('report').textContent=msg||'';$('report').dataset.tone=style; }};
     const buttons=()=>{
       reset.hidden=hint.hidden=data.won;
       hint.textContent=data.help?'Show me':'Hint';
       next.hidden=!data.won;
       if(data.won)el.inert=true;
     };
     let assisted=false;
     function win(msg){
       if(!alive()||data.won)return;
       data.won=true;data.msg=msg||'That’s it.';save();buttons();
       tell(data.msg,'good');
       if(!wasWon)opts.sound('win');
       if(!wasWon)requestAnimationFrame(()=>{if(alive()&&next.getBoundingClientRect().bottom>innerHeight-7)next.scrollIntoView({block:'nearest',behavior:opts.calm?'instant':'smooth'})});
     }
     const api={el,key:level.key,calm:opts.calm,alive,saved:wasWon?null:data.board,
       paused:()=>!alive()||opts.paused()||document.hidden||data.won,
       fx:s=>{if(alive()&&!wasWon&&!data.won)opts.sound(s)},pic:opts.pic,
       say:msg=>{if(!data.won)tell(msg)},
       miss:msg=>{if(alive()&&!data.won){data.miss++;save();tell(msg,'oops')}},
       save:value=>{if(alive()&&!data.won){data.board=value;save()}},win};
     buttons();
     controller=level.mount(api);
     if(wasWon){controller.solve();if(!data.won)win(data.msg)}
     else if(data.help)tell(level.hint,'tip');
     reset.onclick=()=>{if(!alive()||data.won)return;data.board=null;save();opts.sound('tap');paint()};
     hint.onclick=()=>{
       if(!alive()||data.won||assisted)return;
       opts.sound('tap');
       if(!data.help){data.help=true;save();buttons();tell(level.hint,'tip');return}
       assisted=true;hint.disabled=true;controller.solve();
     };
     next.onclick=()=>{if(alive()&&data.won)opts.onWin({perfect:!data.help&&!data.miss,hints:+data.help,job:level.key})};
   };
   paint();
   return ()=>{closed=true;controller?.destroy?.()};
 }
 return {add,check,job,bySlot,mount,shifts,phases};
})();
