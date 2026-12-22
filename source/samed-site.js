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


  const chatRoot = document.querySelector('[data-samed-chat]');
  const chatLauncher = chatRoot.querySelector('[data-chat-launcher]');
  const chatStatus = chatRoot.querySelector('[data-chat-boot-status]');
  const chatLinks = {
    assinatura: document.querySelector('a[data-action="assinatura"]').href,
    afiliado: document.querySelector('a[data-action="afiliado"]').href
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

  const cookieControls = document.querySelector('[data-cookie-controls]');
  const cookieChoices = cookieControls.querySelectorAll('[data-choice]');
  const cookieStatus = cookieControls.querySelector('[data-cookie-status]');
  let consentValue = window.samedConsent.read();

  function showCookieChoice() {
    for (const choice of cookieChoices) {
      choice.setAttribute('aria-pressed',String(choice.dataset.choice === consentValue));
    }
    cookieStatus.textContent = consentValue === 'granted' ? 'Medição ativada.' : 'Medição desativada.';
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
      if (previous === 'granted' && consentValue === 'denied') location.reload();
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


  function prepareStoryWords(heading) {
    const walker = document.createTreeWalker(heading,NodeFilter.SHOW_TEXT);
    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);

    let order = 0;
    for (const node of textNodes) {
      const words = document.createDocumentFragment();
      for (const token of node.textContent.split(/(\s+)/u)) {
        if (!token) continue;
        if (/^\s+$/u.test(token)) {
          words.append(token);
          continue;
        }
        const word = document.createElement('span');
        word.className = 'story-word';
        word.style.setProperty('--word-order',String(Math.min(order++,12)));
        word.textContent = token;
        words.append(word);
      }
      node.replaceWith(words);
    }
  }

  if ('IntersectionObserver' in window) {
    const reveal = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        reveal.unobserve(target);
        if (reducedMotion.matches) continue;
        if (target.hasAttribute('data-story')) {
          for (const heading of target.querySelectorAll('[data-story-text]')) prepareStoryWords(heading);
        }
        target.classList.add('entered');
      }
    },{ threshold: .19 });
    for (const element of document.querySelectorAll('[data-reveal]')) reveal.observe(element);
  }


  const stories = Array.from(document.querySelectorAll('[data-scroll-story]'),section => {
    const photos = section.querySelectorAll('.story-layer');
    return {
      section,
      stage: section.querySelector('.story-stage'),
      activeIndex: -1,
      steps: Array.from(section.querySelectorAll('.story-step'),(step,index) => ({
        step,
        heading: step.querySelector('[data-story-text]'),
        photo: photos[index]
      }))
    };
  });
  const storyWide = matchMedia('(min-width: 790px)');

  function updateStoryMode() {
    const enabled = !reducedMotion.matches;
    for (const { section, steps } of stories) {
      section.classList.toggle('is-scroll-story',enabled);
      if (enabled && !steps[0].heading.querySelector('.story-word')) {
        for (const { heading } of steps) prepareStoryWords(heading);
      }
    }
    schedule();
  }

  function paintStory(story, viewport) {
    const { section, stage, steps } = story;
    const bounds = section.getBoundingClientRect();
    if (bounds.bottom <= 0 || bounds.top >= viewport) return;

    const readingLine = storyWide.matches
      ? viewport * .68
      : Math.min(viewport - 18,Math.max(viewport * .77,stage.getBoundingClientRect().bottom + 22));
    const activeIndex = steps.findLastIndex(({ heading }) => heading.getBoundingClientRect().top <= readingLine);
    if (activeIndex === story.activeIndex) return;

    // Scroll position selects the scene. CSS controls the timing of its transitions.
    story.activeIndex = activeIndex;
    section.style.setProperty('--story-progress',(activeIndex + 1) / steps.length);
    steps.forEach(({ step, photo },index) => {
      const visible = index <= activeIndex;
      step.classList.toggle('is-story-step-visible',visible);
      photo.classList.toggle('is-story-photo-visible',visible);
    });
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

    const viewport = window.innerHeight;
    if (!reducedMotion.matches) for (const story of stories) paintStory(story,viewport);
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
  wide.addEventListener('change',schedule);
  window.addEventListener('resize',schedule,{passive:true});
  reducedMotion.addEventListener('change',updateStoryMode);
  updateStoryMode();
})();