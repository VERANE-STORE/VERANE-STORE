// VÉRANE — Luxury Intro Experience
// Put this directly after <body>:
// <script src="intro.js"></script>

(function () {
  'use strict';

  var SETTINGS = {
    emblem: 'header-logo.png',
    oncePerVisit: true,
    totalDuration: 13700
  };

  var storageKey = 'veraneIntroSeen';

  try {
    if (SETTINGS.oncePerVisit && sessionStorage.getItem(storageKey)) return;
  } catch (error) {}

  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    try {
      sessionStorage.setItem(storageKey, '1');
    } catch (error) {}
    return;
  }

  var originalOverflow = document.documentElement.style.overflow;
  document.documentElement.style.overflow = 'hidden';

  function addFont() {
    var font = document.createElement('link');
    font.rel = 'stylesheet';
    font.href =
      'https://fonts.googleapis.com/css2?family=Bodoni+Moda:opsz,wght@6..96,400;6..96,500;6..96,600&family=Manrope:wght@400;500;600&display=swap';
    document.head.appendChild(font);
  }

  function addStyles() {
    var style = document.createElement('style');

    style.textContent = `
      #verane-intro,
      #verane-intro * {
        box-sizing: border-box;
      }

      #verane-intro {
        position: fixed;
        inset: 0;
        z-index: 2147483647;
        display: grid;
        place-items: center;
        overflow: hidden;
        isolation: isolate;
        color: #f4f1eb;
        background:
          radial-gradient(circle at 50% 38%, rgba(125, 125, 137, 0.24), transparent 34%),
          radial-gradient(circle at 50% 115%, rgba(157, 157, 168, 0.10), transparent 45%),
          #050506;
        font-family: "Bodoni Moda", Didot, "Times New Roman", serif;
        opacity: 1;
        transition: opacity 1.25s cubic-bezier(.4, 0, .2, 1);
      }

      #verane-intro::before {
        content: "";
        position: absolute;
        inset: -40%;
        z-index: -2;
        background:
          radial-gradient(ellipse at center, rgba(255, 255, 255, 0.10), transparent 42%);
        animation: veraneGlow 7s ease-in-out infinite alternate;
      }

      #verane-intro::after {
        content: "";
        position: absolute;
        inset: 0;
        z-index: -1;
        pointer-events: none;
        opacity: 0.12;
        background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.8'/%3E%3C/svg%3E");
        mix-blend-mode: soft-light;
      }

      #verane-intro .vi-vignette {
        position: absolute;
        inset: 0;
        pointer-events: none;
        background: radial-gradient(circle, transparent 20%, rgba(0, 0, 0, 0.28) 70%, rgba(0, 0, 0, 0.9) 100%);
      }

      #verane-intro .vi-content {
        width: min(970px, 100%);
        min-height: 250px;
        display: grid;
        place-items: center;
        padding: 30px 26px;
        text-align: center;
      }

      #verane-intro .vi-line {
        grid-area: 1 / 1;
        margin: 0;
        max-width: 900px;
        font-size: clamp(1.9rem, 4.8vw, 4.15rem);
        font-weight: 400;
        line-height: 1.22;
        letter-spacing: -0.045em;
        text-wrap: balance;
      }

      #verane-intro .vi-line span {
        display: inline-block;
        opacity: 0;
        will-change: opacity, transform, filter;
      }

      #verane-intro .vi-line .vi-space {
        width: 0.28em;
      }

      #verane-intro .vi-rule {
        position: absolute;
        top: calc(50% + 118px);
        left: 50%;
        width: 0;
        height: 1px;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.7), transparent);
        transform: translateX(-50%);
        opacity: 0;
      }

      #verane-intro .vi-ending {
        grid-area: 1 / 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 20px;
        opacity: 0;
        transform: translateY(12px) scale(0.97);
      }

      #verane-intro .vi-emblem-wrap {
        display: grid;
        place-items: center;
        width: 84px;
        height: 84px;
        border: 1px solid rgba(255, 255, 255, 0.22);
        border-radius: 50%;
        box-shadow:
          0 0 0 9px rgba(255, 255, 255, 0.025),
          0 0 44px rgba(255, 255, 255, 0.13);
      }

      #verane-intro .vi-emblem {
        width: 48px;
        height: 48px;
        object-fit: contain;
        filter: grayscale(1) brightness(1.8) contrast(0.82);
      }

      #verane-intro .vi-monogram {
        font-size: 2rem;
        letter-spacing: -0.17em;
        transform: translateX(-0.07em);
        background: linear-gradient(135deg, #777, #fff 50%, #8e8e8e);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
      }

      #verane-intro .vi-brand {
        margin: 0;
        font-size: clamp(2rem, 4vw, 3.5rem);
        font-weight: 400;
        letter-spacing: 0.18em;
        text-indent: 0.18em;
        line-height: 1;
      }

      #verane-intro .vi-welcome {
        margin: -7px 0 0;
        color: rgba(244, 241, 235, 0.7);
        font-family: "Manrope", Arial, sans-serif;
        font-size: 0.67rem;
        font-weight: 500;
        letter-spacing: 0.30em;
        text-indent: 0.30em;
        text-transform: uppercase;
      }

      #verane-intro .vi-skip {
        position: absolute;
        right: 22px;
        bottom: calc(22px + env(safe-area-inset-bottom, 0px));
        z-index: 2;
        appearance: none;
        border: 1px solid rgba(255, 255, 255, 0.25);
        border-radius: 100px;
        padding: 10px 16px;
        color: rgba(255, 255, 255, 0.76);
        background: rgba(0, 0, 0, 0.12);
        font-family: "Manrope", Arial, sans-serif;
        font-size: 0.65rem;
        font-weight: 500;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        cursor: pointer;
        opacity: 0;
        transition:
          color 0.25s ease,
          border-color 0.25s ease,
          background 0.25s ease;
        animation: veraneSkipAppear 0.7s ease forwards 1.1s;
      }

      #verane-intro .vi-skip:hover,
      #verane-intro .vi-skip:focus-visible {
        outline: none;
        color: #fff;
        border-color: rgba(255, 255, 255, 0.65);
        background: rgba(255, 255, 255, 0.08);
      }

      @keyframes veraneGlow {
        from {
          transform: scale(0.92) translateY(-2%);
          opacity: 0.4;
        }
        to {
          transform: scale(1.15) translateY(5%);
          opacity: 1;
        }
      }

      @keyframes veraneSkipAppear {
        to {
          opacity: 1;
        }
      }

      @media (max-width: 600px) {
        #verane-intro .vi-content {
          min-height: 210px;
          padding: 24px 21px;
        }

        #verane-intro .vi-rule {
          top: calc(50% + 92px);
        }

        #verane-intro .vi-skip {
          right: 15px;
          bottom: calc(16px + env(safe-area-inset-bottom, 0px));
          padding: 9px 13px;
        }

        #verane-intro .vi-brand {
          font-size: 1.9rem;
        }
      }
    `;

    document.head.appendChild(style);
  }

  function createIntro() {
    var overlay = document.createElement('section');
    overlay.id = 'verane-intro';
    overlay.setAttribute('aria-label', 'VÉRANE introduction');

    overlay.innerHTML = `
      <div class="vi-vignette"></div>
      <main class="vi-content" aria-live="polite"></main>
      <button class="vi-skip" type="button" aria-label="Skip VÉRANE introduction">Skip intro</button>
    `;

    document.body.appendChild(overlay);
    return overlay;
  }

  function wait(milliseconds) {
    return new Promise(function (resolve) {
      window.setTimeout(resolve, milliseconds);
    });
  }

  function animate(element, keyframes, options) {
    return element.animate(keyframes, options).finished.catch(function () {});
  }

  addFont();
  addStyles();

  var overlay = createIntro();
  var content = overlay.querySelector('.vi-content');
  var skipButton = overlay.querySelector('.vi-skip');
  var ended = false;
  var timers = [];

  function later(callback, delay) {
    var id = window.setTimeout(callback, delay);
    timers.push(id);
    return id;
  }

  function markSeen() {
    try {
      sessionStorage.setItem(storageKey, '1');
    } catch (error) {}
  }

  function finish() {
    if (ended) return;
    ended = true;

    timers.forEach(window.clearTimeout);
    markSeen();

    overlay.setAttribute('aria-hidden', 'true');
    overlay.style.pointerEvents = 'none';
    overlay.style.opacity = '0';

    window.setTimeout(function () {
      overlay.remove();
      document.documentElement.style.overflow = originalOverflow;
    }, 1300);
  }

  skipButton.addEventListener('click', finish);

  document.addEventListener(
    'keydown',
    function (event) {
      if (event.key === 'Escape') finish();
    },
    { once: true }
  );

  function splitWords(element, text) {
    var words = text.split(' ');

    words.forEach(function (word, index) {
      var span = document.createElement('span');
      span.textContent = word;
      element.appendChild(span);

      if (index < words.length - 1) {
        var space = document.createElement('span');
        space.className = 'vi-space';
        space.setAttribute('aria-hidden', 'true');
        element.appendChild(space);
      }
    });

    return Array.from(element.querySelectorAll('span:not(.vi-space)'));
  }

  async function showLine(text, entrance, visibleFor) {
    if (ended) return;

    var line = document.createElement('p');
    line.className = 'vi-line';
    line.setAttribute('aria-label', text);

    var words = splitWords(line, text);
    content.appendChild(line);

    words.forEach(function (word, index) {
      animate(
        word,
        [
          {
            opacity: 0,
            transform: entrance,
            filter: 'blur(13px)'
          },
          {
            opacity: 1,
            transform: 'translate3d(0, 0, 0) scale(1)',
            filter: 'blur(0)'
          }
        ],
        {
          duration: 1100,
          delay: index * 105,
          easing: 'cubic-bezier(.16, 1, .3, 1)',
          fill: 'forwards'
        }
      );
    });

    await wait(visibleFor);

    if (ended) return;

    await animate(
      line,
      [
        { opacity: 1, transform: 'scale(1)', filter: 'blur(0)' },
        { opacity: 0, transform: 'scale(1.025)', filter: 'blur(10px)' }
      ],
      {
        duration: 780,
        easing: 'cubic-bezier(.4, 0, 1, 1)',
        fill: 'forwards'
      }
    );

    line.remove();
  }

  async function showEnding() {
    if (ended) return;

    var ending = document.createElement('div');
    ending.className = 'vi-ending';

    var emblemWrap = document.createElement('div');
    emblemWrap.className = 'vi-emblem-wrap';

    var emblem = new Image();
    emblem.className = 'vi-emblem';
    emblem.src = SETTINGS.emblem;
    emblem.alt = 'VÉRANE emblem';

    emblem.onerror = function () {
      var fallback = document.createElement('span');
      fallback.className = 'vi-monogram';
      fallback.textContent = 'VR';
      emblemWrap.replaceChildren(fallback);
    };

    emblemWrap.appendChild(emblem);

    var brand = document.createElement('p');
    brand.className = 'vi-brand';
    brand.textContent = 'VÉRANE';

    var welcome = document.createElement('p');
    welcome.className = 'vi-welcome';
    welcome.textContent = 'Enter your distinction';

    ending.append(emblemWrap, brand, welcome);
    content.appendChild(ending);

    await animate(
      ending,
      [
        { opacity: 0, transform: 'translateY(18px) scale(.94)', filter: 'blur(8px)' },
        { opacity: 1, transform: 'translateY(0) scale(1)', filter: 'blur(0)' }
      ],
      {
        duration: 1500,
        easing: 'cubic-bezier(.16, 1, .3, 1)',
        fill: 'forwards'
      }
    );

    animate(
      emblemWrap,
      [
        { boxShadow: '0 0 0 9px rgba(255,255,255,.025), 0 0 20px rgba(255,255,255,.08)' },
        { boxShadow: '0 0 0 13px rgba(255,255,255,.015), 0 0 55px rgba(255,255,255,.19)' }
      ],
      {
        duration: 2200,
        direction: 'alternate',
        iterations: Infinity,
        easing: 'ease-in-out'
      }
    );

    await wait(2700);
    finish();
  }

  async function play() {
    await wait(450);

    await showLine(
      'Beyond ordinary European fashion.',
      'translate3d(0, 52px, 0)',
      2850
    );

    await wait(350);

    await showLine(
      'A world shaped by your perfect taste.',
      'translate3d(-64px, 0, 0)',
      2850
    );

    await wait(350);

    await showLine(
      'A style no other brand can possess.',
      'scale(1.35)',
      2950
    );

    await wait(450);
    await showEnding();
  }

  play();
})();