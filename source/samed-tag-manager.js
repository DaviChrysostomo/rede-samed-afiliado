(() => {
  const key = 'samed_measurement';
  const container = 'GTM-TGX4H8ZM';
  const dataLayer = window.dataLayer = window.dataLayer || [];
  const read = () => {
    const value = document.cookie.split('; ').find(pair => pair.startsWith(key + '='))?.slice(key.length + 1);
    return value === 'granted' || value === 'denied' ? value : '';
  };
  const gtag = window.gtag = window.gtag || function gtag() {
    dataLayer.push(arguments);
  };
  const state = value => ({
    analytics_storage: value,
    ad_storage: value,
    ad_user_data: value,
    ad_personalization: value
  });
  let loaded = false;
  function load() {
    if (loaded) return;
    loaded = true;
    for (let index = dataLayer.length - 1; index >= 0; index--) {
      if (dataLayer[index]?.samed_interaction) dataLayer.splice(index,1);
    }
    dataLayer.push({page: window.samedPage,'gtm.start':Date.now(),event:'gtm.js'});
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtm.js?id=' + container;
    document.head.append(script);
  }
  const initial = read() || 'denied';
  gtag('consent','default',state(initial));
  if (initial === 'granted') load();
  function save(value) {
    document.cookie = key + '=' + value + '; Max-Age=15552000; Path=/; SameSite=Lax' + (location.protocol === 'https:' ? '; Secure' : '');
    gtag('consent','update',state(value));
    if (value === 'granted') load();
  }
  window.samedConsent = { read, save };
})();