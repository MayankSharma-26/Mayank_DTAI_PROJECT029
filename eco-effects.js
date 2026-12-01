// Embed the shared symbols so fragment links also work on file URLs.
document.body.insertAdjacentHTML("afterbegin", `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" width="0" height="0" style="position:absolute;pointer-events:none"><defs><symbol id="logo" viewBox="0 0 44 44"><g stroke="#302a40" stroke-width="2" stroke-linejoin="round"><path fill="#c5a9f5" d="M22 2c4 0 5 6 8 7s8-1 10 3-3 7-3 10 5 6 3 10-7 2-10 4-4 7-8 7-5-6-8-7-8 0-10-4 3-7 3-10-5-6-3-10 7-2 10-3 4-7 8-7z"/><path fill="none" d="M15 24q7 9 15-1"/><path d="m17 16 0 4m9-5 0 4" stroke-linecap="round"/></g></symbol><symbol id="art-home" viewBox="0 0 96 96"><g stroke="#302d3e" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"><path fill="#ecc17a" d="m12 45 35-28 36 25v40H14z"/><path fill="#ef8966" d="M5 44 46 10l44 30-6 9-37-26-35 29z"/><path fill="#b2d7e1" d="M22 52h17v18H22z"/><path d="M30 53v17m-8-9h17"/><path fill="#9772ad" d="M54 82V52h16v30"/><path d="M9 84h78"/></g></symbol>
<symbol id="art-car" viewBox="0 0 96 96"><g stroke="#302d3e" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"><path fill="#d3bbef" d="m5 51 16-5 13-22 29-1 17 22q11 2 11 11v13H5z"/><path fill="#c7e7ee" d="m29 44 10-14h10v14zm26 0V30h7l11 14z"/><path d="M7 61h80m-34-9h6"/><g fill="#302d3e"><circle cx="24" cy="68" r="10"/><circle cx="71" cy="68" r="10"/></g><g fill="#fff5d7"><circle cx="24" cy="68" r="4"/><circle cx="71" cy="68" r="4"/></g><path d="M1 77h87"/></g></symbol>
<symbol id="art-plane" viewBox="0 0 96 96"><g stroke="#302d3e" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"><path fill="#f9f0d8" d="m5 58 33-12-4-30 7-3 15 26 26-10q11-3 11 3 0 5-9 10L60 54 49 82l-8 2 4-24-23 8-15-5z"/><path fill="#fa966c" d="m5 58 18-7 10 11-11 6-15-5z"/><path d="m65 39 3-1m5-2 3-1"/></g></symbol>
<symbol id="art-food" viewBox="0 0 96 96"><g stroke="#302d3e" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"><g fill="#79a980"><path d="M22 55Q0 19 22 25q7-24 18-2 16-17 18 7 23-9 15 15z"/><path d="m25 28 16 22m13-22-7 21"/></g><circle cx="67" cy="42" r="12" fill="#fa8f78"/><path d="m63 36 4-4 5 3"/><path fill="#f7c468" d="M7 48h80Q82 79 48 82 15 79 7 48z"/><path fill="#fbd9a8" d="M5 47h85v7H5z"/><path d="M19 62q7 9 15 10"/></g></symbol>
<symbol id="art-energy" viewBox="0 0 96 96"><g stroke="#302d3e" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"><path fill="#fbd570" d="M35 66c-1-16-18-20-16-39C21 0 65-1 72 23c7 22-15 29-16 43z"/><path fill="#b39ed9" d="m34 65 24 1-3 13-18-1z"/><path d="m39 80 11 3m-9-17-5-27 8 7 9-7-5 27M3 33l7 1m66-22 7-5m-6 27 9 1M14 11l6 6"/></g></symbol>
<symbol id="art-waste" viewBox="0 0 96 96"><g stroke="#302d3e" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"><path fill="#80b99a" d="m23 28 54 2-7 55H30z"/><path fill="#ace2bf" d="m18 24 61 2-1 8-61-2z"/><path d="m39 23 2-8 19 1 1 8m-22 20 13-6 7 8m-1 7-5 11-11-1m-3-4-2-11 5-4"/></g></symbol>
<symbol id="art-cup" viewBox="0 0 96 96"><g stroke="#302d3e" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"><path fill="#fff2c6" d="M64 32q27-4 22 13-4 12-24 10l2-7q13 1 15-6 1-6-15-4z"/><path fill="#b59bd2" d="M14 28h53l-5 30q-6 15-22 14-19 0-23-16z"/><ellipse cx="40" cy="28" rx="26" ry="6" fill="#7c5844"/><path d="M9 76q34 8 66-2M27 17q-5-5 0-10m18 9q6-5 2-10"/></g></symbol>
<symbol id="art-trees" viewBox="0 0 96 96"><g stroke="#302d3e" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"><path fill="#88bc81" d="M21 60Q3 60 10 45q-5-12 7-15-1-15 11-15 11 0 13 15 13 6 8 16 7 16-15 16z"/><path d="M29 38v43m0-24-8-8m8 1 7-9"/><path fill="#659c7d" d="m61 10-18 35h9L39 65h47L72 44h8z"/><path d="M63 51v33M6 85h82"/></g></symbol>
<symbol id="art-sun" viewBox="0 0 96 96"><g stroke="#302d3e" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"><circle cx="46" cy="45" r="21" fill="#ffd269"/><path d="M46 8v10m0 54v9M8 45h10m56 0h10M18 18l8 8m41 40 8 8m-1-56-8 8M25 66l-8 8"/></g></symbol>
<symbol id="art-shop" viewBox="0 0 96 96"><g stroke="#302d3e" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"><path fill="#f6bc75" d="m19 33 58 1 7 49-69-1z"/><path d="M32 36V25c0-23 32-19 31 1v10"/><path fill="#79a985" d="M36 61q1-16 24-17-1 21-24 19z"/><path d="m31 70 20-18"/></g></symbol><symbol id="art-steak" viewBox="0 0 96 96"><g stroke="#302d3e" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path fill="#df8c7b" d="M12 65C2 42 31 38 39 23s37-11 42 7-1 43-27 49-38-4-42-14z"/><path stroke="#fff0d4" stroke-width="5" fill="none" d="M22 59q20 5 24-16t24-8"/><circle cx="62" cy="55" r="8" fill="#f9e3b2"/></g></symbol><symbol id="art-veg" viewBox="0 0 96 96"><g stroke="#302d3e" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path fill="#faa066" d="m19 79 21-44c10-16 28-8 25 7-2 12-29 32-46 37z"/><path fill="#84b68c" d="M53 32q-6-24 1-23 9 1 8 17 11-25 17-19 5 5-9 24 18-10 19-3 1 9-25 14z"/><path d="m34 47 7 4m7-13 7 4M29 60l6 3"/></g></symbol><symbol id="art-winter" viewBox="0 0 96 96"><g stroke="#302d3e" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M47 9v75M15 28l64 37M15 67l66-39M37 16l10 10 10-10M37 76l10-10 10 10M19 39l13-1-2-13m46 28-14 1 2 14M20 55l13 1-3 13m45-29-12-2 2-13" fill="none" stroke="#4d829f" stroke-width="4"/></g></symbol><symbol id="art-monsoon" viewBox="0 0 96 96"><g stroke="#302d3e" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path fill="#a7cadc" d="M17 54C1 53 3 33 18 31c2-22 33-24 39-4 19-7 34 11 24 23-4 6-13 6-21 6z"/><path d="m27 65-6 11m25-10-6 11m25-11-6 11" stroke="#6684a3" stroke-width="4"/></g></symbol><symbol id="world" viewBox="0 0 560 420">
<defs><clipPath id="ocean"><circle cx="287" cy="194" r="119"/></clipPath><pattern id="dots" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".95" fill="#293747" opacity=".45"/></pattern></defs>
<g fill="none" stroke="#393344" stroke-linecap="round" stroke-linejoin="round">
<ellipse cx="294" cy="358" rx="126" ry="9" fill="#c7bfd2" stroke="none" opacity=".52"/>
<ellipse cx="286" cy="213" rx="222" ry="87" transform="rotate(-17 286 213)" stroke-dasharray="5 7" stroke-width="1.3" opacity=".6"/>
<g fill="#fcf9ee" stroke-width="2"><path d="M60 123c-12-1-13-17-1-19 0-17 24-20 30-6 9-5 20 0 20 9 20-1 20 16 8 16z"/><path d="M403 85c-10 0-12-13-2-16 0-13 16-18 23-7 8-5 18 0 18 8 17 0 19 15 7 15z"/></g>
<g stroke-width="3.3"><path fill="#b0d9e8" d="M248 295q-7 25-29 35l9 9q35-12 40-40z"/><path fill="#b0d9e8" d="M311 300q-1 25 24 41l8-8q-15-17-10-39z"/>
<g fill="#f39971"><path d="m227 325 10 10q-3 13-11 17-8 5-32 4-19 0-20-8-1-10 16-13l19-12q8 10 18 2z"/><path d="m333 328 13-4q8 12 21 13 19 1 23 11 2 7-12 9l-38-2q-12-1-14-10z"/></g>
<g fill="#f9f5da"><path d="M175 346q13 9 57-4l-3 8q-19 12-48 8-10-3-6-12z"/><path d="M327 345q36 12 62 3 6 8-6 11-26 4-53-5z"/></g><path d="m201 329 9 5m-17 0 9 5m150-7-7 5m16-2-7 6"/>
<path fill="#b2d7e6" d="M180 199q-28 23-38 13l-9-11-6 7q13 37 59 10z"/><path fill="#faf3dd" d="M143 211q-8-3-9-13-3-15-9-11-4 3 0 13-15-14-20-8-2 4 9 12-12-6-15-1-1 7 13 11-9-1-9 4 1 7 22 7 13 0 18-14z"/>
<path fill="#b2d7e6" d="M390 194q22 18 39 0l8 6q-20 35-53 12z"/><path fill="#faf3dd" d="M426 198q4-9 0-17-4-7 1-10 6-3 11 11 6-25 12-22 5 3-2 20 11-14 16-11 3 4-9 17 12-8 15-3 1 5-12 14-18 19-32 1z"/>
<circle cx="287" cy="194" r="119" fill="#9ccfe2"/><g clip-path="url(#ocean)" fill="#83b98b" stroke-width="2.1"><path d="M168 158q11-54 61-70l23 10-8 18-23 6-6 18-16 4 8 15-1 14 16 9 10-3 18 18-5 15-17 6-12-8-9-16-23-7-16-12z"/><path d="m210 210 23 1 18 17 14 3-2 17-16 12-3 22-11 13-10-5-3-24-10-20-10-13z"/><path d="M299 77q27-10 67 20l11 23-10 8-16-9-7 13-15-1-12 11-18-4-18 2-6-7 14-11-7-8 19-10z"/><path d="m302 145 23-2 15 10 16 7-4 16-16 10-6 20-15 3-10-12-2-20-16-9 4-15z"/><path d="m373 231 20-10 16 8-2 25-22 9-13-7-11 1z"/><path d="m262 79 13 5-7 15-15-4z"/><path fill="url(#dots)" stroke="none" d="M169 190q10 87 99 103 69 9 122-46-25 84-124 67-104-20-97-124z"/></g>
<g fill="#302d3e"><ellipse cx="259" cy="187" rx="5.8" ry="11" transform="rotate(8 259 187)"/><ellipse cx="292" cy="183" rx="5.8" ry="11" transform="rotate(8 292 183)"/></g><path d="M258 208q17 19 37-6" stroke-width="4"/><path d="m244 204 4-4m-1 8 5-5m51-5 5-4m-2 7 5-4" stroke="#ba797a" stroke-width="2"/>
</g><g fill="#f3c65b" stroke-width="1.8"><path d="m139 83 4-12 4 12 12 4-12 4-4 12-4-12-12-4z"/><path d="m440 276 4-9 3 9 9 3-9 3-3 9-4-9-8-3z"/></g>
<g stroke-width="1.6"><path d="m77 273 6 4m-5 8 7-4m299-198 6-7m8 9 6-3"/><path d="M95 157q29-32 38-19t-21 9q-16-8-8-17" stroke-dasharray="3 4"/></g>
</g><use href="#art-plane" x="112" y="99" width="62" height="62" transform="rotate(-8 143 130)"/><use href="#art-home" x="303" y="39" width="64" height="64" transform="rotate(17 335 90)"/><use href="#art-trees" x="239" y="36" width="59" height="54"/><use href="#art-food" x="409" y="222" width="68" height="68" transform="rotate(10 443 256)"/><use href="#art-shop" x="104" y="263" width="56" height="56" transform="rotate(-13 135 290)"/></symbol></defs></svg>`);
(() => {
  const byId = id => document.getElementById(id);
  const menu = byId('navMenu');
  const menuButton = byId('mobileToggle');
  function setMenu(open) {
    menu.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', open);
  }
  menuButton.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); menuButton.focus(); }
  });
  const themeButton = byId('modeToggle');
  function applyTheme(dark) {
    document.documentElement.classList.toggle('dark', dark);
    byId('modeDot').textContent = dark ? '☀' : '☾';
    themeButton.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  }
  const saved = localStorage.getItem('cf-dark');
  applyTheme(saved === null ? matchMedia('(prefers-color-scheme: dark)').matches : saved === '1');
  themeButton.onclick = () => {
    const dark = !document.documentElement.classList.contains('dark');
    localStorage.setItem('cf-dark', dark ? '1' : '0');
    applyTheme(dark);
  };
  if (localStorage.getItem('cf-session')) {
    const account = byId('accountLink');
    account.textContent = 'Sign out';
    account.href = 'index.html';
    account.onclick = () => localStorage.removeItem('cf-session');
  }
  const observer = new IntersectionObserver(entries => {
    entries.filter(entry => entry.isIntersecting).forEach(({target}) => {
      target.classList.add('visible');
      observer.unobserve(target);
    });
  });
  document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
})();
(() => {
  const topics = {
    home: ['The energy you share','TRACE divides your monthly energy bill across your household and applies the seasonal adjustment you choose.'],
    car: ['The kilometres add up','An extra 10 km of driving each week adds about 99 kg CO₂e over a year using the model’s unadjusted car factor.'],
    food: ['A year at your table','TRACE assigns an annual value to each dietary pattern. Moving from the mixed pattern to vegetarian changes the model estimate by 0.6 tonnes CO₂e.'],
    plane: ['A flight in perspective','One additional flight adds 0.9 tonnes CO₂e in this simplified model. An actual flight depends on distance and cabin class.'],
    waste: ['Give things another use','Repair, reuse, and recycling can help reduce waste. TRACE currently estimates four categories and leaves waste outside your annual total.']
  };
  function showTopic(key) {
    document.getElementById('topicArt').querySelector('use').setAttribute('href','#art-'+key);
    document.getElementById('topicTitle').textContent=topics[key][0];
    document.getElementById('topicText').textContent=topics[key][1];
    document.querySelectorAll('.topic-tabs button').forEach(button=>button.setAttribute('aria-pressed',button.dataset.topic===key));
  }
  if (!document.getElementById('worldButton')) return;
  document.querySelectorAll('[data-topic]').forEach(control=>control.onclick=()=>showTopic(control.dataset.topic));
  const poster=document.querySelector('.planet-poster');
  if(matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches){
    poster.onpointermove=event=>{
      const bounds=poster.getBoundingClientRect();
      poster.style.setProperty('--lean',((event.clientX-bounds.left)/bounds.width-.5)*5+'deg');
    };
    poster.onpointerleave=()=>poster.style.setProperty('--lean','0deg');
  }
  document.getElementById('drink').onchange=event=>document.getElementById('drinkValue').textContent='~'+event.target.value+' g CO₂';
})();