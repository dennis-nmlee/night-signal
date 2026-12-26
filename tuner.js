/* Night Signal • two-channel radio receiver */
(() => {
  'use strict';
  const names = {
    G: ['Gain', 'height'], B: ['Bias', 'vertical position'],
    P: ['Phase', 'horizontal position'], R: ['Rate', 'wave count'],
    E: ['Echo', 'ripple depth'], S: ['Skew', 'peak shape']
  };
  // Band format: dials, initial positions, target, cycles, wave shape, prompt,
  // and optional cross-feed links. For example, 'PB' routes phase into bias.
  const bands = [
    [
      ['GB', [3,9], [10,5], 2.3, 0, 'Gain sets height. Bias moves the wave up or down.'],
      ['GP', [9,2], [5,9], 2.5, 1, 'Phase slides the wave sideways. Match the peaks, then the height.']
    ], [
      ['RP', [1,10], [9,5], 2.5, 0, 'Rate sets the number of waves. Phase lines up the peaks.'],
      ['GPR', [2,3,10], [9,8,4], 3, 1, 'Match the spacing with Rate, then adjust Phase and Gain.']
    ], [
      ['GE', [10,2], [5,11], 2.6, 2, 'Echo adds little ripples. Gain changes the whole wave.'],
      ['EPB', [11,9,3], [3,4,9], 2.2, 2, 'Use Bias to centre the trace, then match the ripples and peaks.']
    ], [
      ['SP', [2,10], [10,4], 2.8, 3, 'Skew reshapes the peaks. Phase slides them sideways.'],
      ['GRS', [4,9,1], [10,2,8], 3.3, 3, 'Count the peaks for Rate. Then match their shape with Skew.']
    ], [
      ['PB', [2,11], [9,4], 2.2, 4, 'Phase also shifts the wave vertically. Set Phase before Bias.', 'PB'],
      ['RGB', [9,3,8], [2,10,3], 3.4, 4, 'Rate also changes height. Set the spacing first, then Gain and Bias.', 'RG']
    ], [
      ['ERG', [10,8,3], [3,3,9], 3.1, 2, 'Echo also changes Gain. Get the spacing and ripples right first.', 'EG'],
      ['SPR', [3,10,9], [10,5,2], 3.1, 3, 'Rate also shifts Phase. Count the peaks before lining them up.', 'RP'],
      ['BEP', [4,11,9], [9,5,3], 2.4, 5, 'Phase also changes Bias. Slide the crests into place, then centre.', 'PB']
    ], [
      ['BGS', [9,10,1], [4,3,9], 2.9, 3, 'Skew also changes Gain. Compare the width of the crests and dips.', 'SG'],
      ['PRE', [2,2,11], [10,9,3], 2.5, 2, 'Rate shifts Phase, which changes Echo. Work in that order.', 'RP', 'PE'],
      ['RBG', [3,4,9], [11,9,3], 2.8, 4, 'Gain shifts Bias. Bias changes Rate. Leave the spacing until last.', 'GB', 'BR']
    ], [
      ['EGS', [4,9,2], [11,3,10], 2.2, 5, 'Skew changes Echo, which changes Gain. Match the shape first.', 'SE', 'EG'],
      ['PRS', [11,3,8], [3,9,2], 3.1, 3, 'Rate shifts Phase, which changes Skew. Count the peaks first.', 'RP', 'PS'],
      ['GRE', [3,10,2], [10,3,9], 3.5, 5, 'Rate changes Echo, which changes Gain. Tune from wide to fine.', 'RE', 'EG']
    ]
  ];
  const stations = ['87.9','90.4','91.7','94.6','98.2','101.3','103.8','107.1'];
  const cap = n => Math.max(0, Math.min(12, Math.round(n)));
  const pair = i => ('0' + i).slice(-2);
  const tau = Math.PI * 2;

  function makeTrace(row, values) {
    const [axes, , , freq, shape, , ...links] = row;
    const d = {G:7,B:6,P:6,R:6,E:0,S:6};
    values.forEach((v,i) => { d[axes[i]] = v; });
    // Each linked stage adds a little of its output to the next stage.
    links.forEach(([from,to]) => { d[to] += (d[from]-6) * .5; });
    const cycles = freq + .2*(d.R-6);
    const amp = .48 + .04*(d.G-6);
    const shift = .38*(d.P-6);
    const harmonic = .038*d.E;
    const asym = .18*(d.S-6);
    const points = [];
    for (let i = 0; i <= 400; i++) {
      const x = i / 400;
      const p = cycles*tau*(x-.5) + shift;
      let y = Math.sin(p + asym*Math.sin(p));
      if (shape===1) y *= .73 + .27*Math.cos(tau*(x-.5));
      if (shape===2) y += harmonic*Math.sin(3*p+.67);
      if (shape===3) y = Math.tanh(1.8*y)*.97;
      if (shape===4) y = (y+.26*Math.cos(p*2+.74))*(.84+.16*Math.cos(tau*x));
      if (shape===5) y = y*(.75+.22*Math.sin(tau*x)) + harmonic*Math.sin(4*p+1.2);
      const signal = .06*(d.B-6) + amp*y;
      // Soft clipping keeps even the largest wave within the glass.
      points.push((i ? 'L' : 'M') + (i*1.4).toFixed(1) + ' ' + (90-84*Math.tanh(signal*1.16)).toFixed(1));
    }
    return points.join('');
  }

  const tickMarks = Array.from({length:13}, (_,i) =>
    '<path d="M50 3v'+(i%3===0?6:3.5)+'" transform="rotate('+(i*22.5-135)+' 50 50)"/>').join('');

  function dial(key,i) {
    const [title,role] = names[key];
    return `<div class="rx-bank">
      <div class="rx-name">${title}</div>
      <div class="rx-dial" tabindex="0" role="slider" aria-label="${title}, ${role}" aria-valuemin="0" aria-valuemax="12" aria-orientation="vertical" data-axis="${i}">
        <svg aria-hidden="true" class="rx-scale" viewBox="0 0 100 100">
          <path class="rx-track" d="M22 78A39.6 39.6 0 1 1 78 78" pathLength="12"/>
          <path class="rx-meter" d="M22 78A39.6 39.6 0 1 1 78 78" pathLength="12"/>
          <g>${tickMarks}</g>
        </svg>
        <div class="rx-knurl"><div class="rx-face"><span></span><b></b></div></div>
      </div>
      <div class="rx-trim">
        <button type="button" data-n="-1" aria-label="Decrease ${title}" data-axis="${i}">−</button>
        <button type="button" data-n="1" aria-label="Increase ${title}" data-axis="${i}">+</button>
      </div>
    </div>`;
  }

  function scope() {
    return `<div class="rx-glass">
      <div class="rx-key">
        <span class="rx-live">Live</span><span class="rx-goal">Target</span>
        <span class="rx-pct"></span>
      </div>
      <svg class="rx-scope" aria-hidden="true" viewBox="0 0 560 180" preserveAspectRatio="none">
        <path class="rx-axis" d="M0 90H560M280 0V180"/>
        <path class="rx-glow" />
        <path class="rx-line" />
        <path class="rx-reference" />
      </svg>
    </div>`;
  }

  function mount(container, chapter, opts={}) {
    if (!Number.isInteger(chapter) || !bands[chapter]) throw new RangeError('Unknown receiver chapter');
    const list = [bands[chapter][chapter===4?1:0]];
    const state = opts.saved;
    const valid = state && state.c===chapter && state.version===1 && Number.isInteger(state.b) && list[state.b] &&
      Array.isArray(state.v) && state.v.length===list[state.b][0].length &&
      state.v.every(n => Number.isInteger(n) && n>=0 && n<=12);
    let b = valid ? state.b : 0;
    let values = valid ? state.v.slice() : list[0][1].slice();
    let hints = valid && Number.isSafeInteger(state.h) && state.h>=0 ? state.h : 0;
    let guidance = !!(valid && state.help);
    let matched = false, busy = false, dead = false, drag = null, lastSound = -Infinity;
    const panel = document.createElement('section');
    panel.className = 'ns-rx';
    panel.setAttribute('aria-label','Radio receiver');
    container.replaceChildren(panel);
    const get = cls => panel.querySelector('.rx-'+cls);
    const save = () => opts.onSave?.({version:1,c:chapter,b,v:values.slice(),h:hints,help:guidance});

    function drawBand() {
      const row = list[b];
      panel.innerHTML = `
        <div class="rx-head">
          <span class="rx-station">RX <strong>${stations[chapter]}</strong> MHz</span>
          <span class="rx-progress">${chapter===0?'Bank':'Depot'}
            <span aria-hidden="true">${list.map((_,n)=>'<i class="'+(n===b?'now':n<b?'done':'')+'"></i>').join('')}</span>
          </span>
        </div>
        ${scope()}
        <div class="rx-guide" role="status" aria-live="polite"></div>
        <div class="rx-controls">${[...row[0]].map(dial).join('')}</div>
        <div class="rx-action">
          <button type="button" class="rx-hint">Hint</button>
          <button type="button" class="rx-lock">Lock band</button>
        </div>`;
      get('reference').setAttribute('d', makeTrace(row,row[2]));
      render();
    }

    function render() {
      const row = list[b];
      const [axes, , target, , , prompt, ...links] = row;
      const delta = target.map((n,i) => Math.abs(n-values[i]));
      matched = delta.every(n=>n===0);
      panel.classList.toggle('rx-matched',matched);
      const maxDiff = target.reduce((sum,n)=>sum+Math.max(n,12-n),0);
      const alignment = Math.round(100*(1-delta.reduce((a,n)=>a+n,0)/maxDiff));
      const line = makeTrace(row,values);
      get('glow').setAttribute('d',line);
      get('line').setAttribute('d',line);
      get('pct').textContent = alignment + '%';
      panel.querySelectorAll('.rx-dial').forEach((el,i) => {
        el.style.setProperty('--turn',(values[i]*22.5-135)+'deg');
        el.querySelector('b').textContent = pair(values[i]);
        el.querySelector('.rx-meter').setAttribute('stroke-dasharray',values[i]+' 13');
        el.setAttribute('aria-valuenow',values[i]);
        el.setAttribute('aria-valuetext',values[i]+' of 12, '+alignment+'% aligned');
        el.setAttribute('aria-disabled',String(matched));
      });
      panel.querySelectorAll('[data-n]').forEach(el=>{
        const next = values[el.dataset.axis] + Number(el.dataset.n);
        el.disabled = matched || next<0 || next>12;
      });
      const last = b===list.length-1;
      get('lock').disabled = !matched;
      get('lock').textContent = last ? 'Receive signal' : 'Lock band';
      get('hint').disabled = matched;
      get('hint').textContent = guidance && !matched ? 'Auto-tune' : 'Hint';
      let message = prompt;
      if (matched) message = last ? 'Signal clear. Receive the transmission.' : 'Waves aligned. Lock this band to keep it.';
      else if (guidance) {
        const order = [...links.map(link=>link[0]), ...axes];
        const key = order.find(k => delta[axes.indexOf(k)]);
        const index = axes.indexOf(key);
        message = 'Set '+names[key][0]+' to '+pair(target[index])+'. Use '+(values[index]<target[index]?'+ to raise':'− to lower')+' the dial.';
      } else if (chapter===0 && b===0 && values.every((v,k)=>v===row[1][k])) {
        message = 'Match the solid line to the dashes. Drag dials up or down, or tap − and +.';
      }
      if (get('guide').textContent !== message) get('guide').textContent = message;
    }

    function change(i,n,finish=true) {
      if (matched || busy || dead) return;
      const old = values[i];
      values[i] = cap(n);
      const target = list[b][2];
      const snap = finish && target.every((v,j)=>Math.abs(v-values[j])<=1);
      if (snap) values = target.slice();
      if (!snap && values[i]===old) return;
      render();
      save();
      if (performance.now()-lastSound>50 || matched) {
        opts.sound?.('tap');
        lastSound = performance.now();
      }
    }

    function handleClick(event) {
      const el = event.target.closest('button');
      if (!el || busy || dead || drag || el.disabled) return;
      if (el.classList.contains('rx-lock') && matched) {
        busy = true;
        el.disabled = true;
        const last = b===list.length-1;
        opts.sound?.(last ? 'win' : 'tap');
        if (last) {
          opts.onWin?.({perfect:hints===0,hints});
          return;
        }
        b++; values = list[b][1].slice(); guidance=false;
        drawBand();
        save();
        if (event.detail===0) get('dial').focus({preventScroll:true});
        busy = false;
      } else if (el.classList.contains('rx-hint') && !matched) {
        hints++;
        if (guidance) values = list[b][2].slice();
        guidance = true;
        opts.sound?.('tap');
        render();
        save();
        if (matched && event.detail===0) get('lock').focus({preventScroll:true});
      } else if (el.dataset.n) {
        const i = Number(el.dataset.axis);
        change(i,values[i]+Number(el.dataset.n));
        if (matched && event.detail===0) get('lock').focus({preventScroll:true});
      }
    }

    function press(event) {
      const dial = event.target.closest('.rx-dial');
      if (!dial || busy || dead || drag || matched || event.button!==0) return;
      event.preventDefault();
      const i = Number(dial.dataset.axis);
      drag = {id:event.pointerId, i, y:event.clientY, value:values[i], knob:dial};
      dial.setPointerCapture(event.pointerId);
      dial.focus({preventScroll:true});
    }

    function turn(event) {
      if (!drag || drag.id!==event.pointerId || dead) return;
      const amount = (drag.y-event.clientY)/10;
      change(drag.i,drag.value+amount,false);
      if (drag && (drag.value+amount>12 || drag.value+amount<0) && !matched) {
        drag.value = values[drag.i];
        drag.y = event.clientY;
      }
    }

    function lift(event) {
      if (!drag || drag.id!==event.pointerId) return;
      const i = drag.i;
      drag = null;
      change(i, values[i]);
    }

    function keydown(event) {
      const dial = event.target.closest('.rx-dial');
      if (!dial || matched || drag || dead) return;
      const i = Number(dial.dataset.axis);
      const commands = {ArrowUp:1, ArrowRight:1, ArrowLeft:-1, ArrowDown:-1, PageUp:3, PageDown:-3, Home:-12, End:12};
      if (!Object.prototype.hasOwnProperty.call(commands,event.key)) return;
      event.preventDefault();
      event.stopPropagation();
      change(i,values[i]+commands[event.key]);
      if (matched) get('lock').focus({preventScroll:true});
    }

    const handlers = {click:handleClick,pointerdown:press,pointermove:turn,pointerup:lift,pointercancel:lift,lostpointercapture:lift,keydown};
    Object.entries(handlers).forEach(([type,fn])=>panel.addEventListener(type,fn));
    drawBand();
    return () => {
      if (dead) return;
      dead = true;
      Object.entries(handlers).forEach(([type,fn])=>panel.removeEventListener(type,fn));
      if (drag && drag.knob.hasPointerCapture(drag.id)) drag.knob.releasePointerCapture(drag.id);
      drag = null;
      panel.remove();
    };
  }

  window.Tuner = {mount};
})();
