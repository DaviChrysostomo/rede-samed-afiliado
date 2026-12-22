(() => {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const wide = matchMedia('(min-width: 930px)');
  const mobile = matchMedia('(max-width: 630px)');
  const keys = ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','fbclid','gclid'];
  const campaign = new URLSearchParams(location.search);
  const layer = window.dataLayer;
  const track = (event, params = {}) => {
    layer.push({event, page: window.samedPage, samed_interaction: true, ...params});
  };

  for (const link of document.querySelectorAll('a[data-action], a[data-route]')) {
    const destination = new URL(link.href);
    for (const key of keys) {
      if (campaign.has(key)) destination.searchParams.set(key, campaign.get(key));
    }
    if (destination.href !== link.href) link.href = destination.href;
  }
  document.addEventListener('click', event => {
    const link = event.target.closest('a[data-action]');
    if (!link) return;
    const data = {
      button_position: link.dataset.position,
      destination: link.href,
      plan: link.dataset.plan || null
    };
    if (data.plan) track('select_plan', data);
    track('click_' + link.dataset.action, data);
  });

  const menu = document.querySelector('.nav-toggle');
  const nav = document.querySelector('#main-nav');
  let expanded = false;
  function updateMenu() {
    menu.hidden = wide.matches;
    nav.hidden = !wide.matches && !expanded;
    nav.classList.toggle("is-expanded",expanded);
    menu.setAttribute('aria-expanded', String(expanded));
  }
  menu.addEventListener('click', () => { expanded = !expanded; updateMenu(); });
  nav.addEventListener('click', event => {
    if (!event.target.closest('a') || !expanded) return;
    expanded = false;
    updateMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !expanded || wide.matches) return;
    expanded = false;
    updateMenu();
    menu.focus();
  });
  wide.addEventListener('change', () => { expanded = false; updateMenu(); });
  updateMenu();

  const preferences = document.querySelector('[data-preferences]');
  const consent = document.querySelector('#consent');
  const consentButtons = consent.querySelectorAll('[data-choice]');
  let consentValue = window.samedConsent.read();
  preferences.hidden = false;
  function openPreferences() {
    if (consent.open) consent.close();
    consent.classList.remove('consent-prompt');
    if (typeof consent.showModal === 'function') consent.showModal();
    else consent.setAttribute('open','');
  }
  preferences.addEventListener('click', openPreferences);
  if (!consentValue) {
    consent.classList.add('consent-prompt');
    consent.setAttribute('open','');
  }
  for (const button of consentButtons) {
    button.addEventListener('click', () => {
      const previous = consentValue;
      consentValue = button.dataset.choice;
      window.samedConsent.save(consentValue);
      if (typeof consent.close === 'function') consent.close();
      else consent.removeAttribute('open');
      if (consentValue === 'denied' && previous === 'granted') location.reload();
    });
  }

  for (const details of document.querySelectorAll('.accordion details')) {
    details.addEventListener('toggle', () => {
      if (details.open) track('faq_open', { question: details.querySelector('summary').textContent.trim() });
    });
  }

  const player = document.querySelector('[data-player]');
  if (player) {
    const video = player.querySelector('video');
    const play = player.querySelector('.play');
    const cover = player.querySelector('.video-cover');
    const error = player.querySelector('.video-error');
    const retry = player.querySelector('[data-retry]');
    const reports = new Set();
    const data = () => ({ video_id: player.dataset.video, video_variant: video.dataset.variant });
    let started = false;
    play.hidden = false;

    function showError() {
      error.hidden = false;
      if (document.activeElement === video) retry.focus();
    }
    function start() {
      error.hidden = true;
      if (!video.getAttribute('src') || video.error) {
        video.dataset.variant = mobile.matches ? 'mobile' : 'desktop';
        video.src = mobile.matches ? video.dataset.mobile : video.dataset.desktop;
      }
      video.hidden = false;
      play.hidden = true;
      cover.hidden = true;
      video.focus({preventScroll: true});
      video.play().catch(showError);
    }
    function reportProgress() {
      if (!started || !Number.isFinite(video.duration) || video.duration <= 0 || video.seeking) return;
      const percentage = 100 * video.currentTime / video.duration;
      for (const milestone of [25,50,75,90]) {
        if (percentage < milestone || reports.has(milestone)) continue;
        reports.add(milestone);
        track('video_progress',{ ...data(), video_percent: milestone });
      }
    }
    play.addEventListener('click',start);
    retry.addEventListener('click',start);
    video.addEventListener('error',showError);
    video.addEventListener('playing',() => {
      if (started) return;
      started = true;
      track('video_start',data());
    });
    video.addEventListener('timeupdate',reportProgress);
    video.addEventListener('ended',() => {
      reportProgress();
      track('video_complete',{ ...data(), video_percent: 100 });
      reports.clear();
      started = false;
    });
  }

  if ('IntersectionObserver' in window) {
    const reveal = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        reveal.unobserve(target);
        if (reducedMotion.matches) continue;
        target.classList.add('entered');
      }
    },{ threshold: .19 });
    for (const element of document.querySelectorAll('[data-reveal]')) reveal.observe(element);
  }

  const hero = document.querySelector('.hero-image');
  const depths = new Set();
  let pending = false;
  let interacted = false;
  function paint() {
    pending = false;
    const y = Math.max(0,window.scrollY);
    const root = document.documentElement;
    if (hero && wide.matches && !reducedMotion.matches && y < 800) {
      hero.style.setProperty('--parallax', Math.min(15,y * .035) + 'px');
    } else if (hero) hero.style.removeProperty('--parallax');

    if (y > 0) interacted = true;
    const scrollable = root.scrollHeight - window.innerHeight;
    if (!interacted || scrollable <= 0) return;
    const percent = 100 * y / scrollable;
    for (const milestone of [25,50,75,90,100]) {
      if (percent + .1 < milestone || depths.has(milestone)) continue;
      depths.add(milestone);
      track('scroll_depth',{ scroll_percent: milestone });
    }
  }
  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(paint);
  }
  window.addEventListener('scroll',schedule,{passive:true});
  wide.addEventListener('change',schedule);
  reducedMotion.addEventListener('change',schedule);
})();