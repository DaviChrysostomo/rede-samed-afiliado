const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { specialty } = require('./samed-content.cjs');

const subscribe = 'https://start.redesamed.com.br/parceirodc';
const affiliate = 'https://afiliados.redesamed.com.br/parceirodc';
const destinations = { assinatura: subscribe, afiliado: affiliate };
const planDestinations = {
  essencial: subscribe+'/plano-essencial/dados',
  plus: subscribe+'/plano-plus/dados'
};
const arrow = '<span aria-hidden="true">↗</span>';
const esc = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

function cta(label, position, { action = 'assinatura', style = 'primary', plan = '' } = {}) {
  if (action === 'planos') {
    return '<a class="button button--'+style+'" href="#planos" data-route data-cta-navigation="'+position+'">'+label+'<span aria-hidden="true">↓</span></a>';
  }
  const href = action === 'assinatura' && Object.hasOwn(planDestinations,plan) ? planDestinations[plan] : destinations[action];
  return '<a class="button button--'+style+'" href="'+href+'" data-action="'+action+'" data-position="'+position+'"'+(plan?' data-plan="'+plan+'"':'')+'>'+label+arrow+'</a>';
}
function img(path, alt = '', attributes = '') {
  return '<img src="./media/'+path+'" alt="'+esc(alt)+'" decoding="async" '+attributes+'>';
}
function iconCards(group, items) {
  return '<div class="icon-grid">'+items.map(([icon,title,copy]) => '<article class="icon-card" data-reveal>'+img(group+'/'+icon+'.svg','','width="52" height="52" loading="lazy"')+'<h3>'+title+'</h3><p>'+copy+'</p></article>').join('')+'</div>';
}
function heading(title, copy = '') {
  return '<div class="section-heading" data-reveal><h2>'+title+'</h2>'+(copy?'<p class="intro">'+copy+'</p>':'')+'</div>';
}
function portrait(page, alt) {
  return '<picture class="hero-image"><source media="(max-width: 630px)" srcset="./media/'+page+'/hero-mobile.webp">'+img(page+'/hero.webp',alt,'fetchpriority="high"')+'</picture>';
}
function video(page, title, copy, {action = ''} = {}) {
  const labels = { home: 'Planos e benefícios', internacional: 'Rede Samed Internacional' };
  const base = './media/'+page+'/';
  const intro = heading(title,copy);
  return '<section class="section video-section" id="video"><div class="wrap video-layout">'+(action ? '<div>'+intro+action+'</div>' : intro)+
    '<figure class="video-shell" data-player data-video="'+page+'"><picture class="video-cover"><source media="(max-width: 630px)" srcset="'+base+'capa-mobile.webp">'+img(page+'/capa-desktop.webp','','loading="lazy"')+'</picture>'+
    '<button type="button" class="play" aria-label="Reproduzir vídeo: '+labels[page]+'" hidden><span aria-hidden="true">▶</span></button><video controls playsinline preload="none" hidden aria-label="'+labels[page]+'" data-desktop="'+base+'video-desktop.mp4" data-mobile="'+base+'video-mobile.mp4"></video><p class="video-error" role="status" hidden>O vídeo não carregou. <button type="button" class="quiet" data-retry>Tentar novamente</button></p><noscript><a class="video-fallback" href="'+base+'video-desktop.mp4">Assistir ao vídeo</a></noscript></figure></div></section>';
}
function faq(items, title='Perguntas frequentes', intro='Confira as condições antes de contratar.') {
  return '<section class="section faq-section" id="perguntas"><div class="wrap faq-layout">'+heading(title,intro)+'<div class="accordion">'+items.map(([question,answer,id]) => '<details><summary>'+question+'<span aria-hidden="true"></span></summary><p'+(id?' id="'+esc(id)+'"':'')+'>'+answer+'</p></details>').join('')+'</div></div></section>';
}
function specialties() {
  return '<ul class="chips" aria-label="Exemplos de especialidades">'+specialty.map(label => '<li>'+label+'</li>').join('')+'</ul>';
}
function close(title, copy, label='Assinar agora', options) {
  return '<section class="section closing"><div class="wrap closing-panel"><div>'+heading(title,copy)+'</div>'+cta(label,'fechamento',options)+'</div></section>';
}
function navLink(key, page, href, label) {
  return '<a data-route href="'+href+'"'+(key===page?' aria-current="page"':'')+'>'+label+'</a>';
}
function logo() {
  return img('home/favicon.png','','width="33" height="33"')+'<span>Rede <strong>Samed</strong></span>';
}
function header(page) {
  const links = page === 'home'
    ? navLink('',page,'#beneficios','Benefícios')+navLink('',page,'#planos','Comparar planos')+navLink('',page,'#perguntas','Dúvidas')+cta('Escolher plano','menu',{action:'planos'})
    : navLink('home',page,'./','Início')+'<a href="'+affiliate+'" data-action="afiliado" data-position="menu">Seja afiliado</a>'+navLink('internacional',page,'./internacional','Internacional')+navLink('',page,'./#telemedicina','Telemedicina')+cta('Assinar agora','menu');
  return '<header class="header"><div class="wrap topbar"><a class="brand" href="./" data-route aria-label="Rede Samed – Início">'+logo()+'</a><button class="nav-toggle" type="button" aria-expanded="false" aria-controls="main-nav"><span aria-hidden="true">☰</span> Menu</button><nav id="main-nav" aria-label="Navegação principal">'+links+'</nav></div></header>';
}
function footer(page) {
  const home = page === 'home';
  const links = '<a href="./" data-route>Início</a><a href="./internacional" data-route>Internacional</a>'
    + (home ? '<a href="#perguntas" data-route>Dúvidas</a>' : '<a href="./#telemedicina" data-route>Telemedicina</a>');
  const partner = '<a href="'+affiliate+'" data-action="afiliado" data-position="rodape">'+(home?'Programa de afiliados da Rede Samed':'Seja afiliado')+' '+arrow+'</a>';
  return '<footer class="footer"><div class="wrap footer-main"><div><a href="./" class="brand" data-route>'+logo()+'</a><p>Site de parceiro independente da Rede Samed. A Rede Samed oferece um plano de benefícios para a saúde, distinto de um plano de saúde convencional. A contratação é feita diretamente com a Rede Samed.</p></div><nav aria-label="Links do rodapé">'+links+'</nav><div class="footer-actions">'+cta(home?'Escolher minha assinatura':'Assinar agora','rodape',{action:home?'planos':'assinatura'})+(!home ? partner : '')+'</div></div>'+
    '<div class="wrap footer-legal"><details id="termos"><summary>Termos de uso</summary><p>Este site divulga ofertas da Rede Samed por meio de links de parceiro. Preços, serviços, limites e elegibilidade aplicáveis são os informados no ambiente de contratação. A Rede Samed oferece um plano de benefícios para a saúde, distinto de um plano de saúde convencional.</p>'+(home ? '<p>Fornecedor da assinatura: Rede Samed Saúde Ltda. · CNPJ 52.232.414/0001-40.</p><p>'+partner+'</p>' : '')+'</details><details id="privacidade"><summary>Privacidade</summary><p>Este site guarda sua preferência de cookies no navegador. O Google Tag Manager carrega em todas as visitas. Tags compatíveis podem enviar sinais de medição sem cookies quando os cookies de medição estão desativados. Os parâmetros de campanha acompanham os links de parceiro para atribuição. O assistente processa as perguntas no navegador e guarda os assuntos consultados durante a sessão. Os sites de destino têm suas próprias condições de privacidade.</p></details><div class="footer-cookies" id="cookies"><p>Cookies de medição são opcionais.</p><details data-cookie-controls hidden><summary>Gerenciar cookies</summary><p>Com sua autorização, usamos cookies para medir visitas e interações e avaliar nossas campanhas. Você pode mudar sua escolha aqui.</p><div class="cookie-actions"><button type="button" data-choice="denied" aria-pressed="false">Recusar</button><button type="button" data-choice="granted" aria-pressed="false">Permitir</button></div><p data-cookie-status role="status"></p></details></div></div></footer>';
}
const chatWidget = readFileSync(join(__dirname,'samed-chat-view.html'),'utf8').trim();

function documentFor({page, title, description, body}) {
  const og = './media/'+page+'/social.jpg';
  const heroPreload = '<link rel="preload" as="image" media="(max-width: 630px)" href="./media/'+page+'/hero-mobile.webp" fetchpriority="high">' +
    '<link rel="preload" as="image" media="(min-width: 631px)" href="./media/'+page+'/hero.webp" fetchpriority="high">';
  const schema = JSON.stringify({'@context':'https://schema.org','@type':'WebPage',inLanguage:'pt-BR',name:title,description,isPartOf:{'@type':'WebSite',name:'Rede Samed | Parceiro independente'}});
  return '<!doctype html>\n<html lang="pt-BR">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n'+
   '<title>'+esc(title)+'</title>\n<meta name="description" content="'+esc(description)+'">\n<meta name="theme-color" content="#0D1210">\n<script>window.samedPage="'+page+'";</script>\n<script src="./tag-manager.js"></script>\n'+
   '<meta property="og:type" content="website">\n<meta property="og:locale" content="pt_BR">\n<meta property="og:site_name" content="Rede Samed | Parceiro independente">\n<meta property="og:title" content="'+esc(title)+'">\n<meta property="og:description" content="'+esc(description)+'">\n'+
   '<script>document.documentElement.classList.add("js");</script>'+heroPreload+'<meta name="twitter:card" content="summary_large_image">\n<!-- seo:start -->\n<meta name="robots" content="noindex, follow">\n<meta property="og:image" content="'+og+'">\n<!-- seo:end -->\n'+
   '<link rel="icon" href="./media/'+page+'/favicon.png" media="(prefers-color-scheme: light)">\n<link rel="icon" href="./media/'+page+'/favicon-dark.png" media="(prefers-color-scheme: dark)">\n<link rel="apple-touch-icon" href="./media/'+page+'/touch.png">\n'+
   '<link rel="preload" href="./media/inter-latin.woff2" as="font" type="font/woff2" crossorigin>\n<link rel="stylesheet" href="./site.css">\n'+
   '<script type="application/ld+json">'+schema+'</script>\n'+
   '<script src="./site.js" defer></script>\n</head>\n<body class="page-'+page+'">\n<noscript><iframe src="./gtm-noscript.php" title="Google Tag Manager" width="0" height="0" hidden></iframe></noscript>\n'+
   '<a class="skip" href="#conteudo">Ir para o conteúdo</a>'+header(page)+'<main id="conteudo">'+body+'</main>'+footer(page)+chatWidget+'\n</body>\n</html>\n';
}
module.exports = { cta, img, iconCards, heading, portrait, video, faq, specialties, close, documentFor };
