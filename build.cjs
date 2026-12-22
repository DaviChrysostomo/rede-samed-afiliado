const fs = require('node:fs');
const path = require('node:path');
const { home, international } = require('./source/samed-pages.cjs');

const domainArg = process.argv.find(argument => argument.startsWith('--domain='));
const priceArg = process.argv.find(argument => argument.startsWith('--plus='));
const netlify = process.argv.includes('--netlify');
const domain = domainArg?.slice('--domain='.length)
  ?? (netlify && process.env.CONTEXT === 'production' ? process.env.URL : '');
let origin = '';
if (domain || domainArg) {
  const url = new URL(domain);
  if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash || url.pathname !== '/') {
    throw new Error('Informe o domínio público como origem HTTPS, sem caminho.');
  }
  origin = url.origin;
}
const plusPrice = priceArg?.slice('--plus='.length) || '69,90';
if (!/^\d{1,4},\d{2}$/.test(plusPrice)) throw new Error('Informe o preço em reais e centavos, como 69,90.');

const output = path.join(__dirname,'public');
const source = path.join(__dirname,'source');
const write = (name,content) => fs.writeFileSync(path.join(output,name),content);
const pages = [
  ['index.html','/','home',home(plusPrice)],
  ['internacional.html','/internacional','internacional',international()]
];
for (const [file,route,group,markup] of pages) {
  const url = origin + route;
  const image = origin + '/media/' + group + '/social.jpg';
  const page = origin ? markup.replace(/<!-- seo:start -->[\s\S]+?<!-- seo:end -->/,
    '<link rel="canonical" href="' + url + '">\n<meta name="robots" content="index, follow, max-image-preview:large">\n<meta property="og:url" content="' + url + '">\n<meta property="og:image" content="' + image + '">\n<meta name="twitter:image" content="' + image + '">'
  ).replace(/(<script type="application\/ld\+json">)([^<]+)(<\/script>)/,(_,open,content,close) => {
    const schema = JSON.parse(content);
    schema.url = url;
    schema.isPartOf.url = origin + '/';
    return open + JSON.stringify(schema) + close;
  }) : markup;
  const outputHtml = netlify
    ? page.replace(/<noscript><iframe src="\.\/gtm-noscript\.php"[^>]*><\/iframe><\/noscript>\n/, '')
      .replaceAll('="./', '="/')
    : page;
  write(file,outputHtml);
}
write('robots.txt', origin ? 'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n' : 'User-agent: *\nDisallow: /\n');
write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  (origin ? pages.map(([,route]) => '  <url><loc>' + origin + route + '</loc></url>').join('\n') + '\n' : '') + '</urlset>\n');
write('site.css',['samed-site.css','samed-consent.css','samed-chat.css'].map(name=>fs.readFileSync(path.join(source,name),'utf8')).join('\n'));
for (const [from,to] of [['samed-site.js','site.js'],['samed-chat.mjs','chat.js'],['samed-chat-engine.mjs','chat-engine.js'],['samed-tag-manager.js','tag-manager.js']]) {
  fs.copyFileSync(path.join(source,from),path.join(output,to));
}
for (const [from,to] of [['samed-htaccess.txt','.htaccess'],['samed-gtm.php','gtm-noscript.php']]) {
  const destination = path.join(output,to);
  if (netlify) {
    fs.rmSync(destination,{force:true});
  } else {
    fs.copyFileSync(path.join(source,from),destination);
  }
}
const chat = JSON.parse(fs.readFileSync(path.join(source,'samed-chat-knowledge.json'),'utf8'));
write('chat-knowledge.json',JSON.stringify(chat,null,2).replaceAll('{{plus}}',plusPrice)+'\n');
console.log(origin ? 'Versão de publicação preparada em public/ para ' + origin : 'Prévia local preparada em public/.');