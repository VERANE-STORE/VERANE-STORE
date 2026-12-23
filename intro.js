// VÉRANE — Cinematic Luxury Intro
// Put <script src="intro.js"></script> directly after <body>.

(function () {
  'use strict';

  var SETTINGS = {
    emblem: 'header-logo.png',
    oncePerVisit: true
  };

  var storageKey = 'veraneIntroSeen';

  try {
    if (SETTINGS.oncePerVisit && sessionStorage.getItem(storageKey)) return;
  } catch (error) {}

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var previousOverflow = document.documentElement.style.overflow;
  document.documentElement.style.overflow = 'hidden';

  var font = document.createElement('link');
  font.rel = 'stylesheet';
  font.href =
    'https://fonts.googleapis.com/css2?family=Bodoni+Moda:opsz,wght@6..96,400;6..96,500&family=Manrope:wght@400;500;600&display=swap';
  document.head.appendChild(font);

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
      background: #0a0a0d;
      color: #f7f2e8;
      font-family: "Bodoni Moda", Didot, Georgia, serif;
      opacity: 1;
      transition: opacity 1.2s cubic-bezier(.4, 0, .2, 1);
    }

    /* Slowly moving midnight, espresso and champagne background */
    #verane-intro::before {
      content: "";
      position: absolute;
      inset: -25%;
      z-index: -5;
      background:
        radial-gradient(circle at 18% 25%, rgba(130, 95, 58, 0.34), transparent 24%),
        radial-gradient(circle at 82% 24%, rgba(200, 168, 112, 0.19), transparent 22%),
        radial-gradient(circle at 52% 83%, rgba(73, 75, 100, 0.30), transparent 30%),
        radial-gradient(circle at 28% 78%, rgba(125, 81, 103, 0.17), transparent 23%),
        linear-gradient(125deg, #070709 0%, #161115 45%, #0a1018 100%);
      animation: veraneBackground 16s ease-in-out infinite alternate;
      transform: scale(1.05);
    }

    /* Fine fashion-house grid */
    #verane-intro::after {
      content: "";
      position: absolute;
      inset: 0;
      z-index: -3;
      pointer-events: none;
      opacity: 0.16;
      background-image:
        linear-gradient(rgba(238, 219, 183, 0.11) 1px, transparent 1px),
        linear-gradient(90deg, rgba(238, 219, 183, 0.11) 1px, transparent 1px);
      background-size: 72px 72px;
      mask-image: radial-gradient(circle at center, black 5%, transparent 74%);
      animation: veraneGrid 18s linear infinite;
    }

    #verane-intro .vi-grain {
      position: absolute;
      inset: -30%;
      z-index: -2;
      pointer-events: none;
      opacity: 0.1;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.82' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='.85'/%3E%3C/svg%3E");
      mix-blend-mode: soft-light;
      animation: veraneGrain 0.22s steps(2) infinite;
    }

    #verane-intro .vi-vignette {
      position: absolute;
      inset: 0;
      z-index: -1;
      pointer-events: none;
      background:
        radial-gradient(circle at center, transparent 18%, rgba(0, 0, 0, 0.14) 54%, rgba(0, 0, 0, 0.86) 100%);
    }

    /* Out-of-focus moving light */
    #verane-intro .vi-orb {
      position: absolute;
      z-index: -4;
      width: 40vw;
      aspect-ratio: 1;
      border-radius: 50%;
      pointer-events: none;
      filter: blur(55px);
      opacity: 0.42;
      mix-blend-mode: screen;
    }

    #verane-intro .vi-orb-one {
      top: -18vw;
      left: -12vw;
      background: #b9804f;
      animation: veraneOrbOne 14s ease-in-out infinite alternate;
    }

    #verane-intro .vi-orb-two {
      right: -17vw;
      bottom: -20vw;
      background: #53688a;
      animation: veraneOrbTwo 17s ease-in-out infinite alternate;
    }

    #verane-intro .vi-orb-three {
      top: 42%;
      left: 43%;
      width: 23vw;
      background: #d4b16d;
      opacity: 0.18;
      animation: veraneOrbThree 10s ease-in-out infinite alternate;
    }

    /* Thin reflections that travel across the screen */
    #verane-intro .vi-streak {
      position: absolute;
      z-index: -2;
      width: 120vw;
      height: 1px;
      left: -10vw;
      pointer-events: none;
      opacity: 0;
      background: linear-gradient(
        90deg,
        transparent,
        rgba(255, 234, 195, 0.02),
        rgba(255, 234, 195, 0.65),
        rgba(255, 234, 195, 0.02),
        transparent
      );
      transform: rotate(-22deg);
      filter: blur(0.3px);
    }

    #verane-intro .vi-streak-one {
      top: 25%;
      animation: veraneStreak 8s ease-in-out infinite 1s;
    }

    #verane-intro .vi-streak-two {
      top: 74%;
      animation: veraneStreak 10s ease-in-out infinite 4s;
    }

    #verane-intro .vi-content {
      width: min(1000px, 100%);
      min-height: 270px;
      display: grid;
      place-items: center;
      padding: 32px 28px;
      text-align: center;
    }

    #verane-intro .vi-line {
      grid-area: 1 / 1;
      max-width: 930px;
      margin: 0;
      color: #f7f2e8;
      font-size: clamp(2rem, 5.1vw, 4.5rem);
      font-weight: 400;
      line-height: 1.18;
      letter-spacing: -0.05em;
      text-wrap: balance;
      text-shadow: 0 0 35px rgba(255, 231, 189, 0.12);
    }

    #verane-intro .vi-word {
      display: inline-block;
      margin-right: 0.27em;
      opacity: 0;
      will-change: transform, opacity, filter;
    }

    #verane-intro .vi-word:last-child {
      margin-right: 0;
    }

    #verane-intro .vi-ending {
      grid-area: 1 / 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 19px;
      opacity: 0;
    }

    #verane-intro .vi-emblem-wrap {
      display: grid;
      place-items: center;
      width: 90px;
      height: 90px;
      border: 1px solid rgba(241, 218, 174, 0.48);
      border-radius: 50%;
      box-shadow:
        0 0 0 10px rgba(242, 218, 173, 0.035),
        0 0 65px rgba(215, 177, 108, 0.2);
    }

    #verane-intro .vi-emblem {
      width: 52px;
      height: 52px;
      object-fit: contain;
      filter: grayscale(1) sepia(.25) brightness(1.8) contrast(.85);
    }

    #verane-intro .vi-monogram {
      color: #f5e6c9;
      font-size: 2.1rem;
      letter-spacing: -0.16em;
      transform: translateX(-0.06em);
    }

    #verane-intro .vi-brand {
      margin: 0;
      color: #f7f0e2;
      font-size: clamp(2.1rem, 4.5vw, 3.8rem);
      font-weight: 400;
      letter-spacing: 0.2em;
      line-height: 1;
      text-indent: 0.2em;
      text-shadow: 0 0 30px rgba(255, 226, 176, 0.22);
    }

    #verane-intro .vi-subtitle {
      margin: -6px 0 0;
      color: rgba(248, 231, 199, 0.75);
      font-family: "Manrope", Arial, sans-serif;
      font-size: 0.64rem;
      font-weight: 500;
      letter-spacing: 0.33em;
      line-height: 1.5;
      text-indent: 0.33em;
      text-transform: uppercase;
    }

    #verane-intro .vi-skip {
      position: absolute;
      right: 22px;
      bottom: calc(22px + env(safe-area-inset-bottom, 0px));
      appearance: none;
      border: 1px solid rgba(246, 222, 178, 0.35);
      border-radius: 999px;
      padding: 10px 16px;
      color: rgba(247, 232, 205, 0.86);
      background: rgba(25, 18, 18, 0.22);
      backdrop-filter: blur(8px);
      font-family: "Manrope", Arial, sans-serif;
      font-size: 0.63rem;
      font-weight: 500;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      cursor: pointer;
      opacity: 0;
      animation: veraneSkip 0.7s ease forwards 1s;
      transition: 0.25s ease;
    }

    #verane-intro .vi-skip:hover,
    #verane-intro .vi-skip:focus-visible {
      outline: none;
      color: #fff;
      border-color: rgba(255, 235, 196, 0.85);
      background: rgba(228, 191, 125, 0.12);
      transform: translateY(-2px);
    }

    @keyframes veraneBackground {
      0% {
        transform: scale(1.05) translate3d(-2%, -1%, 0) rotate(-1deg);
        filter: saturate(.8);
      }
      100% {
        transform: scale(1.14) translate3d(2%, 2%, 0) rotate(1deg);
        filter: saturate(1.18);
      }
    }

    @keyframes veraneGrid {
      from { background-position: 0 0, 0 0; }
      to { background-position: 72px 72px, 72px 72px; }
    }

    @keyframes veraneGrain {
      0% { transform: translate3d(0, 0, 0); }
      25% { transform: translate3d(2%, -1%, 0); }
      50% { transform: translate3d(-1%, 2%, 0); }
      75% { transform: translate3d(1%, 1%, 0); }
      100% { transform: translate3d(-2%, -2%, 0); }
    }

    @keyframes veraneOrbOne {
      from { transform: translate3d(0, 0, 0) scale(.9); }
      to { transform: translate3d(25vw, 18vh, 0) scale(1.22); }
    }

    @keyframes veraneOrbTwo {
      from { transform: translate3d(0, 0, 0) scale(.85); }
      to { transform: translate3d(-23vw, -19vh, 0) scale(1.16); }
    }

    @keyframes veraneOrbThree {
      from { transform: translate3d(-9vw, -8vh, 0) scale(.7); opacity: .07; }
      to { transform: translate3d(11vw, 7vh, 0) scale(1.35); opacity: .28; }
    }

    @keyframes veraneStreak {
      0%, 20% { opacity: 0; transform: translateX(-25vw) rotate(-22deg); }
      48% { opacity: .8; }
      78%, 100% { opacity: 0; transform: translateX(25vw) rotate(-22deg); }
    }

    @keyframes veraneSkip {
      to { opacity: 1; }
    }

    @media (max-width: 600px) {
      #verane-intro .vi-content {
        min-height: 220px;
        padding: 24px 20px;
      }

      #verane-intro .vi-orb {
        width: 65vw;
      }

      #verane-intro .vi-emblem-wrap {
        width: 76px;
        height: 76px;
      }

      #verane-intro .vi-emblem {
        width: 44px;
        height: 44px;
      }

      #verane-intro .vi-skip {
        right: 15px;
        bottom: calc(16px + env(safe-area-inset-bottom, 0px));
      }
    }
  `;
  document.head.appendChild(style);

  var intro = document.createElement('section');
  intro.id = 'verane-intro';
  intro.setAttribute('aria-label', 'VÉRANE introduction');

  intro.innerHTML = `
    <div class="vi-orb vi-orb-one"></div>
    <div class="vi-orb vi-orb-two"></div>
    <div class="vi-orb vi-orb-three"></div>
    <div class="vi-streak vi-streak-one"></div>
    <div class="vi-streak vi-streak-two"></div>
    <div class="vi-grain"></div>
    <div class="vi-vignette"></div>

    <main class="vi-content" aria-live="polite"></main>
    <button class="vi-skip" type="button">Skip intro</button>
  `;

  document.body.appendChild(intro);

  var content = intro.querySelector('.vi-content');
  var skipButton = intro.querySelector('.vi-skip');
  var finished = false;

  function sleep(time) {
    return new Promise(function (resolve) {
      setTimeout(resolve, time);
    });
  }

  function rememberIntro() {
    try {
      sessionStorage.setItem(storageKey, '1');
    } catch (error) {}
  }

  function finish() {
    if (finished) return;
    finished = true;

    rememberIntro();
    intro.style.pointerEvents = 'none';
    intro.style.opacity = '0';

    setTimeout(function () {
      intro.remove();
      document.documentElement.style.overflow = previousOverflow;
    }, 1200);
  }

  skipButton.addEventListener('click', finish);

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') finish();
  }, { once: true });

  function animate(element, frames, options) {
    return element.animate(frames, options).finished.catch(function () {});
  }

  async function showLine(text, startingTransform) {
    if (finished) return;

    var line = document.createElement('p');
    line.className = 'vi-line';
    line.setAttribute('aria-label', text);

    text.split(' ').forEach(function (word) {
      var wordElement = document.createElement('span');
      wordElement.className = 'vi-word';
      wordElement.textContent = word;
      line.appendChild(wordElement);
    });

    content.appendChild(line);

    Array.from(line.children).forEach(function (word, index) {
      animate(word, [
        {
          opacity: 0,
          transform: startingTransform,
          filter: 'blur(14px)'
        },
        {
          opacity: 1,
          transform: 'translate3d(0, 0, 0)',
          filter: 'blur(0)'
        }
      ], {
        duration: 1150,
        delay: index * 115,
        easing: 'cubic-bezier(.16, 1, .3, 1)',
        fill: 'forwards'
      });
    });

    await sleep(3400);

    if (finished) return;

    await animate(line, [
      { opacity: 1, transform: 'scale(1)', filter: 'blur(0)' },
      { opacity: 0, transform: 'scale(1.035)', filter: 'blur(11px)' }
    ], {
      duration: 850,
      easing: 'cubic-bezier(.4, 0, 1, 1)',
      fill: 'forwards'
    });

    line.remove();
  }

  async function showFinalMark() {
    var ending = document.createElement('div');
    ending.className = 'vi-ending';

    var emblemWrap = document.createElement('div');
    emblemWrap.className = 'vi-emblem-wrap';

    var emblem = new Image();
    emblem.className = 'vi-emblem';
    emblem.src = SETTINGS.emblem;
    emblem.alt = 'VÉRANE emblem';

    emblem.onerror = function () {
      var monogram = document.createElement('span');
      monogram.className = 'vi-monogram';
      monogram.textContent = 'VR';
      emblemWrap.replaceChildren(monogram);
    };

    emblemWrap.appendChild(emblemWrap);
    emblemWrap.replaceChildren(emblem);

    var brand = document.createElement('p');
    brand.className = 'vi-brand';
    brand.textContent = 'VÉRANE';

    var subtitle = document.createElement('p');
    subtitle.className = 'vi-subtitle';
    subtitle.textContent = 'Enter your distinction';

    ending.append(emblemWrap, brand, subtitle);
    content.appendChild(ending);

    await animate(ending, [
      {
        opacity: 0,
        transform: 'translateY(22px) scale(.93)',
        filter: 'blur(10px)'
      },
      {
        opacity: 1,
        transform: 'translateY(0) scale(1)',
        filter: 'blur(0)'
      }
    ], {
      duration: 1500,
      easing: 'cubic-bezier(.16, 1, .3, 1)',
      fill: 'forwards'
    });

    animate(emblemWrap, [
      {
        boxShadow: '0 0 0 10px rgba(242,218,173,.035), 0 0 32px rgba(215,177,108,.14)'
      },
      {
        boxShadow: '0 0 0 15px rgba(242,218,173,.015), 0 0 78px rgba(215,177,108,.35)'
      }
    ], {
      duration: 1900,
      direction: 'alternate',
      iterations: Infinity,
      easing: 'ease-in-out'
    });

    await sleep(2900);
    finish();
  }

  async function playIntro() {
    await sleep(500);

    await showLine(
      'Beyond ordinary European fashion.',
      'translate3d(0, 58px, 0)'
    );

    await sleep(300);

    await showLine(
      'A world shaped by your perfect taste.',
      'translate3d(-70px, 0, 0)'
    );

    await sleep(300);

    await showLine(
      'A style no other brand can possess.',
      'scale(1.38)'
    );

    await sleep(400);
    await showFinalMark();
  }

  playIntro();
})();