// Night Signal • self-hosted sound. Call enable(true) from a user gesture.
window.Score = (() => {
  'use strict';
  const tracks = ['menu','route','danger','memory','dawn'];
  // Decoded frames without MP3 encoder delay. Some WebKit builds expose
  // the initial delay and final frame padding, unlike Chromium.
  const frames = {menu:2710560,route:2618129,danger:2658457,memory:2593920,dawn:2658462,rain:1310400};
  const levels = {menu:.54, route:.48, danger:.51, memory:.59, dawn:.57, rain:.18, tap:.47, bell:.38, run:.55};
  const cache = new Map(), positions = new Map(), live = new Map(), fx = new Set();
  let context, output, active = false, ambient = false, song = null, volume = 1;
  let lastTap = -1, lastBell = -1;
  const ready = () => active && context && !document.hidden;
  function load(id) {
    if (cache.has(id)) {
      const cached = cache.get(id);
      cache.delete(id);
      cache.set(id,cached);
      return cached;
    }
    const file = id + '.mp3';
    const task = fetch(window.ASSETS?.[file] || file)
      .then(response => {
        if (!response.ok) throw new Error('Audio unavailable');
        return response.arrayBuffer();
      })
      .then(bytes => new Promise((ok,fail) => context.decodeAudioData(bytes,ok,fail)))
      .catch(() => {if (cache.get(id) === task) cache.delete(id); return null;});
    cache.set(id, task);
    // Keep two full songs plus the short effects on memory-constrained phones.
    const songs = Array.from(cache.keys()).filter(key => tracks.includes(key));
    while (songs.length > 2) {
      const i = songs.findIndex(key => key !== live.get('music')?.id && key !== id);
      if (i < 0) break;
      cache.delete(songs.splice(i,1)[0]);
    }
    return task;
  }
  function release(src,gain) { src.disconnect(); gain.disconnect(); }
  function fade(bus, seconds) {
    const current = live.get(bus);
    if (!current) return;
    live.delete(bus);
    const {id, src, gain, started} = current;
    const now = context.currentTime;
    positions.set(id,(now - started) % (src.loopEnd - src.loopStart));
    if (gain.gain.cancelAndHoldAtTime) gain.gain.cancelAndHoldAtTime(now);
    else {
      const level = gain.gain.value;
      gain.gain.cancelScheduledValues(now);
      gain.gain.setValueAtTime(level, now);
    }
    gain.gain.linearRampToValueAtTime(0, now + seconds);
    src.stop(now + seconds + .02);
  }
  const desired = bus => bus==='music' ? song : (ambient ? 'rain' : null);
  async function sync(bus) {
    if (!ready()) return;
    const id = desired(bus);
    if (!id) return fade(bus,.52);
    if (live.get(bus)?.id === id) return;
    const buffer = await load(id);
    if (!ready() || id !== desired(bus) || live.get(bus)?.id === id) return;
    if (!buffer) return fade(bus,.45);
    fade(bus,.85);
    const src = context.createBufferSource(), gain = context.createGain();
    const now = context.currentTime, offset = positions.get(id) || 0;
    src.buffer = buffer;
    src.loop = true;
    const length = frames[id] / 48000;
    src.loopStart = Math.min(1105 / 48000, Math.max(0,buffer.duration-length));
    src.loopEnd = Math.min(buffer.duration,src.loopStart + length);
    src.connect(gain).connect(output);
    gain.gain.setValueAtTime(0,now);
    gain.gain.linearRampToValueAtTime(levels[id],now + (bus === 'music' ? .88 : 1.4));
    src.onended = () => release(src,gain);
    src.start(now,src.loopStart+offset);
    live.set(bus,{id, src, gain, started:now-offset});
  }
  async function play(event) {
    if (!ready()) return;
    const tone=/^chime[0-3]$/.test(event);
    const id = tone?'bell':({win:'bell',error:'tap'})[event] || event;
    if (!['tap','run','bell'].includes(id)) return;
    const start = context.currentTime;
    if (id === 'tap' && start-lastTap < .045) return;
    if (!tone && id === 'bell' && start-lastBell < .45) return;
    if (id === 'tap') lastTap = start;
    if (!tone && id === 'bell') lastBell = start;
    const buffer = await load(id);
    if (!ready() || !buffer || context.currentTime-start > (id==='tap' ? .14 : .8)) return;
    const src=context.createBufferSource(), gain=context.createGain();
    src.buffer = buffer;
    if (event==='error') src.playbackRate.value=.73;
    if(tone)src.playbackRate.value=[.76,.95,1.2,1.48][+event[5]];
    gain.gain.value=tone ? .39 :levels[id];
    src.connect(gain).connect(output);
    fx.add(src);
    src.onended = () => { fx.delete(src); release(src,gain); };
    src.start();
  }
  function unlock() {
    if (!ready()) return;
    if (context.state !== 'running' && context.state !== 'closed') context.resume().catch(()=>{});
    sync('music');
    sync('ambient');
  }
  function enable(flag) {
    if (!flag) {
      active=false;
      if (!context) return false;
      fade('music',.13);
      fade('ambient',.13);
      fx.forEach(s => s.stop());
      return false;
    }
    if (!context || context.state === 'closed') {
      try {
        if (context) { live.clear(); fx.clear(); cache.clear(); }
        const Audio = window.AudioContext || window.webkitAudioContext;
        context = new Audio({latencyHint:'interactive'});
        output = context.createGain();
        output.gain.value = volume;
        output.connect(context.destination);
      } catch { return false; }
    }
    active=true;
    unlock();
    ['tap','bell','run'].forEach(load);
    return true;
  }
  document.addEventListener('visibilitychange', () => {
    if (!context) return;
    if (document.hidden) {
      fx.forEach(s => s.stop());
      context.suspend().catch(()=>{});
    } else unlock();
  });
  const recover = () => { if (context && context.state!=='running') unlock(); };
  document.addEventListener('pointerdown',recover,{passive:true});
  document.addEventListener('touchend',recover,{passive:true});
  document.addEventListener('keydown',recover);
  window.addEventListener('pageshow',recover);
  return {
    enable, fx:play,
    music(id) { song = tracks.includes(id) ? id : null; sync('music'); },
    rain(flag) { ambient = Boolean(flag); sync('ambient'); },
    volume(v) {
      if (!Number.isFinite(v)) return;
      volume = Math.max(0,Math.min(1,v));
      if (output) output.gain.setTargetAtTime(volume,context.currentTime,.05);
    },
    get enabled() { return active; }
  };
})();
