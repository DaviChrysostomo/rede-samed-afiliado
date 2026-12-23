(() => {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const wide = matchMedia('(min-width: 930px)');
  const mobile = matchMedia('(max-width: 630px)');
  const keys = ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','utm_id',
    'utm_source_platform','utm_creative_format','utm_marketing_tactic','fbclid','gclid','gbraid','wbraid','msclkid'];
  const campaign = new URLSearchParams(location.search);
  const layer = window.dataLayer;
  const track = (event, params = {}) => {
    layer.push({event, page: window.samedPage, samed_interaction: true, ...params});
  };

  function campaignUrl(href) {
    const destination = new URL(href,location.href);
    for (const key of keys) {
      if (campaign.has(key)) destination.searchParams.set(key,campaign.get(key));
    }
    return destination.href;
  }

  for (const link of document.querySelectorAll('a[data-action], a[data-route]')) {
    const destination = campaignUrl(link.href);
    if (destination !== link.href) link.href = destination;
  }
  document.addEventListener('click', event => {
    const link = event.target.closest('a[data-action], a[data-cta-navigation]');
    if (!link) return;
    if (link.hasAttribute('data-cta-navigation')) {
      track('click_cta_navigation',{button_position:link.dataset.ctaNavigation,target_section:link.hash.slice(1)});
      return;
    }
    const data = {
      button_position: link.dataset.position,
      destination: link.href,
      plan: link.dataset.plan || null
    };
    if (data.plan) track('select_plan', data);
    track('click_' + link.dataset.action, data);
  });


  const chatRoot = document.querySelector('[data-samed-chat]');
  const chatLauncher = chatRoot.querySelector('[data-chat-launcher]');
  const chatStatus = chatRoot.querySelector('[data-chat-boot-status]');
  const chatLinks = {
    assinatura: (document.querySelector('[data-hero-primary]') ?? document.querySelector('a[data-action="assinatura"]')).href,
    afiliado: document.querySelector('a[data-action="afiliado"]').href,
    planos: Object.fromEntries(Array.from(document.querySelectorAll('a[data-action="assinatura"][data-plan]'),
      link=>[link.dataset.plan,link.href]))
  };
  let chat;
  chatLauncher.hidden = false;
  chatLauncher.addEventListener('click',async () => {
    if (chat) {
      chat.open();
      return;
    }
    chatLauncher.disabled = true;
    chatStatus.textContent = 'Abrindo assistente…';
    try {
      const {createChat} = await import('./chat.js');
      chat = createChat(chatRoot,{track,campaignUrl,links:chatLinks});
      chatStatus.textContent = '';
      chat.open();
    } catch {
      chatStatus.textContent = 'O assistente não abriu. Tente novamente.';
    } finally {
      chatLauncher.disabled = false;
    }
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

  const plansTitle = document.getElementById('plans-title');
  if (plansTitle && 'IntersectionObserver' in window) {
    const plansObserver = new IntersectionObserver(entries => {
      if (!entries.some(entry=>entry.isIntersecting && entry.intersectionRatio >= .5)) return;
      plansObserver.disconnect();
      track('view_plans');
    },{threshold:.5});
    plansObserver.observe(plansTitle);
  }

  const mobileContract = document.querySelector('[data-mobile-contract]');
  if (mobileContract && 'IntersectionObserver' in window) {
    const contractViewport = matchMedia('(max-width: 789px)');
    const heroContract = document.querySelector('[data-hero-primary]');
    const finalContract = document.querySelector('[data-cta-navigation="fechamento"]');
    const updateContract = () => {
      const heroPassed = heroContract.getBoundingClientRect().bottom <= 69;
      const end = finalContract.getBoundingClientRect();
      const finalVisible = end.top < window.innerHeight - 75 && end.bottom > 69;
      const show = contractViewport.matches && heroPassed && !finalVisible;
      mobileContract.hidden = !show;
      document.body.classList.toggle('has-mobile-contract',show);
    };
    const contractObserver = new IntersectionObserver(updateContract,{rootMargin:'-69px 0px -75px'});
    contractObserver.observe(heroContract);
    contractObserver.observe(finalContract);
    contractViewport.addEventListener('change',updateContract);
    updateContract();
  }

  const cookieControls = document.querySelector('[data-cookie-controls]');
  const cookieChoices = cookieControls.querySelectorAll('[data-choice]');
  const cookieStatus = cookieControls.querySelector('[data-cookie-status]');
  let consentValue = window.samedConsent.read();

  function showCookieChoice() {
    for (const choice of cookieChoices) {
      choice.setAttribute('aria-pressed',String(choice.dataset.choice === consentValue));
    }
    cookieStatus.textContent = consentValue === 'granted' ? 'Cookies de medição permitidos.' : 'Cookies de medição desativados.';
  }

  cookieControls.hidden = false;
  showCookieChoice();
  for (const choice of cookieChoices) {
    choice.addEventListener('click',() => {
      const previous = consentValue;
      consentValue = choice.dataset.choice;
      if (consentValue === previous) return;
      window.samedConsent.save(consentValue);
      showCookieChoice();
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


  for (const marquee of document.querySelectorAll('[data-marquee]')) {
    const toggleMarquee = () => {
      if (!reducedMotion.matches) marquee.classList.toggle('is-paused');
    };
    marquee.addEventListener('click',toggleMarquee);
    marquee.addEventListener('keydown',event => {
      if (reducedMotion.matches || event.repeat || !['Enter',' '].includes(event.key)) return;
      event.preventDefault();
      toggleMarquee();
    });
  }

  const benefitRun = document.querySelector('.benefit-strip-run');
  if (benefitRun && 'ResizeObserver' in window) {
    const resize = new ResizeObserver(([entry]) => {
      benefitRun.closest('.benefit-strip').style.setProperty('--benefit-strip-duration',entry.contentRect.width / 42 + 's');
    });
    resize.observe(benefitRun);
  }

  const depths = new Set();
  let pending = false;
  let interacted = false;
  function paint() {
    pending = false;
    const y = Math.max(0,window.scrollY);
    const root = document.documentElement;
    const viewport = window.innerHeight;
    if (y > 0) interacted = true;
    const scrollable = root.scrollHeight - viewport;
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
  window.addEventListener('resize',schedule,{passive:true});
})();
