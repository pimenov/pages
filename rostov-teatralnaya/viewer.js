(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const films = [$('film'), $('long'), $('gust')];
  let film = films[0];
  const watch = $('watch'), transfer = $('transfer'), panel = $('frames');
  const viewer = $('viewer'), scene = $('scene'), v = $('sheet'), slider = $('seek'), num = $('num');
  const play = $('play'), full = $('full'), list = [...document.querySelectorAll('[data-mode]')];
  const chapterBar = viewer.querySelector('.chapters'), track = viewer.querySelector('.track');
  const tour = {
    count: 450, file: 'views', poster: 'first.jpg',
    chapters: [...chapterBar.children].map(b=>[+b.dataset.start,b.textContent,b.title]),
    hint: $('frame-hint').textContent,
    descriptions: list.map(b=>b.dataset.description)
  };
  const gust = {
    count: 240, file: 'poryv-views', poster: 'poryv-first.jpg',
    chapters: [[0,'Лужа','Отражение фасада в луже'],[42,'Ветка','Порыв качает ветку'],
      [72,'Рябь','По воде расходятся волны'],[139,'Театр','Камера поднимается к фасаду']],
    hint: 'Останови «Порыв у театра» на любом из 240 кадров. Посмотри, как рябь меняет отражение, и сравни тот же кадр в других режимах.',
    descriptions: [
      'В воде отражается фасад театра. С порывом ветра его прямые линии начинают дрожать.',
      tour.descriptions[1],
      'Светлые линии показывают рёбра треугольников. Янтарным выделены ветки и листья на переднем плане.',
      tour.descriptions[3],
      'Вода отмечена синим, листья зелёным, ветки коричневым, остекление театра бирюзовым.',
      'Цвет показывает направление поверхности. На воде полосы проступают там, где ветер наклоняет волну.',
      'Ближняя ветка светлая, далёкий театр тёмный. Расстояние отсчитывается до поверхности воды, в которой отражается фасад.',
      'На макете видны фасад, его отражение и ветка перед камерой. Шаг сетки на земле — 10 метров.'
    ]
  };
  let dataset = tour, chapters = [...chapterBar.children], cuts = [];
  const filmOptions = [
    {dataset:tour, hash:'', duration:'15 секунд', label:'Смотреть фильм о сборке модели', note:'Как устроена 3D-модель площади', coverFrame:315},
    {dataset:tour, hash:'#full-film', duration:'22 секунды', label:'Смотреть полный фильм', note:'Площадь после дождя, в цвете', coverFrame:0},
    {dataset:gust, hash:'#poryv', duration:'8 секунд', label:'Смотреть «Порыв у театра»', note:'Ветер и рябь у театра Горького', coverFrame:0}
  ];
  const canvases = list.map(b => b.querySelector('canvas').getContext('2d'));
  const clamp = f => Math.max(0, Math.min(dataset.count-1, Math.round(f)));
  const byClock = t => clamp(Math.floor((t || 0) * 30 + 1e-5));
  let frame = 0, mode = 2, target = null, run = false, busy, failed = false;
  let width = matchMedia('(max-width:640px)').matches || navigator.connection?.saveData ||
    !v.canPlayType('video/mp4; codecs="avc1.640033"') ? 640 : 1280;
  let lastThumb = -1, heroFrame = filmOptions[0].coverFrame, seekRequest = 0;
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
    slider.setAttribute('aria-valuetext', 'Кадр '+(frame+1)+' из '+dataset.count);
    slider.parentNode.style.setProperty('--percent', (frame/(dataset.count-1)*100)+'%');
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
    $('explain').textContent = dataset.descriptions[i];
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
    play.setAttribute('aria-label',state?'Остановить просмотр':'Воспроизвести кадры');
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
    wait();v.muted=true;v.preload='auto';v.src='assets/'+dataset.file+'-'+width+'.mp4';v.load();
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
        if (got!==n && retries<4) {
          target=n;retries++;
          // If the decoder reuses the same stale image for two seeks
          // inside this frame, flush it with a nearby frame of this shot.
          // settle() then seeks back to the target without moving the UI.
          const nextCut=cuts.find(end=>end>n);
          const offset=retries>=3?(n+2<nextCut?2.5:-1.5):(retries===1?.72:.28);
          v.currentTime=(n+offset)/30;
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
  // A seek in the viewer may pause the film. Only a pause in the film itself
  // should move the viewer back to the film's time.
  const pausedByViewer=new WeakSet();
  function pauseFromViewer() {
    if(!film.paused){pausedByViewer.add(film);film.pause();}
  }
  function go(n,auto=false,loadFirst=false) {
    clearTimeout(checkTimer);retries=0;
    pauseFromViewer();halt();
    target=clamp(n);highlight(target);playing(auto);
    if(failed || !v.hasAttribute('src')) {
      if (target===0 && !auto && !failed && !loadFirst) {target=null;return;}
      openSource();
    } else {
      wait();seekTarget();
    }
  }
  function stop() { if(run) go(frame); }
  function toggle() {
    if(run) stop();
    else go(frame===dataset.count-1?0:frame,true);
  }
  v.addEventListener('loadedmetadata',seekTarget);
  v.addEventListener('seeked',settle);
  v.addEventListener('loadeddata',()=>{if(!v.seeking && target!==null) seekTarget();});
  v.addEventListener('ended',()=>{if(v.ended)go(dataset.count-1);});
  v.addEventListener('waiting',()=>{if(run)wait();});
  v.addEventListener('playing',clearWait);
  v.addEventListener('error',()=>{
    if (!v.hasAttribute('src') || !v.error) return;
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
  chapterBar.addEventListener('click',event=>{
    const b=event.target.closest('[data-start]');
    if(b)go(+b.dataset.start);
  });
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
    else if(e.key==='End')go(dataset.count-1);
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
  // Source starts in the 22 s master and in-points of the 15 s edit, at 30 fps.
  const fullStarts=[0,171,288,408,534], inPoints=[0,185,288,453,550];
  const tourCuts=tour.chapters.map(([start])=>start).concat(tour.count);
  const choices=[...document.querySelectorAll('[data-film]')];
  const started=new Set();
  function showFrame(n) {
    if (film===films[1]) {
      n=Math.min(n,659);
      const k=fullStarts.filter(x=>x<=n).length-1;
      const dest=tourCuts[k]+n-inPoints[k];
      heroFrame=Math.max(tourCuts[k], Math.min(tourCuts[k+1]-1,dest));
      // 210 pictures have no exact counterpart. Stay within the same shot.
      transfer.firstElementChild.textContent=(heroFrame===dest?'Разобрать кадр ':'Ближайший кадр ')+(heroFrame+1);
      transfer.title=heroFrame===dest?'Перейти к этому кадру короткой версии':'В короткой версии этого момента нет. Показать ближайший кадр того же плана';
    } else {
      heroFrame=clamp(n);
      transfer.firstElementChild.textContent='Разобрать кадр '+(heroFrame+1);
      transfer.title='Перейти к этому кадру в восьми режимах';
    }
  }
  function notifyClock(v) {
    if(v!==film || !started.has(v))return;
    showFrame(Math.max(0,Math.floor(v.currentTime*30+1e-5)));
  }
  function configureViewer(next) {
    if (next===dataset && cuts.length) return;
    halt();clearWait();clearTimeout(checkTimer);cancelAnimationFrame(seekRequest);
    seekRequest=0;target=null;retries=0;failed=false;readable=true;lastThumb=-1;
    if(v.hasAttribute('src')) {v.removeAttribute('src');v.load();}
    scene.classList.remove('ready');$('viewer-error').hidden=true;
    for(const ctx of canvases) ctx?.clearRect(0,0,240,135);
    dataset=next;frame=0;
    cuts=next.chapters.map(([start])=>start).concat(next.count);
    viewer.style.setProperty('--sheet-poster','url("assets/'+next.poster+'")');
    slider.max=num.max=next.count;num.value=1;
    num.setAttribute('aria-label','Номер кадра от 1 до '+next.count);
    $('frame-total').textContent='/ '+next.count;$('frame-hint').textContent=next.hint;
    chapterBar.style.gridTemplateColumns=next.chapters.map((c,i)=>(cuts[i+1]-c[0])+'fr').join(' ');
    chapters=next.chapters.map(([start,label,title])=>{
      const b=document.createElement('button');b.dataset.start=start;b.textContent=label;b.title=title;return b;
    });
    chapterBar.replaceChildren(...chapters);
    track.querySelectorAll('i').forEach(mark=>mark.remove());
    for(const start of cuts.slice(1,-1)){
      const mark=document.createElement('i');mark.style.left=start/(next.count-1)*100+'%';track.append(mark);
    }
    selectMode(mode);
  }
  function chooseFilm(index) {
    if(film!==films[index])film.pause();
    const choice=filmOptions[index];
    film=films[index];
    configureViewer(choice.dataset);
    films.forEach(v=>{v.hidden=v!==film;});
    choices.forEach((b,i)=>b.setAttribute('aria-pressed', String(i===index)));
    watch.querySelector('.watch-copy span').textContent=choice.duration+' · со звуком';
    watch.setAttribute('aria-label',choice.label+', '+choice.duration);
    watch.hidden=started.has(film);film.controls=watch.hidden;
    $('film-note').textContent=choice.note;
    $('film-error').hidden=!film.error;
    $('film-error').querySelector('a').href=film.src;
    if(watch.hidden)notifyClock(film);
    else {
      heroFrame=choice.coverFrame;
      transfer.firstElementChild.textContent='Разобрать кадр';
      transfer.title='Открыть кадр обложки в восьми режимах';
    }
  }
  choices.forEach((b,i)=>b.onclick=()=>{
    chooseFilm(i);
    history.replaceState(null,'',location.pathname+location.search+filmOptions[i].hash);
  });
  function fromHash(){
    const index=filmOptions.findIndex(choice=>choice.hash===location.hash);
    chooseFilm(index<0?0:index);
  }
  window.addEventListener('hashchange',fromHash);
  $('film-choice').hidden=false;
  fromHash();
  function inspectHero(loadFirst) {
    if(target===heroFrame || (!run && frame===heroFrame && scene.classList.contains('ready'))) return;
    go(heroFrame,false,loadFirst);
  }
  function revealFrame(e) {
    e.preventDefault();
    pauseFromViewer();
    notifyClock(film);
    if(e.currentTarget===transfer || started.has(film))inspectHero(true);
    panel.focus({preventScroll:true});
    panel.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  }
  transfer.onclick=revealFrame;
  document.querySelector('[data-jump]').onclick=revealFrame;
  function filmStarted(v) {
    if(v!==film){v.pause();return;}
    if(run){halt();target=frame;seekTarget();}
    started.add(v);watch.hidden=true;v.controls=true;notifyClock(v);
  }
  watch.onclick=()=>{
    const v=film;filmStarted(v);
    v.play().catch(err=>{if(v===film && err.name!=='AbortError')$('film-error').hidden=false;});
  };
  for (const v of films) {
    v.addEventListener('play',()=>filmStarted(v));
    v.addEventListener('error',()=>{if(v===film)$('film-error').hidden=false;});
    v.addEventListener('playing',()=>{if(v===film)$('film-error').hidden=true;});
    if(hasCallback){
      const heroTick=(_,meta)=>{
        if(v===film && started.has(v) && !v.seeking && !v.paused)showFrame(Math.round(meta.mediaTime*30));
        v.requestVideoFrameCallback(heroTick);
      };
      v.requestVideoFrameCallback(heroTick);
    }else v.addEventListener('timeupdate',()=>notifyClock(v));
    for(const evt of ['pause','seeked','ended'])v.addEventListener(evt,()=>{
      notifyClock(v);
      if(evt==='pause' && pausedByViewer.delete(v))return;
      if(v===film && v===films[2] && started.has(v) && v.paused && !v.seeking)inspectHero(false);
    });
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  highlight(frame);
})();
