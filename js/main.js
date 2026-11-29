/* ==========================================================
   main.js  -  fills the page from content.js, then runs animations.
   You do not need to edit this file to change your text.
   ========================================================== */

// true if the visitor asked their device for less motion
const reduce = document.documentElement.classList.contains('reduce');


/* ---------- PART 1: Fill the page with your content ---------- */
function fillPage() {
  document.title = SITE.name + ' | ' + SITE.role;
  document.getElementById('year').textContent = new Date().getFullYear();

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
    photoBox.innerHTML = '<img src="' + SITE.photo + '" alt="' + SITE.name + '" width="900" height="900" loading="lazy" decoding="async">';
  } else {
    photoBox.textContent = '[Your photo]';
  }

  // Hero panel: a small "developer.py" made from your own details
  function codeLine(key, value) {
    return '  <span class="c-key">"' + key + '"</span>: ' + value + ',\n';
  }
  document.getElementById('hero-code').innerHTML =
    '<span class="c-dim">developer = {</span>\n' +
    codeLine('name', '<span class="c-str">"' + SITE.name + '"</span>') +
    codeLine('role', '<span class="c-str">"' + SITE.role + '"</span>') +
    codeLine('skills', '<span class="c-num">' + SITE.skills.length + '</span>') +
    codeLine('available', '<span class="c-num">True</span>') +
    '<span class="c-dim">}</span>';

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

  // Projects: one row per project (a link is shown only if it is a real address)
  function projectLink(url, label) {
    if (!url || url === '#') { return ''; }
    return '<a href="' + url + '" target="_blank" rel="noopener">' + label + ' &nearr;</a>';
  }
  document.getElementById('project-list').innerHTML = SITE.projects.map(function (p, i) {
    const number = String(i + 1).padStart(2, '0');
    // Screenshot: use p.image if you set one, otherwise show an empty frame
    const shot = p.image
      ? '<img src="' + p.image + '" alt="Screenshot of ' + p.name + '" loading="lazy">'
      : '<span class="project-shot-empty">Screenshot coming soon</span>';
    return '<li class="project">' +
      '<span class="project-no">' + number + '</span>' +
      '<div class="project-main">' +
        '<h3 class="project-name">' + p.name + '</h3>' +
        '<p class="project-desc">' + p.description + '</p>' +
        '<span class="project-tech">' + p.tech + '</span>' +
        '<span class="project-links">' + projectLink(p.demo, 'Live demo') + projectLink(p.code, 'Source code') + '</span>' +
      '</div>' +
      '<figure class="project-shot">' + shot + '</figure>' +
      '</li>';
  }).join('');

  // Contact
  const mail = document.getElementById('email');
  mail.href = 'mailto:' + SITE.email;
  mail.textContent = SITE.email;
  // Social links: a link is clickable only if it has a real address
  document.getElementById('social').innerHTML = SITE.links.map(function (l) {
    if (!l.url || l.url === '#') { return '<li><span class="off">' + l.label + '</span></li>'; }
    return '<li><a href="' + l.url + '" target="_blank" rel="noopener">' + l.label + ' &nearr;</a></li>';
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

  // Contact: note, email and links fade up together
  gsap.fromTo('.contact .rv', { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.contact-title', start: 'top 85%' } });

  // Projects: heading line fades up, rows rise in one after another
  gsap.fromTo('.projects-head .rv', { opacity: 0, y: 24 },
    { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: '.projects-head', start: 'top 80%' } });
  gsap.fromTo('.project', { opacity: 0, y: 28 },
    { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: '.project-list', start: 'top 85%' } });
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
  document.querySelectorAll('a, .skill, .project').forEach(function (el) {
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



/* ---------- Navigation: darkens when you scroll, highlights the current section ---------- */
function navEffects() {
  const nav = document.querySelector('.site-nav');
  const links = Array.from(document.querySelectorAll('nav div a[href^="#"]'));
  const sections = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  let waiting = false;

  function update() {
    waiting = false;
    nav.classList.toggle('scrolled', window.scrollY > 10);

    // The current section is the last one whose top has passed 40% of the screen height
    let current = -1;
    sections.forEach(function (section, i) {
      if (section && section.getBoundingClientRect().top <= window.innerHeight * 0.4) { current = i; }
    });
    // At the very bottom of the page, the last section is current
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      current = sections.length - 1;
    }
    links.forEach(function (a, i) { a.classList.toggle('active', i === current); });
  }

  addEventListener('scroll', function () {
    if (!waiting) { waiting = true; requestAnimationFrame(update); }
  }, { passive: true });
  addEventListener('resize', update);
  update();
}


/* ---------- PART 3: Start everything ---------- */

// Safety net: if anything goes wrong, show the page without animations
// instead of leaving the visitor stuck behind the intro screen.
function showPageWithoutAnimations(error) {
  console.error('Portfolio animation problem:', error);
  document.documentElement.classList.add('reduce');
  const cursor = document.querySelector('.cursor');
  if (cursor) { cursor.style.display = 'none'; }
}

try {
  fillPage();
  navEffects();

  // The page content should still work if an animation CDN cannot load.
  const hasAnimationLibraries =
    typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined';

  if (reduce || !hasAnimationLibraries) {
    showPageWithoutAnimations(reduce ? 'reduced motion is on' : 'GSAP did not load');
  } else {
    gsap.registerPlugin(ScrollTrigger);
    loaderScreen();
    scrollEffects();
    mouseEffects();
  }
} catch (error) {
  showPageWithoutAnimations(error);
}
