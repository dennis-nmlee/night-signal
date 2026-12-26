/* Things Kai can do with two hands and the contents of his cab. */
(() => {
  'use strict';
  const Cab = window.Cab;
  const button = (attr, body) => '<button type="button" '+attr+'>'+body+'</button>';
  const clamp = (v,lo,hi) => Math.max(lo,Math.min(v,hi));
  const num = n => String(n).padStart(2,'0');
  const svg = (w,h,inside,attr='') => '<svg viewBox="0 0 '+w+' '+h+'" xmlns="http://www.w3.org/2000/svg" '+attr+'>'+inside+'</svg>';
  const tip = d => svg(24,24,'<path d="M4 12h16m-7-7 7 7-7 7" transform="rotate('+d+' 12 12)" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>','aria-hidden="true"');
  const state = (ctx,init) => Object.assign({},init,ctx.saved || {});
  function listen(ctx,fn) {
    const root=ctx.el;
    const click=e=>{const b=e.target.closest('button');if(b && !ctx.paused())fn(b)};
    root.addEventListener('click',click);
    return ()=>root.removeEventListener('click',click);
  }

  Cab.add('overlay',{
    '2e':{title:'One job or two?',aim:'Slide the blue slip over the first one. Match each red ring to a cross to compare the job numbers.',hint:'Drag the slip up and right. The four arrows let you move a little at a time.'},
    '5d':{title:'The pay book',aim:'Fong’s copy is upside down. Turn it and line up the red rings with the crosses on your fare sheet.',hint:'Turn the blue slip so you can read it. Then slide it down and left.'}
  },ctx=>{
    const second=ctx.key==='5d';
    const s=state(ctx,second?{x:35,y:-40,flip:true}:{x:-35,y:40,flip:false});
    const p=ctx.el;
    const cross=[[76,83],[277,83],[93,221]];
    const stamp=cross.map(([x,y])=>'<path d="M'+(x-12)+' '+y+'h24m-12 -12v24" stroke="#202e31" stroke-width="2.5"/>').join('');
    const rings=cross.map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="11" stroke="#b53822" stroke-width="3.4" fill="#ffe3c7" fill-opacity=".26"/>').join('');
    const letters=(x,y,text,n,cls,extra='')=>'<text x="'+x+'" y="'+y+'" font-size="'+n+'" fill="'+cls+'" '+extra+'>'+text+'</text>';
    const border='<rect x="52" y="60" width="256" height="180" rx="2" stroke="currentColor"/><path d="M65 101h230M65 149h230M65 198h230" stroke="currentColor" stroke-width=".9"/>';
    const mark=(y,label,number,color)=>letters(76,y,label,16,color)+letters(280,y+2,number,30,color,'font-weight="bold" text-anchor="end"');
    const paper= `
      <defs>
        <pattern id="ppGraph" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#95c2b0" opacity=".15" /></pattern>
        <linearGradient id="ppReceipt" x2=".9" y2="1"><stop stop-color="#fff6da"/><stop offset="1" stop-color="#d6b77e"/></linearGradient>
        <linearGradient id="ppFilm" x2="1" y2=".25"><stop stop-color="#6ccce5" stop-opacity=".53"/><stop offset=".38" stop-color="#dffbf8" stop-opacity=".31"/><stop offset="1" stop-color="#3790ca" stop-opacity=".46"/></linearGradient>
      </defs>
      <rect width="360" height="300" fill="url(#ppGraph)"/>
      <rect x="54" y="65" width="256" height="180" rx="3" fill="#0006"/>
      <g color="#896747" fill="url(#ppReceipt)">${border}</g>
      ${stamp}
      ${letters(178,89,second?'MONDAY':'BANQUET HALL',15,'#613e25','text-anchor="middle" letter-spacing="1.5"')}
      ${mark(131,second?'Fares paid':'Take 1  ·  Job',second?'23':'81','#603e29')}
      ${letters(285,225,second?'EAST DEPOT':'FILM UNIT',14,'#895f36','text-anchor="end" letter-spacing="2"')}
      <g class="pp-film" color="#5995a2" fill="url(#ppFilm)">${border}${rings}
        ${mark(180,second?'Extras hired':'Take 2  ·  Job',second?'18':'81','#063b65')}
        ${letters(164,225,'FONG',14,'#063b65','text-anchor="end" letter-spacing="2"')}
      </g>`;
    p.innerHTML='<div class="pp-light">'+svg(360,300,paper,'class="pp-drag" role="img" aria-label="Two overlapping slips"')+
      '<div class="pp-adjust">'+['Left','Up','Down','Right'].map((v,i)=>button('aria-label="Move '+v.toLowerCase()+'" data-pp-nudge="'+i+'"',tip([180,270,90,0][i]))).join('')+
      (second?button('data-pp-turn aria-label="Turn slip 180 degrees"','↻ Turn'):'')+'</div></div>';
    const sheet=p.querySelector('.pp-drag'), film=sheet.querySelector('.pp-film');
    const sync=()=>{
      film.setAttribute('transform','translate('+s.x+' '+s.y+') rotate('+(s.flip?180:0)+' 180 150)');
      sheet.setAttribute('aria-label','Blue slip '+(s.flip?'upside down, ':'')+
        (s.x?Math.abs(s.x/5)+' steps '+(s.x<0?'left':'right'):'centred horizontally')+', '+
        (s.y?Math.abs(s.y/5)+' steps '+(s.y<0?'above':'below'):'centred vertically'));
    };
    let pointer=null;
    const solve=()=>{
      s.x=s.y=0;s.flip=false;pointer=null;
      sync();p.querySelector('.pp-light').classList.add('pp-fixed');
      ctx.save(s);ctx.win(second?'The sheets lined up. Fong hired eighteen of your twenty-three riders.':'Both slips showed job 81. Fong owes each man one fee.');
    };
    function place(x,y,commit) {
      s.x=clamp(Math.round(x/5)*5,-45,45);
      s.y=clamp(Math.round(y/5)*5,-50,50);
      sync();
      if(!commit)return;
      if(!s.flip&&!s.x&&!s.y){solve();return}
      ctx.save(s);ctx.fx('tap');
      if(s.flip)ctx.say('The blue writing is upside down. Tap Turn.');
      else ctx.say(!s.x?'Side to side looks good. Just move up or down.':!s.y?'The height is right. Move left or right.':'Bring the centres of the rings onto the crosses.');
    }
    const stop=listen(ctx,b=>{
      if(pointer!==null)return;
      if(b.hasAttribute('data-pp-turn')){s.flip=!s.flip;place(s.x,s.y,true);return}
      const v=[[ -5,0 ],[0,-5],[0,5],[5,0]][b.dataset.ppNudge];
      if(v)place(s.x+v[0],s.y+v[1],true);
    });
    sheet.onpointerdown=e=>{
      if(ctx.paused()||pointer!==null||e.button!==0)return;
      const k=360/sheet.getBoundingClientRect().width;
      pointer={id:e.pointerId,u:e.clientX,v:e.clientY,x:s.x,y:s.y,k};
      sheet.setPointerCapture(e.pointerId);
    };
    sheet.onpointermove=e=>{
      if(!pointer||pointer.id!==e.pointerId||ctx.paused())return;
      const {u,v,x,y,k}=pointer;
      place(x+(e.clientX-u)*k,y+(e.clientY-v)*k,false);
    };
    sheet.onpointerup=sheet.onpointercancel=sheet.onlostpointercapture=e=>{
      if(!pointer||pointer.id!==e.pointerId)return;
      pointer=null;
      if(!ctx.paused())place(Math.abs(s.x)<=5?0:s.x,Math.abs(s.y)<=5?0:s.y,true);
    };
    sync();
    return {solve,destroy(){pointer=null;stop();sheet.onpointerdown=sheet.onpointermove=sheet.onpointerup=sheet.onpointercancel=sheet.onlostpointercapture=null}};
  });

  Cab.add('redact',{
    '3e':{title:'Off the record',aim:'Keep the joke for Kit’s show. Tap to cross out any line that gives away their names, jobs or meeting place.',hint:'Cut their names, the meeting place and anything that would tell a neighbour who they are. Keep the umbrella trick.'},
    '4e':{title:'Before we go on air',aim:'Kit’s mixed up the facts and the gossip. Tap to cross out anything Lan didn’t confirm.',hint:'Lan mentioned one late tram, twenty fares and a Friday meeting. She hasn’t decided anything yet.'}
  },ctx=>{
    const later=ctx.key==='4e';
    const lines=later?[
      ['The last trip on 37 is under review.','Lan was talking about the last trip.'],
      ['The whole line will close on Friday.','Friday is the meeting. They haven’t made a decision.',1],
      ['They’ve started pulling up the rails.','A passenger made that claim. Lan didn’t.',1],
      ['It costs twenty fares to run that trip.','Lan gave the cost herself.'],
      ['The board meets on Friday.','Lan told us when the board would meet.'],
      ['All the drivers have been told.','You only heard it by chance. Who else knows?',1]
    ]:[
      ['Mr Ho has a date tonight.','A name would give him away.',1],
      ['Someone leaves an umbrella on purpose.','The umbrella is how they send the message.'],
      ['He’s meeting the cinema cashier.','Her job would give her away.',1],
      ['A yellow daisy means the date is on.','Keep the flower. It explains the trick.'],
      ['No flower means he’s working late.','Kit can explain what a plain umbrella means.'],
      ['They meet by the cinema doors.','The couple want to keep the place private.',1]
    ];
    const s=state(ctx,{cuts:0});
    const target=lines.reduce((mask,r,i)=>mask|((r[2]||0)<<i),0);
    const p=ctx.el;
    p.innerHTML='<div class="pp-notes"><div class="pp-copy"><b>Kit’s late show</b><span>ROUGH COPY</span></div>'+
      lines.map(([t],i)=>button('class="pp-line" data-pp-line="'+i+'"','<small>'+num(i+1)+'</small><span>'+t+'</span>')).join('')+'</div>'+
      '<div class="pp-send"><span aria-live="polite"></span>'+button('data-pp-send','Send to Kit '+tip(0))+'</div>';
    function sync(){
      p.querySelectorAll('.pp-line').forEach((b,i)=>b.setAttribute('aria-pressed',String(!!(s.cuts&(1<<i)))));
      const left=lines.filter((_,i)=>!(s.cuts&(1<<i))).length;
      p.querySelector('.pp-send span').textContent=left+(left===1?' line left':' lines left');
    }
    const solve=()=>{
      s.cuts=target;sync();ctx.save(s);
      ctx.win(later?'Kit had the facts she needed for the news.':'Kit could tell the joke without giving the couple away.');
    };
    const stop=listen(ctx,b=>{
      if(b.hasAttribute('data-pp-send')){
        const bad=lines.findIndex((row,i)=>((target^s.cuts)&(1<<i))!==0);
        if(bad<0)solve();
        else ctx.miss('Line '+(bad+1)+'. '+lines[bad][1]);
        return;
      }
      s.cuts^=1<<Number(b.dataset.ppLine);ctx.fx('tap');sync();ctx.save(s);
      ctx.say(s.cuts?'Tap a crossed line to put it back.':'Tap a line to cut it.');
    });
    sync();return {solve,destroy:stop};
  });

  Cab.add('count',{
    '5e':{title:'Fong’s extras',aim:'All 23 paid. Move the 18 Fong hired to the right. Tap or slide a bead to move it and the ones in its way.',hint:'Tap the leftmost bead on three full rows, then move three more. Five should stay on the left.'},
    '8e':{title:'The last count',aim:'Each bead stands for one person. Slide or tap to move only the people who paid on the test run to the right.',hint:'Count five regulars and both rows of cleaners. Lan rides free and the bakery staff haven’t boarded.'}
  },ctx=>{
    const test=ctx.key==='8e',p=ctx.el;
    const labels=test?['Regulars','Cleaners','Cleaners','Lan','Bakery']:['01–05','06–10','11–15','16–20','21–23'];
    const rows=test?[5,6,6,1,3]:[5,5,5,5,3],goal=test?[5,6,6,0,0]:[5,5,5,3,0];
    const total=rows.reduce((n,v)=>n+v,0);
    const s=state(ctx,{right:[0,0,0,0,0]});
    const tally=()=>s.right.reduce((n,v)=>n+v,0);
    const head=(label,side)=>'<div>'+label+'<b data-pp-total="'+side+'">00</b></div>';
    p.innerHTML='<div class="pp-abacus"><div class="pp-digits" aria-live="polite">'+head(test?'Set aside':'Own fare',0)+head(test?'Paid':'Hired',1)+'</div>'+
      rows.map((n,i)=>'<div class="pp-rail"><span>'+labels[i]+'</span><div class="pp-pins">'+
        Array.from({length:n},(_,k)=>button('class="pp-bead" data-pp-row="'+i+'" data-pp-bead="'+k+'"','')).join('')+'</div></div>').join('')+
      '</div><div class="pp-send"><span>'+(test?'Target · 20 fares':'Fong hired 18')+'</span>'+button('data-pp-totalcheck','Check count '+tip(0))+'</div>';
    const beads=p.querySelectorAll('.pp-bead');
    function sync(){
      p.querySelector('[data-pp-total="0"]').textContent=num(total-tally());
      p.querySelector('[data-pp-total="1"]').textContent=num(tally());
      beads.forEach(b=>{
        const r=+b.dataset.ppRow,j=+b.dataset.ppBead,on=j>=rows[r]-s.right[r];
        // Seven and a half bead widths per rod, leaving room for a visible gap.
        b.style.left=((on?7.5-rows[r]+j:j)*100/7.5)+'%';
        b.setAttribute('aria-pressed',String(on));
        b.setAttribute('aria-label',labels[r]+', bead '+(j+1)+' of '+rows[r]+', move '+(on?'left':'right'));
      });
    }
    const finish=()=>ctx.win(test?'Seventeen fares came in. You needed three more.':'Only five of the twenty-three paid their own way.');
    const solve=()=>{s.right=[...goal];sync();ctx.save(s);finish()};
    function slide(b,dir){
      const r=+b.dataset.ppRow,j=+b.dataset.ppBead;
      const wasRight=j>=rows[r]-s.right[r];
      if(dir&&wasRight===(dir>0))return;
      s.right[r]=wasRight?rows[r]-j-1:rows[r]-j;
      sync();ctx.fx('tap');ctx.save(s);ctx.say('Tap a bead on the right to move it back.');
    }
    const stop=listen(ctx,b=>{
      if(b.hasAttribute('data-pp-totalcheck')){
        if(!test){
          if(tally()===18)finish();
          else ctx.miss(tally()<18?'There are still some extras on the left. Move all eighteen to the right.':'Fong hired eighteen. Move the extra beads back to the left.');
        }else if(s.right[3])ctx.miss('Lan used her staff pass. She didn’t pay.');
        else if(s.right[4])ctx.miss('The baker called, but his staff weren’t on this tram.');
        else if(s.right[0]!==5)ctx.miss('Your five regulars had already paid before Bank.');
        else if(tally()!==17)ctx.miss('All twelve cleaners paid. Check both rows.');
        else finish();
      } else if(!suppress)slide(b,0);
      suppress=false;
    });
    let finger=null,suppress=false;
    beads.forEach(b=>{
      b.onpointerdown=e=>{
        if(ctx.paused()||finger!==null||e.button!==0)return;
        suppress=false;finger={id:e.pointerId,x:e.clientX};b.setPointerCapture(e.pointerId);
      };
      b.onpointerup=e=>{
        if(!finger||finger.id!==e.pointerId)return;
        const dx=e.clientX-finger.x;finger=null;
        if(Math.abs(dx)>9&&!ctx.paused()){suppress=true;slide(b,dx)}
      };
      b.onlostpointercapture=b.onpointercancel=e=>{if(finger?.id===e.pointerId)finger=null};
      b.onkeydown=()=>{suppress=false};
    });
    sync();
    return {solve,destroy(){stop();finger=null;beads.forEach(b=>{b.onpointerdown=b.onpointerup=b.onlostpointercapture=b.onpointercancel=b.onkeydown=null})}};
  });

  Cab.add('clock',{
    '7e':{title:'One minute late',aim:'May arrives at 12:05 am. Boarding takes two minutes. Bo can give you ten minutes past 11:58 pm. Set the two times.',hint:'Everyone is aboard at 12:07. Count two minutes to midnight and eight more for the latest departure.'}
  },ctx=>{
    const p=ctx.el;
    const s=state(ctx,{ready:5,depart:-2});
    const time=v=>v<0?'11:'+num(60+v):'12:'+num(v);
    const rows=[['ready','All aboard'],['depart','Latest departure']];
    const marks=Array.from({length:60},(_,n)=>'<path d="M0 -93v'+(n%5?5:10)+'" transform="rotate('+n*6+')" stroke-width="'+(n%5?1:3)+'" stroke="#38302a"/>').join('');
    const face=Array.from({length:12},(_,n)=>'<text x="'+(69*Math.sin(n*Math.PI/6))+'" y="'+(6-69*Math.cos(n*Math.PI/6))+'" font-size="18" text-anchor="middle" fill="#32302a" font-weight="bold">'+(n||12)+'</text>').join('');
    const dial=svg(220,220,`<defs>
      <linearGradient id="ppBrass" x2=".3" y2="1"><stop stop-color="#bd8141"/><stop offset=".3" stop-color="#fff0c7"/><stop offset=".7" stop-color="#8a5927"/><stop offset="1" stop-color="#d7a55e"/></linearGradient>
      <radialGradient id="ppDial"><stop stop-color="#fff8e3"/><stop offset=".82" stop-color="#f3e6bd"/><stop offset="1" stop-color="#c3af81"/></radialGradient>
      </defs><g transform="translate(110 110)">
      <circle r="107" fill="url(#ppBrass)"/><circle r="100" stroke="#402f21" stroke-width="4" fill="url(#ppDial)"/>
      ${marks}${face}
      <path d="M-6 -46L-6 -50L0 -57L6 -50L6 -46L4 0H-4Z" fill="#433b31" id="ppHour"/>
      <text x="0" y="38" text-anchor="middle" fill="#856b45" font-size="10" letter-spacing="2">BANK</text>
      <g id="ppMinute"><path d="M-4 14 L-2 -78 L0 -91 L2 -78 L4 14Z"/><circle cy="-75" r="4"/></g>
      <circle r="6" fill="#4a3320" stroke="url(#ppBrass)" stroke-width="3"/></g>`,'class="pp-clock" aria-hidden="true"');
    const knob=(k,t,inc)=>button('aria-label="'+t+(inc?' plus':' minus')+' one minute" data-pp-time="'+k+'" data-pp-inc="'+(inc?1:-1)+'"',inc?'+':'−');
    p.innerHTML='<div class="pp-station">'+dial+'<div class="pp-times">'+rows.map(([k,t])=>'<div class="pp-time" data-pp-read="'+k+'"><span>'+t+'</span><div>'+knob(k,t,false)+'<b></b>'+knob(k,t,true)+'</div></div>').join('')+'</div></div>'+
      '<div class="pp-send"><span>Bank · Midnight</span>'+button('data-pp-file','Set times '+tip(0))+'</div>';
    function sync(){
      const active=s.active||'depart',v=s[active];
      const minute=p.querySelector('#ppMinute');
      minute.setAttribute('transform','rotate('+(6*v)+')');
      minute.setAttribute('fill',active==='depart'?'#a94126':'#116672');
      p.querySelector('#ppHour').setAttribute('transform','rotate('+(v/2)+')');
      rows.forEach(([k,t])=>{
        const el=p.querySelector('[data-pp-read="'+k+'"]');
        el.classList.toggle('pp-current',active===k);
        el.querySelector('b').textContent=time(s[k]);
        el.querySelectorAll('button').forEach(b=>b.disabled=b.dataset.ppInc==='1'?s[k]===20:s[k]===-5);
      });
    }
    const solve=()=>{s.ready=7;s.depart=8;s.active='depart';sync();ctx.save(s);ctx.win('All twelve could board by 12:07. The 12:08 departure left a minute to spare.')};
    const stop=listen(ctx,b=>{
      if(b.hasAttribute('data-pp-file')){
        if(s.ready!==7)ctx.miss('Start with 12:05 and add the two minutes it takes to board.');
        else if(s.depart<7)ctx.miss('They’re still getting on. Give them a little longer.');
        else if(s.depart===7)ctx.miss('They’d catch it, but Bo can give you one more minute.');
        else if(s.depart>8)ctx.miss('That’s too late for the garage. Count ten minutes from 11:58.');
        else solve();
        return;
      }
      const k=s.active=b.dataset.ppTime;
      s[k]=clamp(s[k]+Number(b.dataset.ppInc),-5,20);ctx.fx('tap');sync();ctx.save(s);
      ctx.say((k==='ready'?'All aboard at ':'Last departure at ')+time(s[k])+(s[k]<0?' pm.':' am.'));
    });
    sync();return {solve,destroy:stop};
  });
})();
