(() => {
  const train = document.createElement('button');
  train.className = 'train';
  train.setAttribute('aria-label','Open the portfolio express menu');
  train.title = 'Portfolio Express · Tap to stop';
  train.innerHTML = `<svg viewBox="0 0 60 36" aria-hidden="true">
  <g fill="#21443e" stroke="#141d1b" stroke-width="1.3" stroke-linejoin="round">
  <path d="M5 25V6H24V25M2 6V3Q13 0 27 3V6Z"/>
  <rect x="23" y="12" width="28" height="13" rx="5"/>
  <path d="M38 12V8L35 3H47L44 8V12M28 12V8Q31 4 34 8V12"/>
  <path fill="#edb95d" d="M9 9H19V18H9ZM37 6H45V8H37ZM26 13H29V24H26ZM43 13H46V24H43Z"/>
  <path fill="#b64a30" d="M2 23H51L58 31H49L45 27H2Z"/>
  <circle fill="#fff1bb" cx="51" cy="17" r="3"/>
  <g fill="#202523" stroke="#e7bc78" stroke-width="2">
  <circle cx="14" cy="27" r="7"/><circle cx="32" cy="28" r="5"/><circle cx="43" cy="28" r="5"/>
  </g><path stroke="#efd8af" stroke-width="2" d="M14 27L32 28H43"/>
  </g></svg>`;
  const coach = document.createElement('span');
  coach.className='coach';
  coach.setAttribute('aria-hidden','true');
  const menu = document.createElement('aside');
  menu.className='ticket';
  menu.id='express';
  menu.hidden=true;
  menu.innerHTML = `<strong>Portfolio Express</strong><button aria-label="Close train menu">×</button>
    <nav aria-label="Train stops"><a href="/">Home</a><a href="/work.html">Work</a><a href="/#contact">Contact</a></nav>
    <button class="ride"></button>`;
  train.setAttribute('aria-controls',menu.id);
  train.setAttribute('aria-expanded','false');
  document.body.append(coach,train,menu);
  const ride = menu.querySelector('.ride');
  let moving = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  let trackLength, distance, last=0;
  function place() {
    train.style.offsetDistance=distance+'px';
    coach.style.offsetDistance=(distance-51+trackLength)%trackLength+'px';
  }
  function layout() {
    const w=document.documentElement.clientWidth-40,h=innerHeight-40-(document.getElementById("nl-badge-frame") ? 74 : 0);
    const r=Math.min(54,w/4,h/4);
    const path='path("M '+(20+r)+' '+(20+h)+' h '+(w-2*r)+' q '+r+' 0 '+r+' '+(-r)+' v '+(2*r-h)+' q 0 '+(-r)+' '+(-r)+' '+(-r)+' h '+(2*r-w)+' q '+(-r)+' 0 '+(-r)+' '+r+' v '+(h-2*r)+' q 0 '+r+' '+r+' '+r+' Z")';
    train.style.offsetPath=coach.style.offsetPath=path;
    const length=2*(w+h-4*r)+6.493*r;
    distance=trackLength ? distance*length/trackLength : w*.24;
    trackLength=length;
    place();
  }
  layout();
  addEventListener('resize',layout);
  addEventListener("load", layout);
  new MutationObserver(layout).observe(document.body, {childList:true});
  function toggle(open) {
    menu.hidden=!open;
    train.setAttribute('aria-expanded',String(open));
    ride.textContent=moving?'Park train':'Start train';
    if(open) menu.querySelector('a').focus({preventScroll:true});
    else train.focus({preventScroll:true});
  }
  train.onclick=()=>toggle(menu.hidden);
  menu.querySelector('button').onclick=()=>toggle(false);
  ride.onclick=()=>{moving=!moving;toggle(false);train.blur()};
  menu.querySelector('nav').onclick=()=>toggle(false);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden)toggle(false)});
  document.addEventListener('pointerdown',e=>{
    if(!menu.hidden&&!menu.contains(e.target)&&!train.contains(e.target))toggle(false);
  });
  function move(now) {
    if(moving && menu.hidden && !train.matches(':focus-visible') &&
       !(mouse.matches && train.matches(':hover')) && !document.querySelector('dialog[open]')){
      distance=(distance+Math.min(now-last,60)*.068)%trackLength;
      place();
    }
    last=now;
    requestAnimationFrame(move);
  }
  const mouse=matchMedia('(hover:hover)');
  requestAnimationFrame(move);
})();
