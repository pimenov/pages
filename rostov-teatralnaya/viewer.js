(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const film = $('film'), watch = $('watch'), transfer = $('transfer'), panel = $('frames');
  const viewer = $('viewer'), scene = $('scene'), v = $('sheet'), slider = $('seek'), num = $('num');
  const play = $('play'), full = $('full'), list = [...document.querySelectorAll('[data-mode]')];
  const chapters = [...document.querySelectorAll('[data-start]')];
  const canvases = list.map(b => b.querySelector('canvas').getContext('2d'));
  const clamp = f => Math.max(0, Math.min(449, Math.round(f)));
  const byClock = t => clamp(Math.floor((t || 0) * 30 + 1e-5));
  const posterFrame = 315; // The steel/wire cover is from the same route.
  let frame = 0, mode = 2, target = null, run = false, busy, first = true, failed = false;
  let width = matchMedia('(max-width:640px)').matches || navigator.connection?.saveData ||
    !v.canPlayType('video/mp4; codecs="avc1.640033"') ? 640 : 1280;
  let lastThumb = -1, heroFrame = posterFrame, seekRequest = 0;
  let checkTimer, retries = 0, readable = true;
  const marker=document.createElement('canvas');
  marker.width=9;marker.height=1;
  const probe=marker.getContext('2d',{willReadFrequently:true});
  const hasCallback = 'requestVideoFrameCallback' in v;
  viewer.hidden = false;

  // Keep the standard subscription block, but place the film first.
  function placeSubscriptions() {
    const subs = document.querySelector('[data-lab-subscribe]');
    if (subs) document.querySelector('main').after(subs);
  }
  if (document.readyState === 'complete') placeSubscriptions();
  else document.addEventListener('DOMContentLoaded', placeSubscriptions, {once:true});

  function highlight(f) {
    frame = clamp(f);
    if (document.activeElement !== num) num.value = frame+1;
    slider.value = frame+1;
    slider.setAttribute('aria-valuetext', 'Кадр '+(frame+1)+' из 450');
    slider.parentNode.style.setProperty('--percent', (frame/449*100)+'%');
    const section = chapters.filter(b=> +b.dataset.start<=frame).pop();
    if (section.getAttribute('aria-current')!=='step') {
      for (const b of chapters) b.removeAttribute('aria-current');
      section.setAttribute('aria-current','step');
    }
    const desc = list[mode].getAttribute('aria-label')+'. '+section.title+'.';
    if (scene.getAttribute('aria-label')!==desc) scene.setAttribute('aria-label',desc);
  }
  function selectMode(i) {
    mode = i;
    for(const b of list) b.setAttribute('aria-pressed', String(+b.dataset.mode===i));
    scene.style.setProperty('--col',i%3);
    scene.style.setProperty('--row',Math.floor(i/3));
    $('mode-name').textContent = list[i].getAttribute('aria-label');
    $('explain').textContent = list[i].dataset.description;
    highlight(frame);
  }
  function thumbs() {
    if (v.readyState<2 || !v.videoWidth) return;
    const w=v.videoWidth/3, h=v.videoHeight/3;
    for(let i=0;i<8;i++) canvases[i]?.drawImage(v,i%3*w,Math.floor(i/3)*h,w,h,0,0,240,135);
    lastThumb=frame;
  }
  function playing(state) {
    run=state;
    play.classList.toggle('on',state);
    play.setAttribute('aria-label',state?'Остановить полёт':'Воспроизвести полёт');
    play.title=(state?'Остановить':'Воспроизвести')+', пробел';
  }
  function halt() {
    playing(false);
    v.pause();
  }
  function wait() {
    if (!busy) busy=setTimeout(()=>{$('loading').hidden=false;},350);
  }
  function clearWait() {
    clearTimeout(busy);busy=null;$('loading').hidden=true;
  }
  function openSource() {
    failed=false;$('viewer-error').hidden=true;
    wait();v.muted=true;v.preload='auto';v.src='assets/views-'+width+'.mp4';v.load();
  }
  function resume() {
    if (!run) return;
    v.play().catch(err=>{
      if(err.name!=='AbortError' && !v.error && run) {playing(false);clearWait();}
    });
  }
  // WebKit can report a completed seek while retaining an earlier decoded
  // picture. The unused ninth tile carries a tiny frame number. Read it once
  // after the user stops scrubbing, never during playback.
  function checkStill(n) {
    if(v.seeking || run || v.readyState<2 || target!==null || frame!==n)return;
    if (probe && readable) {
      try {
        const w=v.videoWidth/3,h=v.videoHeight/3,step=w/40;
        probe.drawImage(v,2*w+step,2*h+step,9*step,step,0,0,9,1);
        const data=probe.getImageData(0,0,9,1).data;
        let got=0;
        for (let i=0;i<9;i++) if(data[i*4]>128)got|=1<<i;
        if (got!==n && retries<3) {
          target=n;retries++;
          v.currentTime=(n+(retries%2?.72:.28))/30;
          return;
        }
      } catch(_) {readable=false;} // file:// or privacy restrictions.
    }
    thumbs();
  }
  function settle() {
    if (v.readyState<2 || target===null || v.seeking) return;
    if (byClock(v.currentTime)!==target) {seekTarget();return;}
    highlight(target);target=null;
    clearWait();scene.classList.add('ready');thumbs();resume();
    if(!run)checkTimer=setTimeout(checkStill,95,frame);
  }
  function seekTarget() {
    // Issue at most one seek per paint, including seeks queued from 'seeked'.
    // AVFoundation can otherwise show the earlier picture with the newer time.
    if (seekRequest || target===null || v.seeking || v.readyState<1) return;
    seekRequest=requestAnimationFrame(()=>{
      seekRequest=0;
      if (target===null || v.seeking || v.readyState<1) return;
      const exact=(target+.5)/30;
      if (Math.abs(v.currentTime-exact)<.000001) settle();
      else v.currentTime=exact;
    });
  }
  function go(n,auto=false) {
    clearTimeout(checkTimer);retries=0;
    film.pause();halt();
    target=clamp(n);highlight(target);playing(auto);
    if(failed || !v.hasAttribute('src')) {
      if (target===0 && !auto && !failed) {target=null;return;}
      openSource();
    } else {
      wait();seekTarget();
    }
  }
  function stop() { if(run) go(frame); }
  function toggle() {
    if(run) stop();
    else go(frame===449?0:frame,true);
  }
  v.addEventListener('loadedmetadata',seekTarget);
  v.addEventListener('seeked',settle);
  v.addEventListener('loadeddata',()=>{if(!v.seeking && target!==null) seekTarget();});
  v.addEventListener('ended',()=>go(449));
  v.addEventListener('waiting',()=>{if(run)wait();});
  v.addEventListener('playing',clearWait);
  v.addEventListener('error',()=>{
    clearWait();
    if (width===1280){width=640;target=frame;openSource();return;}
    halt();target=null;failed=true;scene.classList.remove('ready');
    $('viewer-error').hidden=false;
  });
  $('retry').onclick=()=>go(frame);
  function update(n) {
    if(!run || target!==null || v.seeking) return;
    highlight(n); if(Math.abs(lastThumb-frame)>=3)thumbs();
  }
  if(hasCallback) {
    const sync = (_,meta)=>{
      if(!v.seeking && target===null) {
        if(run)update(Math.round(meta.mediaTime*30));
        else thumbs();
      }
      v.requestVideoFrameCallback(sync);
    };
    v.requestVideoFrameCallback(sync);
  } else {
    let raf;
    v.onplay=()=>{const tick=()=>{update(byClock(v.currentTime));if(!v.paused)raf=requestAnimationFrame(tick);};cancelAnimationFrame(raf);tick();};
  }
  play.onclick=toggle;
  $('prev').onclick=()=>go(frame-1);$('next').onclick=()=>go(frame+1);
  slider.oninput=()=>go(+slider.value-1);
  chapters.forEach(b=>b.onclick=()=>go(+b.dataset.start));
  list.forEach((b,i)=>b.onclick=()=>selectMode(i));
  function setNumber(){
    if(Number.isFinite(num.valueAsNumber))go(num.valueAsNumber-1);
    num.value=frame+1;
  }
  num.addEventListener('change',setNumber);
  num.addEventListener('focus',()=>{stop();num.select()});
  num.addEventListener('keydown',e=>{
    if(e.key==='Enter'){e.preventDefault();setNumber();num.blur();}
    if(e.key==='Escape'){num.value=frame+1;num.blur();}
  });
  panel.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||e.target===num)return;
    if(/^[1-8]$/.test(e.key)) selectMode(+e.key-1);
    else if(e.key==='ArrowLeft')go(frame-1);
    else if(e.key==='ArrowRight')go(frame+1);
    else if(e.key==='Home')go(0);
    else if(e.key==='End')go(449);
    else if(e.code==='Space'&&e.target.tagName!=='BUTTON') toggle();
    else return;
    e.preventDefault();
  });
  if(document.fullscreenEnabled && viewer.requestFullscreen) {
    full.hidden=false;
    full.onclick=async()=>{
      try{if(document.fullscreenElement===viewer)await document.exitFullscreen();
       else await viewer.requestFullscreen();}catch(_){full.hidden=true;}
    };
    document.addEventListener('fullscreenchange',()=>{
      let opened=document.fullscreenElement===viewer;
      full.classList.toggle('on',opened);
      full.title=opened?'Вернуться на страницу':'На весь экран';
      full.setAttribute('aria-label',full.title);
    });
  }
  function revealFrame(e) {
    e.preventDefault();
    const f=first?posterFrame:film.ended?449:heroFrame;
    film.pause();
    // The top navigation goes straight to the explorer. The link under the film
    // transfers the exact displayed shot, even when the cover is still visible.
    if(e.currentTarget===transfer || !first)go(f);
    panel.focus({preventScroll:true});
    panel.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  }
  transfer.onclick=revealFrame;
  document.querySelector('[data-jump]').onclick=revealFrame;
  film.controls=false;watch.hidden=false;
  function notifyHero(f) {
    heroFrame=clamp(f);
    if(!first)transfer.firstElementChild.textContent='Разобрать кадр '+(heroFrame+1);
  }
  function filmStarted() {
    // Stop the lower player without pausing this one.
    if(run){halt();target=frame;seekTarget();}
    first=false;watch.hidden=true;film.controls=true;
    notifyHero(byClock(film.currentTime));
  }
  watch.onclick=()=>{
    filmStarted();
    film.play().catch(err=>{if(err.name!=='AbortError')$('film-error').hidden=false;});
  };
  film.addEventListener('play',filmStarted);
  film.addEventListener('error',()=>{$('film-error').hidden=false;});
  film.addEventListener('playing',()=>{$('film-error').hidden=true;});
  if(hasCallback){
    const heroTick=(_,meta)=>{
      // A callback queued before a seek can arrive after 'seeked' in WebKit.
      if(!first && !film.seeking && !film.paused)notifyHero(Math.round(meta.mediaTime*30));
      film.requestVideoFrameCallback(heroTick);
    };
    film.requestVideoFrameCallback(heroTick);
  }else{
    film.addEventListener('timeupdate',()=>notifyHero(byClock(film.currentTime)));
  }
  film.addEventListener('pause',()=>notifyHero(byClock(film.currentTime)));
  film.addEventListener('seeked',()=>notifyHero(byClock(film.currentTime)));
  film.addEventListener('ended',()=>notifyHero(449));
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  highlight(frame);
})();
