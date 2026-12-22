// VÉRANE intro. Put <script src="intro.js"></script> right after <body>.
(function () {
  var EMBLEM = 'header-logo.png';   // your silver emblem file
  var ONCE_PER_VISIT = true;   // false = play on every load
  try { if (ONCE_PER_VISIT && sessionStorage.getItem('veraneIntro')) return; } catch (e) {}

  var font = document.createElement('link');
  font.rel = 'stylesheet';
  font.href = 'https://fonts.googleapis.com/css2?family=Bodoni+Moda:opsz,wght@6..96,400&display=swap';
  document.head.appendChild(font);

  var css = document.createElement('style');
  css.textContent =
    '#vi{position:fixed;inset:0;z-index:99999;display:grid;place-items:center;background:radial-gradient(circle at 50% 45%,#24242a,#000 70%);color:#eee;font-family:"Bodoni Moda",Didot,Georgia,serif;text-align:center;transition:opacity 1.4s}' +
    '#vi>div{grid-area:1/1;padding:0 24px;font-size:clamp(26px,5vw,52px);line-height:1.3;max-width:900px}' +
    '#vi span{display:inline-block;white-space:pre;opacity:0}' +
    '#vi .end{display:flex;flex-wrap:wrap;gap:20px;align-items:center;justify-content:center;opacity:0}' +
    '#vi .end img{height:1.8em}' +
    '#vi .mono{font-size:1.5em;letter-spacing:-.15em;background:linear-gradient(135deg,#777,#fff,#888);-webkit-background-clip:text;background-clip:text;color:transparent;padding-right:.15em}' +
    '#vi button{position:absolute;right:20px;bottom:calc(20px + env(safe-area-inset-bottom,0px));background:none;border:1px solid #666;color:#ccc;padding:8px 18px;font:inherit;font-size:14px;cursor:pointer}';
  document.head.appendChild(css);

  var box = document.createElement('div');
  box.id = 'vi';
  box.innerHTML = '<button type="button">Skip</button>';
  document.body.appendChild(box);

  var done = false;
  function finish() {
    if (done) return;
    done = true;
    try { sessionStorage.setItem('veraneIntro', '1'); } catch (e) {}
    box.style.opacity = 0;
    box.style.pointerEvents = 'none';
    setTimeout(function () { box.remove(); }, 1500);
  }
  box.querySelector('button').onclick = finish;

  function line(text, from, delay) {
    setTimeout(function () {
      if (done) return;
      var el = document.createElement('div');
      el.setAttribute('aria-label', text);
      text.split(' ').forEach(function (word, i) {
        var s = document.createElement('span');
        s.textContent = word;
        el.appendChild(s);
        el.appendChild(document.createTextNode(' '));
        s.animate([{opacity: 0, transform: from, filter: 'blur(10px)'}, {opacity: 1, transform: 'none', filter: 'blur(0)'}],
          {duration: 1000, delay: i * 120, fill: 'forwards', easing: 'cubic-bezier(.2,.8,.2,1)'});
      });
      box.appendChild(el);
      el.animate([{opacity: 1}, {opacity: 0, filter: 'blur(8px)'}], {duration: 700, delay: 2700, fill: 'forwards'});
      setTimeout(function () { el.remove(); }, 3450);
    }, delay);
  }

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { finish(); return; }
  line('The best beyond ordinary European fashion.', 'translateY(60px)', 300);
  line('Where you will meet your perfect taste.', 'translateX(-60px)', 3800);
  line('And the style no other brand has.', 'scale(1.6)', 7300);

  setTimeout(function () {
    if (done) return;
    var end = document.createElement('div');
    end.className = 'end';
    var img = new Image();
    img.alt = 'VÉRANE emblem';
    img.onerror = function () {
      var m = document.createElement('b');
      m.className = 'mono';
      m.textContent = 'VR';
      img.replaceWith(m);
    };
    img.src = EMBLEM;
    var t = document.createElement('p');
    t.textContent = 'Welcome to VÉRANE.';
    end.append(img, t);
    box.appendChild(end);
    end.animate([{opacity: 0, transform: 'scale(.92)'}, {opacity: 1, transform: 'none'}], {duration: 1400, fill: 'forwards'});
    setTimeout(finish, 3200);
  }, 10800);
})();
