// Night Signal · Operations desk
// The map is a graph. Each command advances one turn. Planning,
// hints, the animated run and save recovery all use the same transition rule.
(function (global) {
  'use strict';
  const alphabet = 'ABCDEFGHIJKLMNOPQR';
  const district = [
    'Quay Pier Mill Gate Depot Market Hill Shop West Deli Wing Yard',
    'Rumsey Macau Ferry Pier Shun Queen Wing Hill Park Court Cook Post Ko On Yard',
    'Statue Ferry Star Pier Hall Bank Queen Club Pedder Court Chater Ice Steps Potts Mall',
    'Pier Arch Tamar Rail Dock Harp East Court Bank Gate Place Park Lock Lift Hill',
    'Pier Ferry Lock Arch Canal North Flea Cross Mall Road Tin East Pawn Stone Blue Wan Bay Yard',
    'Bend Lake North Gate Club Stand Canal Link Track Hill Arch Park South Turf Post Pool Field Loop',
    'Quay Pier Ferry Dock Bay Slip West King Park Lane Fort East Mill Chun Market Hall Tin Road',
    'Dock Slip Crane Lock Shed Pier West Rail Coil Bell Loop East Fog Pump Bay Line Drum Yard'
  ].map(s => s.split(' '));
  // Rows run A..D, E..H, I..L on a four-column chart. Other charts
  // use five or six columns. Each space-separated string is a rail chain.
  const charts = [
    ['ABCD EFGH IJKL AEI BF CGK HL','ABC EFGH JKL AE BFJ CGK HL','ABCD EFGH IJKL AEI FJ CGK DH'],
    ['ABCDE FGHIJ KLMNO AFK BG CHM IN EJO','ABCDE FGHIJ KLMNO AFK BGL HM DIN EJ','ABCDE FGHIJ KLMNO AF GL CHM DIN JO'],
    ['ABCDE FGH IJ KLMNO AFK BG CHM DIN EJO','ABCDE FGHIJ KLMNO FK BGL CH DIN EJO','ABC DE FGHIJ KLMNO AFK BGL CHM DIN EJO'],
    ['ABCDE FGHIJ KLMNO AFK GL CHM DI EJO','ABCDE FGHIJ KLMNO AFK BGL HM DIN EJO','ABCDE FGHIJ KLMNO AF GL CHM DIN EJO'],
    ['ABCDEF GHIJKL MNOPQR AGM BH CIO DJP KQ FLR','ABCDEF GHIJKL MNOPQR AGM BHN CIO DJ EKQ FLR','ABCDEF GHIJKL MNOPQR AG BHN CIO JP EKQ FLR'],
    ['ABCDEF GHIJKL MNOPQR AGM BHN CIO DJP EKQ LR','ABCDEF GHIJKL MNOPQR AGM HN CIO DJP EK FLR','ABCDEF GHIJKL MNOPQR AG BHN CIO DJ EKQ FLR'],
    ['ABCDEF GHIJKL MNOPQR AGM BHN CI DJP KQ FLR','ABCDEF GHIJKL MNOPQR AGM HN CIO DJ EKQ FLR','ABCDEF GHIJKL MNOPQR AGM BHN IO DJP EKQ FLR'],
    ['ABCDEF GHIJKL MNOPQR AGM BH CIO DJP EKQ FLR','ABCDEF GHIJKL MNOPQR AGM BHN CIO JP EKQ FLR','ABCDEF GHIJKL MNOPQR AGM BHN CIO DJP EKQ FLR']
  ];
  // Positional fields: title, instructions, start and terminus, calls, service
  // limit, then special rules. A call is station ID + optional turn window.
  const sheets = [
    ['First Bell','Tap linked stops to collect the gold diamond at Pier. Reach the square at Gate, then tap Run.','ED','B',6],
    ['The Split','Collect both gold stops in either order before you enter Shop. Each rail takes one turn.','EH','A K',10],
    ['Last Call','At Hill, the doors open on turns 4 and 5. Use Wait to spend one turn at a stop.','AL','G4-5',8],
    ['Counterflow','Follow the arrows on one-way rails. Unmarked rails still work in both directions.','FK','D',11,{arrows:'CB IJ IH LM'}],
    ['The Arcade','Catch the ferry crowd, then find a way down through the arcade. Watch the arrows.','KO','C0-5 H',11,{arrows:'BG IN ML IJ'}],
    ['Wrong Way Home','Pick up all three passengers. Check which turns each stop is open.','KJ','A E H5-8',15,{arrows:'HC NI IJ CD'}],
    ['Bank Hours','Visit the numbered stops in order. An early visit does not count. You can pass through and return.','AK','I F',13,{order:true}],
    ['Two Connections','Make both transfers in order. The second passenger cannot board without the first.','KI','D L',16,{order:true,arrows:'BC HG IN ML'}],
    ['Closing Bell','Visit all three stops. Check when each one opens and closes.','FE','B3-6 J7-10 M',12,{}],
    ['Red Lantern','The red tram moves every turn. Avoid the red ring and head-on crossings. Wait to let it pass.','FJ','D',10,{echo:'DIHC'}],
    ['Passing Places','Read the red trail one turn ahead. A stop is safe as soon as the red tram leaves on a different rail.','AK','I O',12,{echo:'IDCBGH'}],
    ['Blind Corner','Check where the red tram is going before you take a one-way track.','FO','D7-9 L',13,{echo:'INMH',arrows:'CB GH EJ'}],
    ['The Relay','Visit the blue relay once to open the barred blue rails for the rest of this run.','GL','C',12,{relay:'M',locked:'CD IJ OP'}],
    ['After Midnight','Check the times at both gold stops. Leave time to turn on the blue rails.','MR','B0-5 K8-10',14,{relay:'O',locked:'CD IJ OP',arrows:'BA KJ'}],
    ['Live Wires','The red tram travels on its own circuit. It can cross a closed blue rail.','AR','C0-6 E10-12',15,{relay:'O',locked:'CD IJ OP',echo:'KQPOIJ'}],
    ['The Loop','Rails go dark behind you. Cross each rail only once. You can visit a stop again by a different rail.','GF','A O K',13,{once:true}],
    ['Grandstand','Rails go dark after use. Leave yourself a route back from the relay.','MP','C L',15,{once:true,relay:'R',locked:'DJ CI IJ'}],
    ['Photo Finish','Run the circuit before the stands empty. Every rail is single-use.','GR','D N K10-12',15,{once:true,echo:'HICB'}],
    ['Parallel Lines','The inbound tracks are reserved. Use the sidings to switch between the parallel lines.','GA','Q F D6-9',17,{relay:'N',locked:'KL EF QR',arrows:'CI JI PQ'}],
    ['Double Exposure','The red tram can use a track you’ve already crossed. Leave a way out for yourself.','RL','B G6-9 P J',16,{once:true,echo:'EKQPOICD'}],
    ['Second Hand','No waiting on this section. Take a detour if you need to lose a turn.','AF','M E0-14 H R',17,{noWait:true,echo:'KQPOIJ',arrows:'CB JI NO'}],
    ['Outer Yard','Restore the yard circuit before the last inspection. Keep clear of the red tram.','GR','C F A N5-8',16,{relay:'O',locked:'CD IJ OP',echo:'EFLK'}],
    ['Dead Reckoning','No waiting. Use each track once and stay clear of the red tram.','MR','C0-6 G F O7-9',17,{once:true,noWait:true,echo:'HION',arrows:'KE HG'}],
    ['Night Signal','One final circuit. Cross each rail only once, power the relay and bring the tram to Yard.','AR','M E C0-5 Q',18,{once:true,relay:'J',locked:'DE JK PQ',echo:'EKQPOICD'}]
  ];
  const edgeName = (a,b) => a < b ? a+b : b+a;
  const tokens = str => str ? str.trim().split(/\s+/) : [];
  function prepare(sheet, i) {
    const [title, brief, [start, end], stops, limit, flags = {}] = sheet;
    const ch = Math.floor(i / 3), columns = district[ch].length / 3;
    const nodes = {}, edges = [], links = {}, arrows = tokens(flags.arrows), locked = tokens(flags.locked);
    const calls = tokens(stops).map((text,j) => {
      const [open,close] = text.slice(1).split('-');
      return {id:text[0], open:+open || 0, close:+close || limit, bit:1 << j, index:j};
    });
    for (const chain of tokens(charts[ch][i % 3])) {
      for (let k=0; k<chain.length; k++) {
        const a = chain[k], b = chain[k+1];
        if (!nodes[a]) {
          const n = alphabet.indexOf(a);
          nodes[a] = {id:a, col:n % columns, row:Math.floor(n/columns), name:district[ch][n], rail:{}, call:calls.find(c=>c.id===a)};
        }
        if (b) {
          const name = edgeName(a,b);
          const arrow = arrows.find(t => edgeName(...t)===name);
          const rail = {a,b,name, bit:1<<edges.length, from:arrow && arrow[0], locked:locked.includes(name)};
          edges.push(rail);
          links[name] = rail;
        }
      }
    }
    for (const rail of edges) {
      nodes[rail.a].rail[rail.b] = rail;
      nodes[rail.b].rail[rail.a] = rail;
    }
    const echo = (flags.echo || '').replace(/\s/g,'');
    const wait = !flags.noWait && (!!echo || calls.some(c=>c.open > 0));
    const level = {...flags,title,brief,start,end,calls,limit,columns,nodes,edges,links,arrows,locked,echo,wait,index:i,all:(1 << calls.length)-1};
    return level;
  }
  const levels = sheets.map(prepare);
  const initial = L => ({at:L.start,t:0,mask:0,used:0,on:!L.relay});
  const phantom = (L,t) => L.echo && L.echo[t % L.echo.length];
  function advance(L,s,id) {
    if (s.at===L.end) return 'Already at the terminus.';
    if (s.t>=L.limit) return 'No turns left. Undo a stop or reset your plan.';
    const t=s.t+1, rail=L.nodes[s.at].rail[id], hold=id===s.at;
    if (!hold) {
      if (!rail) return 'Choose a stop linked directly to your tram.';
      if (rail.from && rail.from!==s.at) return 'One-way rail. Follow the arrow.';
      if (rail.locked && !s.on) return 'Power the blue relay at '+L.nodes[L.relay].name+' first.';
      if (rail.bit & s.used) return 'This rail has gone dark. Choose a fresh one.';
    } else if (!L.wait) return 'Choose a connected stop to advance.';
    if (L.echo) {
      if (id===phantom(L,t)) return 'The red tram will arrive there at the same time.';
      if (phantom(L,t)===s.at && phantom(L,s.t)===id) return 'Head-on crossing. Take another rail.';
    }
    if (id===L.end && !s.on) return 'Power the blue relay first.';
    if (id===L.end && s.mask!==L.all) return 'Collect every gold stop before the terminus.';
    let mask=s.mask;
    const c=L.nodes[id].call;
    if (c && t>=c.open && t<=c.close && (!L.order || (s.mask & (c.bit-1))===c.bit-1)) mask |= c.bit;
    const on=s.on || id===L.relay;
    return {at:id,t,mask,on,used:L.once && rail ? s.used | rail.bit : s.used};
  }
  function replay(L,path='') {
    let s=initial(L);
    const states=[s];
    for (const id of path) {
      const next=advance(L,s,id);
      if (typeof next==='string') break;
      states.push(next); s=next;
    }
    return states;
  }
  function solve(L,from=initial(L)) {
    const q=[{s:from,path:''}], seen=new Set();
    for (let n=0;n<q.length;n++) {
      const {s,path}=q[n];
      if (s.at===L.end) return path;
      if (s.t>=L.limit || L.calls.some(c=>!(s.mask&c.bit) && s.t>=c.close)) continue;
      const key=[s.at,s.t,s.mask,s.used,Number(s.on)].join(',');
      if (seen.has(key)) continue;
      seen.add(key);
      const choices=Object.keys(L.nodes[s.at].rail);
      if (L.wait) choices.push(s.at);
      for (const id of choices) {
        const next=advance(L,s,id);
        if (typeof next!=='string') q.push({s:next,path:path+id});
      }
    }
    return null;
  }
  // UI
  const ink='#0c2025', mint='#97efcf', gold='#ffbf73', red='#ff8073', frost='#d9ece9', blue='#8ac9ff';
  const glyph = {
    undo:'M4 10h10a6 6 0 0 1 0 12H9 M4 10l6-6 M4 10l6 6',
    clear:'M4 10a8 8 0 1 1 1 7 M4 4v6h6',
    wait:'M7 5h10 M7 19h10 M8 5v3l8 8v3 M16 5v3l-8 8v3',
    hint:'M9 18v-1.5C9 14 5 14 5 9a7 7 0 0 1 14 0c0 5-4 5-4 7.5V18Z M10 21h4',
    run:'M6 4l13 8-13 8Z',
    help:'M12 22a10 10 0 1 1 .01 0 M9 9a3 3 0 1 1 4.5 2.6Q12 12.5 12 14 M12 17v.01'
  };
  const icon = key => '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"><path d="'+glyph[key]+'"/></svg>';
  const button = (key,text) => '<button type="button" data-ract="'+key+'">'+icon(key)+text+'</button>';
  const coords = L => {
    // Offset the blocks by district so that platforms keep generous touch areas
    // even where several tracks and the red tram meet.
    const gap=(480-88)/(L.columns-1);
    const slopes=[[-2,2,1,-3],[-5,-4,2,4],[4,0,-4,-2],[0,-5,-3,5],[4,0,-3,0],[-2,-5,2,4],[3,0,-4,2],[0,0,0,0]][Math.floor(L.index/3)];
    return Object.fromEntries(Object.values(L.nodes).map(({id,col,row})=>[id,{
      x:Math.round(44+col*gap) + slopes[(row+L.index)%4],
      y:33+row*83+slopes[(col+L.index)%4]
    }]));
  };
  const diagramBackground = L => {
    // Street blocks, minor roads and survey marks stay fixed as the player plots.
    let seed=L.index+732;
    const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
    let plots='';
    for(let y=-180;y<400;) {
      const h=9+Math.floor(rnd()*20);
      for(let x=-80;x<600;) {
        const w=16+Math.floor(rnd()*37);
        plots+='<rect x="'+x+'" y="'+y+'" rx="2" width="'+w+'" height="'+h+'" opacity="'+(.22+rnd()*.31).toFixed(2)+'"/>';
        x+=w+(rnd()>.9?11:3);
      }
      y+=h+(rnd()>.8?9:3);
    }
    const tilt=(-18+L.index*7%31);
    return '<rect width="480" height="244" fill="#0b1d22"/><g fill="#1e383e" transform="rotate('+tilt+' 240 120)">'+plots+'</g>'+
      '<path fill="#081b22" stroke="#2a4448" stroke-width=".8" d="M-30 -20L500 -20V'+(6+L.index%6)+'L365 7L356 13H290L280 7H244V12H231V8H175L165 15H133V9H89L78 5H-30Z"/>'+
      '<g fill="none" stroke="#5d908c" opacity=".5"><path d="M8 18V8H18 M462 8H472V18 M8 226V236H18 M462 236H472V226"/></g>';
  };
  function line(p,q,color,width,more=''){
    return '<path stroke="'+color+'" stroke-width="'+width+'" d="M'+p.x+' '+p.y+'L'+q.x+' '+q.y+'" '+more+'/>';
  }
  function arrow(p,q,color){
    const angle=Math.atan2(q.y-p.y,q.x-p.x)*180/Math.PI;
    return '<g transform="translate('+((p.x+q.x)/2)+' '+((p.y+q.y)/2+(Math.abs(q.y-p.y)>60?8:0))+') rotate('+angle+')">'+
      '<path fill="'+color+'" stroke="'+ink+'" stroke-width="2" stroke-linejoin="round" d="M-7 -9L8 0L-7 9Z"/></g>';
  }
  const tick = '<path fill="none" stroke="'+ink+'" stroke-linecap="round" stroke-width="3" d="M-6 0L-1 5L6 -5"/>';
  const tram = '<g class="nr-car"><rect width="36" height="36" x="-18" y="-18" rx="10" fill="'+mint+'" stroke="#082622" stroke-width="2"/>'+
    '<path d="M-10 12L-6 7H6L10 12M-6 12H6 M-5 -13H5M0 -13V-9" stroke="#0f413b" stroke-width="2" fill="none"/>'+
    '<rect x="-10" y="-10" width="20" height="18" fill="#0a3431" rx="4"/><path fill="#b9ffe3" d="M-7 -7H-1V-1H-7ZM1 -7H7V-1H1Z"/>'+
    '<g fill="#ffe9a7"><circle cx="-5" cy="4" r="1.7"/><circle cx="5" cy="4" r="1.7"/></g></g>';
  const flag = '<rect x="-14" y="-14" width="28" height="28" rx="5" fill="'+ink+'" stroke="'+frost+'" stroke-width="2.5"/>'+
    '<path fill="'+frost+'" d="M-8 -8h6v6h-6ZM3 -8h5v6H3ZM-2 -2H3V3H-2ZM-8 3H-2V8H-8ZM3 3H8V8H3Z"/>';
  const hex = '<path fill="'+blue+'" stroke="'+ink+'" stroke-width="2" d="M-13 -8L0 -16L13 -8V8L0 16L-13 8Z"/>';
  function draw(L,s,states,pos) {
    const traversed=new Set();
    for(let n=1;n<=s.t;n++) traversed.add(edgeName(states[n-1].at,states[n].at));
    let rails='',symbols='',platforms='',targets='';
    const ghost=phantom(L,s.t), next=phantom(L,s.t+1);
    const linked=Object.keys(L.nodes[s.at].rail).filter(id=>typeof advance(L,s,id)!=='string');
    for(const rail of L.edges){
      const p=pos[rail.a],q=pos[rail.b], used=rail.bit&s.used, lit=traversed.has(rail.name), shut=rail.locked&&!s.on;
      const color=shut?blue:lit?mint:'#76949a';
      const attr=shut?'stroke-dasharray="5 5"':used?'stroke-dasharray="3 5" opacity=".45"':'';
      rails+=line(p,q,'#051418',9)+line(p,q,color,lit?6:4,attr);
      if(!used&&!shut) rails+=line(p,q,lit?'#298d77':'#30494e',1);
      if(rail.from&&!used) symbols+=rail.from===rail.a?arrow(p,q,lit?mint:frost):arrow(q,p,lit?mint:frost);
      if (shut || used) {
        const x=(p.x+q.x)/2, y=(p.y+q.y)/2+(Math.abs(p.y-q.y)>60?8:0);
        symbols+='<g transform="translate('+x+' '+y+')" stroke="'+(shut?blue:'#68918a')+'" stroke-width="3"><path d="'+(shut?'M-5 -6V6 M5 -6V6':'M-5 -5L5 5M-5 5L5 -5')+'"/></g>';
      }
    }
    if(L.echo){
      const trail=[...L.echo].map(id=>pos[id].x+','+pos[id].y).join(' ');
      rails+='<polygon fill="none" stroke="'+red+'" stroke-width="3" stroke-dasharray="4 7" opacity=".85" points="'+trail+'"/>';
      const p=pos[ghost],q=pos[next];
      symbols+=line(p,q,red,4)+arrow(p,q,red);
    }
    for(const node of Object.values(L.nodes)){
      const {id,call:c,name}=node, {x,y}=pos[id], allowed=linked.includes(id), current=s.at===id;
      const done=c&&(s.mask&c.bit), special=id===L.relay, end=id===L.end, echo=id===ghost, danger=id===next;
      const color=current?mint:echo?red:done?mint:c?gold:special?blue:end||allowed?frost:'#b2c9c8';
      let body='';
      if(allowed) body+='<circle class="nr-can" r="21" fill="#5feec0" fill-opacity=".09" stroke="'+mint+'" stroke-width="2"/>';
      if(danger) body+='<circle r="22" fill="none" stroke="'+red+'" stroke-width="3" stroke-dasharray="5 4"/>';
      if(end) body+=flag;
      else if(special) body+=hex+(s.on?tick:'<path fill="'+ink+'" d="M1 -10L-7 2H-1L-2 10L7 -3H2Z"/>');
      else if(c) body+='<path stroke="'+ink+'" stroke-width="2" fill="'+(done?mint:gold)+'" d="M0 -17L17 0L0 17L-17 0Z"/>'+
        (done?tick:L.order?'<text text-anchor="middle" fill="'+ink+'" y="5" font-size="15" font-weight="800">'+(c.index+1)+'</text>':'<circle r="4" fill="'+ink+'"/>');
      else body+='<circle r="'+(allowed?10:7.5)+'" stroke="'+(allowed?mint:'#98b5b6')+'" fill="'+ink+'" stroke-width="3"/>'+
        (allowed?'<circle r="4" fill="'+mint+'"/>':'');
      if(echo) body+='<circle r="15" fill="none" stroke="'+red+'" stroke-width="3"/><path fill-rule="evenodd" transform="translate(12 -12)" fill="'+red+'" stroke="#341d1f" stroke-width="1.5" d="M-9 6V-5Q-9 -9 -5 -9H5Q9 -9 9 -5V6L6 8H-6ZM-5 -5V0H5V-5ZM-7 9L-9 12M7 9L9 12"/>';
      body+='<text class="nr-label" text-anchor="middle" y="34" fill="'+color+'" font-size="16" font-weight="'+(current||c||end?'700':'500')+'">'+name+'</text>';
      platforms+='<g transform="translate('+x+' '+y+')">'+body+'</g>';
      const w=392/(L.columns-1)-4;
      const label=[name,current?'current tram':end?'terminus':c?'pickup '+(c.index+1):special?'relay':'stop',echo?'red tram here':danger?'red tram arriving':allowed?'connected':''].filter(Boolean).join(', ');
      targets+='<g role="button" tabindex="0" aria-label="'+label+'" data-rstop="'+id+'" transform="translate('+x+' '+y+')"><rect x="'+(-w/2)+'" y="-30" width="'+w+'" height="78" rx="8" fill="transparent"/></g>';
    }
    return {map:rails+symbols+platforms,targets};
  }
  const timing = (c,L) => c.open?' '+c.open+'–'+c.close:c.close<L.limit?' by '+c.close:'';
  function goals(L,s){
    const stops=L.calls.map(c => {
      const done=!!(s.mask&c.bit), expired=!done&&s.t>=c.close;
      const icon=done?'✓':L.order?(c.index+1)+'.':'◆';
      return '<span class="'+(done?'nr-done':expired?'nr-red':'nr-gold')+'">'+icon+' '+L.nodes[c.id].name +timing(c,L)+'</span>';
    });
    if(L.relay) stops.push('<span class="'+(s.on?'nr-done':'nr-blue')+'">'+(s.on?'✓':'ϟ')+' '+L.nodes[L.relay].name+'</span>');
    stops.push('<span class="nr-end">▣ '+L.nodes[L.end].name+'</span>');
    return stops.join('');
  }
  function guidance(L,s){
    if(s.at===L.end) return 'At '+L.nodes[s.at].name+'. Tap Run to drive, or Undo to change the route.';
    const missed=L.calls.find(c=>!(s.mask&c.bit) && s.t>=c.close);
    if(missed) return 'Missed '+L.nodes[missed.id].name+'. Undo a few stops or use Hint.';
    if(s.t===L.limit) return 'No turns left. Undo a few stops or use Hint.';
    const c=L.nodes[s.at].call;
    if(c&&!(s.mask&c.bit)) {
      if(L.order&&(s.mask&(c.bit-1))!==c.bit-1) return 'Out of order. Collect the earlier call first.';
      if(s.t<c.open) return 'Early. '+L.nodes[c.id].name+' opens on turn '+c.open+(L.wait?'. You can wait here.':'.');
    }
    const choices=Object.keys(L.nodes[s.at].rail).filter(id=>typeof advance(L,s,id)!=='string');
    if(!choices.length && (!L.wait || typeof advance(L,s,s.at)==='string')) return 'No way through. Undo a stop or use Hint.';
    if(L.echo) return 'Red tram goes from '+L.nodes[phantom(L,s.t)].name+' to '+L.nodes[phantom(L,s.t+1)].name+' next.';
    if(!s.on) return 'Visit '+L.nodes[L.relay].name+' to open the blue rails.';
    if(s.mask===L.all) return 'All aboard. Make for '+L.nodes[L.end].name+' by turn '+L.limit+'.';
    if(!s.t && L.index===0) return 'Start at Depot. Tap Market, Quay or West.';
    if(L.once) return 'Crossed rails are closed. You can revisit a stop.';
    if(L.order) return 'Next call at '+L.nodes[L.calls.find(c=>!(s.mask&c.bit)).id].name+'.';
    return 'Mint rings show your next moves. Each takes one turn.';
  }
  function helpText(L) {
    const parts=[
      'Plot one stop at a time. The mint tram follows your taps. Each move takes one turn. Think as long as you like.',
      'Collect all gold diamonds '+(L.order?'in numbered order':'in any order')+', then enter the checkered square before or on the limit. Tap Run to drive.',
      'Par is the shortest possible run. Match it without Auto-plot for a perfect route. Undo and one-step hints are free.'
    ];
    if(L.wait || L.calls.some(c=>c.close<L.limit)) parts.push('A call marked 4–6 counts on turn 4, 5 or 6.'+(L.wait?' Wait stays put for one turn and counts as a visit.':' Waiting is unavailable here.'));
    if(L.arrows.length) parts.push('Follow the white arrows on one-way rails.');
    if(L.echo) parts.push('The red tram loops around the dotted circuit. The red ring marks its next stop. Never share a stop or travel head-on. You can follow directly behind it.');
    if(L.relay) parts.push('Visit the blue lightning bolt to power the line. Barred blue tracks stay closed until then.');
    if(L.once) parts.push('Never cross a rail twice. An × marks a track you’ve used. You can revisit a stop from a new direction.');
    return parts.map(p=>'<p>'+p+'</p>').join('');
  }
  let active=null;
  function cleanup(){ if(active) active(); }
  function mount(root,index,opts={}){
    cleanup();
    const L=levels[index], pos=coords(L), best=solve(L);
    const par=best.length, saved=(opts.saved && opts.saved.index===index)?opts.saved:{};
    let path=typeof saved.path==='string'?saved.path.slice(0,L.limit):'';
    let states=replay(L,path);
    path=path.slice(0,states.length-1);
    let hints=Number(saved.hints)||0, assisted=!!saved.assisted, running=false, message='', prompt='', timer=null, dead=false;
    let help=false;
    const sound=key=>opts.sound?.(key);
    const save=()=>opts.onSave?.({index,path,hints,assisted});
    root.innerHTML=`<div class="nr-panel">
      <div class="nr-intro"><div>${L.brief}</div><button type="button" data-ract="help" aria-label="Route rules" aria-expanded="false">${icon('help')}</button></div>
      <div class="nr-help" hidden>${helpText(L)}<button type="button" data-ract="help">Close rules</button></div>
      <div class="nr-glass">
        <div class="nr-meter"><span class="nr-clock"></span><span class="nr-track"></span><span class="nr-par">Par ${par}</span></div>
        <svg class="nr-map" viewBox="0 0 480 244" role="group" aria-label="Plan route to ${L.nodes[L.end].name}">${diagramBackground(L)}<g class="nr-draw"></g><g class="nr-tram">${tram}</g><g class="nr-targets"></g></svg>
        <div class="nr-goals"></div>
      </div>
      <div class="nr-message" aria-live="polite"></div>
      <div class="nr-buttons">${button('undo','Undo')}${button('clear','Reset')}${L.wait?button('wait','Wait'):''}${button('hint','Hint')}${button('run','Run')}</div>
      <div class="nr-prompt" hidden><span></span><button type="button" data-ract="plot">Auto-plot</button></div>
    </div>`;
    const el=selector=>root.querySelector('.nr-'+selector);
    const act=key=>root.querySelector('[data-ract="'+key+'"]');
    const frame=el('panel');
    const targets=el('targets'), vehicle=el('tram');
    const cleanupThis=()=>{
      if(dead) return;
      dead=true;
      clearTimeout(timer);
      frame.removeEventListener('click',click);
      frame.removeEventListener('keydown',keys);
      if(active===cleanupThis) active=null;
    };
    active=cleanupThis;
    function paint(step=states.length-1) {
      if(dead) return;
      const s=states[step], point=pos[s.at], complete=s.at===L.end;
      const art=draw(L,s,states,pos);
      const focused=targets.contains(document.activeElement) ? document.activeElement.dataset.rstop : null;
      el('draw').innerHTML=art.map;
      if(!running) {
        targets.innerHTML=art.targets;
        if(focused) targets.querySelector('[data-rstop="'+focused+'"]')?.focus({preventScroll:true});
      }
      vehicle.style.transform='translate('+point.x+'px,'+point.y+'px)';
      el('clock').innerHTML='Turn <b>'+String(step).padStart(2,'0')+'</b> / '+L.limit;
      el('track').innerHTML=Array.from({length:L.limit},(_,i)=>'<i class="'+(step>i?'nr-lit ':'')+(i+1===par?'nr-best':'')+'"></i>').join('');
      el('goals').innerHTML=goals(L,s);
      el('message').textContent=running?(complete?'Arrived at ':'Running through ')+L.nodes[s.at].name+'…':message||guidance(L,s);
      el('message').classList.toggle('nr-red',!!message);
      el('message').classList.toggle('nr-done',complete&&!running);
      if(!running){
        act('undo').disabled=act('clear').disabled=!step;
        act('run').disabled=!complete;
        act('hint').disabled=complete;
        if(L.wait) act('wait').disabled=complete||s.t>=L.limit;
      }
      el('prompt').hidden=!prompt;
      el('prompt').querySelector('span').textContent=prompt;
      act('hint').setAttribute('aria-expanded',String(!!prompt));
      act('help').setAttribute('aria-expanded',String(help));
      el('help').hidden=!help;
    }
    function hint(){
      if(prompt) {prompt='';return;}
      let n=states.length-1, route;
      while(n>=0 && (route=solve(L,states[n]))===null) n--;
      const undo=path.length-n;
      let lead=undo?'Undo '+undo+' move'+(undo===1?'':'s')+', then ':'';
      const id=route[0];
      const action=id===states[n].at?'wait one turn':'tap '+L.nodes[id].name;
      const clue=lead+action;
      prompt=clue[0].toUpperCase()+clue.slice(1)+'. Auto-plot shows the whole route. You’ll miss the star.';
      hints++;
    }
    function run(){
      running=true;
      prompt=''; help=false;
      frame.classList.add('nr-running');
      frame.querySelectorAll('button').forEach(b=>b.disabled=true);
      sound('run');
      const delay=global.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 35:Math.min(300,Math.max(125,Math.round(2400/path.length)));
      vehicle.style.transitionDuration='0ms';
      let step=0;
      function animate(){
        if(dead) return;
        if(step<states.length){
          if(step===1 && delay>35) vehicle.style.transitionDuration=delay*.82+'ms';
          paint(step++);
          timer=setTimeout(animate,delay);
          return;
        }
        sound('win');
        opts.onWin?.({perfect:path.length===par&&!assisted,hints,assisted,moves:path.length,par});
      }
      animate();
    }
    function action(key,id){
      if(dead||running) return;
      message='';
      if (key!=='hint') prompt='';
      const s=states[states.length-1];
      if(key==='run' && s.at===L.end) {run();return;}
      if(key==='clear') path='';
      else if(key==='undo') path=path.slice(0,-1);
      else if(key==='help') help=!help;
      else if(key==='hint') hint();
      else if(key==='plot') {path=best;assisted=true;}
      else if(key==='wait'||id){
        if(key==='wait') id=s.at;
        if(id===s.at && !key) message=L.wait?'Use Wait to stay here for one turn.':'Tap a different stop with a mint ring.';
        else {
          const next=advance(L,s,id);
          if(typeof next==='string') message=next;
          else path+=id;
        }
      }
      sound(message?'error':'tap');
      states=replay(L,path);
      paint();
      if(prompt) el('prompt').scrollIntoView({block:'nearest'});
      save();
    }
    function click(e){
      const target=e.target.closest('[data-rstop],[data-ract]');
      if(target&&!target.disabled)action(target.dataset.ract,target.dataset.rstop);
    }
    function keys(e){
      if(e.target.dataset.rstop && (e.key==='Enter'||e.key===' ')){
        e.preventDefault();
        action(null,e.target.dataset.rstop);
      }
    }
    frame.addEventListener('click',click);
    frame.addEventListener('keydown',keys);
    paint();
    return cleanupThis;
  }
  global.Routes={levels,mount,cleanup};
})(window);
