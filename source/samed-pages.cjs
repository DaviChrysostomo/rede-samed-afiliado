const { care, benefits, planRows, homeFaq, internationalBenefits, internationalFaq } = require('./samed-content.cjs');
const { cta, img, iconCards, heading, portrait, video, faq, specialties, close, documentFor } = require('./samed-layout.cjs');

function plans(plusPrice) {
  const plan = (name, price, pitch, list) => '<article class="plan-card'+(name==='Plus'?' plan-card--plus':'')+'" data-reveal><h3>'+name+'</h3><p>'+pitch+'</p><p class="price">'+(price?'R$ '+price+' <small>/ mês</small>':'Consulte o valor')+'</p><ul>'+list.map(item=>'<li>'+item+'</li>').join('')+'</ul>'+cta('Assinar '+name,'planos',{plan:name.toLowerCase(),style:name==='Plus'?'primary':'outline'})+'</article>';
  return '<section class="section plans" id="planos"><div class="wrap">'+heading('Encontre o seu plano','Compare os benefícios e confira as condições de contratação no checkout.')+'<div class="plan-grid">'+
    plan('Essencial','29,90','Cuidado para a rotina, com mensalidade acessível.',['Plantão médico online 24h','27 especialidades com agendamento','Rede presencial com coparticipação'])+
    plan('Plus',plusPrice,'Acrescente benefícios de prevenção e proteção.',['Tudo do Essencial','Check-up anual','Reembolso de internação','Seguro de vida e assistência funeral'])+
    '</div><div class="table-frame"><table><caption>Comparação de serviços por plano</caption><thead><tr><th scope="col">Serviço</th><th scope="col">Essencial</th><th scope="col">Plus</th></tr></thead><tbody>'+planRows.map(([label,essential,plus])=>'<tr><th scope="row">'+label+'</th><td>'+essential+'</td><td>'+plus+'</td></tr>').join('')+'</tbody></table></div><p class="note">Valores por pessoa. Consulte preço vigente, disponibilidade, coparticipação e regras de uso na oferta de contratação.</p></div></section>';
}

function home(plusPrice) {
  const body = `
  <section class="hero">
    <div class="wrap hero-grid">
      <div class="hero-copy">
        <p class="eyebrow"><i></i> Benefícios para a saúde</p>
        <h1>Cuidar da saúde<br>cabe no <em>seu dia.</em></h1>
        <p class="hero-intro">Fale com um médico online a qualquer hora e encontre consultas, exames e outros benefícios em uma rede de alcance nacional.</p>
        <p class="hero-price">A partir de <strong>R$ 29,90</strong> <span>/ mês</span></p>
        <div class="hero-actions">${cta('Assinar agora','hero')}<a class="text-link" href="#planos" data-route>Comparar planos <span aria-hidden="true">↓</span></a></div>
      </div>
      <div class="hero-visual home-visual"><div class="photo-field" aria-hidden="true"></div>${portrait('home','Médico da Rede Samed')}<div class="visual-label"><span class="live-dot" aria-hidden="true"></span><div><strong>Telemedicina 24h</strong><small>Plantão médico online</small></div></div></div>
    </div>
    <div class="wrap quick-facts"><span>Carência zero</span><span>Cobertura nacional</span><span>Todas as idades</span></div>
  </section>
  <section class="section how" id="como-funciona"><div class="wrap">${heading('Cuidado que acompanha a sua rotina','Da primeira consulta à busca por um exame, veja como a assinatura facilita o acesso aos serviços.','Como funciona')}${iconCards('home',care)}</div></section>
  ${video('home','Veja como a Rede Samed funciona','Conheça a proposta da assinatura e as formas de acessar os benefícios.')}
  <section class="section benefits" id="beneficios"><div class="wrap">${heading('Nove formas de cuidar da saúde','Compare os planos para saber quais benefícios fazem parte de cada assinatura.','Benefícios Rede Samed')}
    <div class="benefit-grid">${benefits.map(([file,title,copy])=>'<article class="benefit-card" data-reveal>'+img('home/'+file+'.webp','','loading="lazy" width="750" height="750"')+'<div><h3>'+title+'</h3><p>'+copy+'</p></div></article>').join('')}</div></div></section>
  ${plans(plusPrice)}
  <section class="section telemedicine" id="telemedicina"><div class="wrap tele-grid"><figure data-reveal>${img('home/Telemedicina_24h_e_Especialistas.webp','Atendimento remoto por telemedicina','loading="lazy" width="750" height="750"')}</figure><div>${heading('Um médico a poucos toques','Conte com plantão médico online 24 horas. Agende consultas com especialistas ou atendimentos de psicologia, psiquiatria e nutrição conforme as condições do seu plano.','Telemedicina')}${specialties()}<p class="note">Exemplos de atendimento. Confira disponibilidade e regras de agendamento.</p>${cta('Assinar agora','telemedicina')}</div></div></section>
  ${faq(homeFaq)}
  ${close('Comece pelo cuidado que cabe no seu mês.','Assinaturas a partir de R$ 29,90 por mês, com telemedicina e acesso à rede de benefícios.')}
  `;
  return documentFor({page:'home',title:'Rede Samed | Planos de benefícios para a saúde',description:'Compare Essencial e Plus e conheça a telemedicina 24h e a rede nacional. Assine pelo link de parceiro Rede Samed.',body});
}

function international() {
  const body = `
    <section class="hero hero--global"><div class="wrap hero-grid"><div class="hero-copy"><p class="eyebrow"><i></i> Rede Samed Internacional</p><h1>Seu cuidado<br>atravessa <em>fronteiras.</em></h1><p class="hero-intro">Conte com atendimento online e benefícios de saúde em mais de 12 países, conforme as condições do serviço.</p><div class="hero-actions">${cta('Assinar agora','hero')}<a class="text-link" href="#cobertura" data-route>Ver cobertura <span aria-hidden="true">↓</span></a></div></div>
    <div class="hero-visual global-visual"><div class="orbit" aria-hidden="true"></div>${portrait('internacional','Parceiro da Rede Samed Internacional')}${img('internacional/Globo_Internacional.svg','','class="orbit-icon" width="62" height="62"')}<div class="visual-label"><span class="live-dot" aria-hidden="true"></span><div><strong>Mais de 12 países</strong><small>Consulte seu destino</small></div></div></div></div></section>
    <section class="section global-coverage" id="cobertura"><div class="wrap">${heading('Benefícios para quando você está fora','Confira o atendimento disponível no seu destino e as condições da oferta antes de viajar.','Proteção internacional')}${iconCards('internacional',internationalBenefits)}</div></section>
    ${video('internacional','Conheça a Rede Samed Internacional','Veja como funciona o atendimento quando você está em um destino atendido.')}
    <section class="section travel"><div class="wrap travel-panel"><div>${heading('Antes de viajar, confira a cobertura','Confirme o país de destino, quais atendimentos estão disponíveis e como acessar cada serviço.')}</div><ol><li>Verifique se o destino é atendido.</li><li>Confira a disponibilidade de clínica online, especialidades e atendimento psicológico.</li><li>Leia as condições de reembolso, assistência e descontos.</li></ol></div></section>
    ${faq(internationalFaq)}
    ${close('Leve o cuidado na próxima viagem.','Confira os benefícios internacionais e as condições vigentes no ambiente de contratação.')}
  `;
  return documentFor({page:'internacional',title:'Rede Samed Internacional | Benefícios no exterior',description:'Conheça os benefícios internacionais da Rede Samed, atendimento online 24h e as condições de cobertura em mais de 12 países.',body});
}

module.exports = { home, international };