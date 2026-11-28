/* ==========================================================
   main.js  -  fills the page from content.js, then runs animations.
   You do not need to edit this file to change your text.
   ========================================================== */

// true if the visitor asked their device for less motion
const reduce = document.documentElement.classList.contains('reduce');


/* ---------- PART 1: Fill the page with your content ---------- */
function fillPage() {
  document.title = SITE.name + ' | ' + SITE.role;

  // Every tag with data-fill="something" gets its text from SITE
  document.querySelectorAll('[data-fill]').forEach(function (node) {
    const value = node.dataset.fill.split('.').reduce(function (obj, key) {
      return obj[key];
    }, SITE);
    node.textContent = value;
  });

  // Photo: show the picture if you set one, otherwise a placeholder
  const photoBox = document.getElementById('photo');
  if (SITE.photo) {
    photoBox.innerHTML = '<img src="' + SITE.photo + '" alt="' + SITE.name + '">';
  } else {
    photoBox.textContent = '[Your photo]';
  }

  // Skills banner (the list is shown twice so the loop looks endless)
  const skillTags = SITE.skills.map(function (s) { return '<span>' + s + '</span>'; }).join('');
  document.getElementById('marquee').innerHTML = skillTags + skillTags;

  // Skills list: a number and a name on every row (01, 02, 03 ...)
  document.getElementById('skill-list').innerHTML = SITE.skills.map(function (s, i) {
    const number = String(i + 1).padStart(2, '0');
    return '<li class="skill"><span class="skill-no">' + number + '</span>' +
      '<span class="skill-name">' + s + '</span>' +
      '<span class="skill-arrow" aria-hidden="true">&rarr;</span></li>';
  }).join('');

  // Project cards
  document.getElementById('rail').innerHTML = SITE.projects.map(function (p) {
    return '<article class="card tilt">' +
      '<div class="shot">[Screenshot]</div>' +
      '<div class="body">' +
        '<h3>' + p.name + '</h3>' +
        '<p>' + p.description + '</p>' +
        '<small>' + p.tech + '</small>' +
        '<div class="links"><a href="' + p.demo + '">Live demo</a><a href="' + p.code + '">Source code</a></div>' +
      '</div></article>';
  }).join('');

  // Contact
  const mail = document.getElementById('email');
  mail.href = 'mailto:' + SITE.email;
  mail.textContent = SITE.email;
  document.getElementById('social').innerHTML = SITE.links.map(function (l) {
    return '<a href="' + l.url + '">' + l.label + '</a>';
  }).join('');
}


/* ---------- PART 2: Animations ---------- */

// 2a. The first screen: name and text rise into view


function heroIntro() {
  return gsap.timeline({
    defaults: { ease: 'power4.out' }
  })
    .fromTo(
      '.hero .line > span',
      { yPercent: 110 },
      {
        yPercent: 0,
        duration: 1.1,
        stagger: 0.12
      }
    )
    .fromTo(
      '.hero .fade',
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1
      },
      '-=0.6'
    );
}



// 2b. Animations that happen while scrolling
function scrollEffects() {
  // Progress bar at the top
  gsap.to('.bar', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } });

  // Section headings rise out of a mask
  gsap.utils.toArray('.rh .line>span').forEach(function (el) {
    gsap.fromTo(el, { yPercent: 110 },
      { yPercent: 0, duration: 1, ease: 'power4.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
  });

  // Photo reveals from the bottom
  gsap.fromTo('.photo', { clipPath: 'inset(100% 0 0 0)' },
    { clipPath: 'inset(0% 0 0 0)', duration: 1.3, ease: 'power4.inOut', scrollTrigger: { trigger: '.photo', start: 'top 85%' } });

  // About text fades up
  gsap.fromTo('.about .rv', { opacity: 0, y: 40 },
    { opacity: 1, y: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.about', start: 'top 80%' } });

  // Skills: rows rise in one after another, and the intro line fades up
  gsap.fromTo('.skill', { opacity: 0, y: 28 },
    { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out', scrollTrigger: { trigger: '.skills-list', start: 'top 85%' } });
  gsap.fromTo('.skills-head .rv', { opacity: 0, y: 24 },
    { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: '.skills-head', start: 'top 80%' } });

  // Projects slide sideways while you scroll down (computers only)
  gsap.matchMedia().add('(min-width: 900px)', function () {
    const rail = document.querySelector('.rail');
    // Never use a negative distance on very wide screens.
    const distance = function () {
      return Math.max(0, rail.scrollWidth - window.innerWidth + 64);
    };
    gsap.to(rail, {
      x: function () { return -distance(); },
      ease: 'none',
      scrollTrigger: {
        trigger: '.pin', start: 'top top',
        end: function () { return '+=' + Math.max(1, distance()); },
        pin: true, scrub: 1, invalidateOnRefresh: true
      }
    });
  });
}

// 2c. Mouse effects: cursor, magnetic buttons, tilting cards
function mouseEffects() {
  const cursor = document.querySelector('.cursor');

  // Touch screens have no mouse, so skip these effects
  if (!matchMedia('(hover: hover)').matches) {
    cursor.style.display = 'none';
    return;
  }

  // Custom cursor follows the mouse
  const cursorX = gsap.quickTo(cursor, 'x', { duration: 0.25, ease: 'power3' });
  const cursorY = gsap.quickTo(cursor, 'y', { duration: 0.25, ease: 'power3' });
  addEventListener('mousemove', function (e) { cursorX(e.clientX); cursorY(e.clientY); });

  // Cursor grows over links and skill rows
  document.querySelectorAll('a, .skill').forEach(function (el) {
    el.addEventListener('mouseenter', function () { cursor.classList.add('big'); });
    el.addEventListener('mouseleave', function () { cursor.classList.remove('big'); });
  });

  // Magnetic buttons lean toward the mouse
  document.querySelectorAll('.magnetic').forEach(function (btn) {
    const moveX = gsap.quickTo(btn, 'x', { duration: 0.4, ease: 'power3' });
    const moveY = gsap.quickTo(btn, 'y', { duration: 0.4, ease: 'power3' });
    btn.addEventListener('mousemove', function (e) {
      const box = btn.getBoundingClientRect();
      moveX((e.clientX - box.left - box.width / 2) * 0.3);
      moveY((e.clientY - box.top - box.height / 2) * 0.3);
    });
    btn.addEventListener('mouseleave', function () { moveX(0); moveY(0); });
  });

  // Project cards tilt in 3D
  document.querySelectorAll('.tilt').forEach(function (card) {
    gsap.set(card, { transformPerspective: 800 });
    const tiltX = gsap.quickTo(card, 'rotationX', { duration: 0.4 });
    const tiltY = gsap.quickTo(card, 'rotationY', { duration: 0.4 });
    card.addEventListener('mousemove', function (e) {
      const box = card.getBoundingClientRect();
      tiltY(((e.clientX - box.left) / box.width - 0.5) * 14);
      tiltX(-((e.clientY - box.top) / box.height - 0.5) * 14);
    });
    card.addEventListener('mouseleave', function () { tiltX(0); tiltY(0); });
  });
}

// 2d. The counter screen at the very start


function loaderScreen() {
  const counter = document.querySelector('.count');
  const progress = { value: 0 };

  const timeline = gsap.timeline({
    onComplete: function () {
      const loader = document.querySelector('.loader');

      if (loader) {
        loader.remove();
      }
    }
  });

  timeline
    .to(progress, {
      value: 100,
      duration: 1.5,
      ease: 'power2.inOut',
      onUpdate: function () {
        counter.textContent = Math.round(progress.value);
      }
    })
    .to('.loader', {
      yPercent: -100,
      duration: 0.9,
      ease: 'power4.inOut'
    })
    .add(heroIntro(), '-=0.5');
}



/* ---------- PART 3: Start everything ---------- */
fillPage();

// The page content should still work if an animation CDN cannot load.
// In that case, show everything without animations instead of leaving
// the visitor stuck behind the intro screen.
const hasAnimationLibraries =
  typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined';

if (reduce || !hasAnimationLibraries) {
  if (!hasAnimationLibraries) {
    document.documentElement.classList.add('reduce');
  }
  document.querySelector('.cursor').style.display = 'none';
} else {
  gsap.registerPlugin(ScrollTrigger);
  loaderScreen();
  scrollEffects();
  mouseEffects();
}
