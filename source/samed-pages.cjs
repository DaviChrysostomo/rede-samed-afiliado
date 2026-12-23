const { planBenefits, homeFaq, internationalBenefits, internationalFaq } = require('./samed-content.cjs');
const { cta, img, iconCards, heading, portrait, video, faq, close, documentFor } = require('./samed-layout.cjs');

function plans(plusPrice) {
  const options = [
    { id:'essencial', name:'Essencial', price:'29,90' },
    { id:'plus', name:'Plus', price:plusPrice }
  ];

  function offer({id,name,price}) {
    return `<article class="plan-offer plan-offer--${id}" aria-labelledby="offer-${id}">
      <header class="plan-offer-header">
        <h3 id="offer-${id}">Plano ${name}</h3>
        <p class="plan-pricing"><strong>R$ ${price}</strong> <span>por mês, por pessoa</span></p>
        <p class="plan-offer-intro">${id === 'plus' ? 'Tudo do Essencial, com check-up anual e benefícios de assistência.' : 'Plantão online, saúde emocional e acesso à rede presencial.'}</p>
      </header>
      <ul class="plan-features" role="list">
        ${planBenefits.map(({label,detail,plusOnly}) => {
          const available = !plusOnly || id === 'plus';
          return `<li class="${available ? (plusOnly ? 'plan-feature is-plus-extra' : 'plan-feature') : 'plan-feature is-unavailable'}">
            <span class="plan-status" aria-hidden="true">${available ? '✓' : '–'}</span>
            <span>${!available ? '<span class="plan-unavailable-text">Exclusivo do Plus. </span>' : ''}<span class="plan-feature-name">${label}</span>${detail ? ' <span class="plan-feature-detail">· '+detail+'</span>' : ''}</span>
          </li>`;
        }).join('')}
      </ul>
      ${cta('Assinar o '+name,'planos',{plan:id})}
    </article>`;
  }

  return `
    <section class="section plans" id="planos" aria-labelledby="plans-title"><div class="wrap">
      <div class="section-heading"><h2 id="plans-title">Compare o Essencial e o Plus</h2><p class="intro">Os dois dão acesso a consultas e exames na rede, com coparticipação. Veja o que o Plus acrescenta para escolher sua modalidade.</p></div>
      <div class="plan-offers">${options.map(offer).join('')}</div>
      <p class="note plans-note">Consultas e exames presenciais têm coparticipação. O valor varia conforme o procedimento e o prestador. Os benefícios adicionais do Plus seguem os limites do contrato.</p>
      <dl class="plan-network" aria-label="Rede Samed em números">
        <div><dt>Plantão médico</dt><dd>24h</dd></div>
        <div><dt>Especialidades agendadas</dt><dd>27</dd></div>
        <div><dt>Clínicas na rede</dt><dd>+65 mil</dd></div>
        <div><dt>Cidades atendidas</dt><dd>+4.500</dd></div>
      </dl>
    </div></section>`;
}

function partnerLogos() {
  const hospitals = [
    ['Hospital_Sirio_Libanes', 'Hospital Sírio-Libanês'],
    ['Hospital_Moinhos_de_Vento', 'Hospital Moinhos de Vento'],
    ['Hospital_Samaritano', 'Hospital Samaritano'],
    ['Rede_DOr', 'Rede D’Or'],
    ['Grupo_Fleury', 'Grupo Fleury'],
    ['Lavoisier', 'Lavoisier'],
    ['Labs_a_Plus', 'Labs a+'],
    ['Dasa', 'Dasa'],
    ['Bronstein', 'Bronstein']
  ];
  const logos = hospitals.map(([file,name]) => '<li>'+img('parceiros/'+file+'.svg',name,'width="152" height="60" loading="lazy"')+'</li>').join('');
  return '<ul class="partner-list" role="list" aria-label="Hospitais e laboratórios">'+logos+'</ul>';
}

function benefitStrip() {
  const labels = [
    'Médico online 24h',
    'Carência zero após ativação',
    'Dentista',
    'Até 80%OFF em Remédios',
    'Cobertura nacional',
    'Check-up anual no Plus'
  ];
  const items = labels.map(label=>'<li>'+label+'</li>').join('');
  const list = '<ul class="benefit-strip-list" role="list">'+items+'</ul>';
  const repeat = '<ul class="benefit-strip-list benefit-strip-repeat" aria-hidden="true">'+items+'</ul>';
  return `<div class="benefit-strip" data-marquee role="region" aria-label="Destaques da assinatura" aria-description="Pressione Enter ou Espaço para pausar ou retomar o movimento." tabindex="0">
    <div class="benefit-strip-track">
      <div class="benefit-strip-run">${list}${repeat}</div>
      <div class="benefit-strip-run" aria-hidden="true">${list}${repeat}</div>
    </div>
  </div>`;
}

function home(plusPrice) {
  const extraBenefits = [
    ['home/Cobertura_Odontologica.webp', 'Atendimento odontológico', 'Consulte os dentistas e os procedimentos disponíveis na rede odontológica.'],
    ['home/Bem_Estar_e_Vacinas.webp', 'Nutrição, bem-estar e vacinas', 'Agende atendimento em nutrição e veja as opções de bem-estar e vacinação disponíveis na rede.'],
  ];
  const plusBenefits = [
    ['home/Checkup_Anual_Completo.webp', 'Check-up anual', 'Inclui um check-up por ano, com a relação de exames e as regras de agendamento do Plus.'],
    ['home/Reembolso_de_Internacao.webp', 'Reembolso de internação', 'O reembolso segue os critérios de elegibilidade, os limites e a documentação previstos no contrato.'],
    ['home/Seguro_de_Vida_e_Funeral.webp', 'Seguro de vida e assistência funeral', 'Os benefícios de proteção e assistência seguem os limites e as condições do contrato.']
  ];

  function benefitGroup(title, id, items) {
    return `<section class="benefit-group" aria-labelledby="${id}">
      <h3 id="${id}">${title}</h3>
      <div class="benefit-grid">
        ${items.map(([file,name,copy]) => `<article class="benefit-card">${img(file,'','width="105" height="105" loading="lazy"')}<div><h4>${name}</h4><p>${copy}</p></div></article>`).join('')}
      </div>
    </section>`;
  }
  const body = `
  <section class="hero home-hero">
    <div class="wrap hero-grid">
      <div class="hero-copy">
        <p class="eyebrow"><i></i> Rede Samed · Benefícios de saúde</p>
        <h1>Sua saúde merece cuidado. <em>Seu orçamento também.</em></h1>
        <p class="hero-intro">Tenha acesso a atendimento médico online 24h, psicologia por agendamento e opções de consultas e exames presenciais com condições diferenciadas.</p>
        <p class="hero-price">A partir de <strong>R$ 29,90</strong> <span>por mês, por pessoa</span></p>
        <div class="hero-actions"><a class="button button--primary" href="#planos" data-route data-cta-navigation="hero" data-hero-primary>Conhecer planos e benefícios <span aria-hidden="true">↓</span></a><a class="text-link" href="#como-funciona" data-route data-cta-navigation="hero_secundario">Entenda como funciona <span aria-hidden="true">↓</span></a></div>
        <p class="note hero-kind">Carência zero após ativação. Consultas e exames presenciais com coparticipação.</p>
      </div>
      <div class="hero-visual home-visual"><div class="photo-field" aria-hidden="true"></div>${portrait('home','')}</div>
    </div>
  </section>

  ${benefitStrip()}

  <section class="section home-story" id="historia" aria-labelledby="story-title"><div class="wrap">
    <div class="section-heading"><h2 id="story-title">O que a assinatura oferece</h2></div>
    <div class="care-focus-grid main-benefits">
      <article class="care-focus-card" id="telemedicina" aria-labelledby="care-title">
        ${img('internacional/Clinica_Online_24h.svg','','width="42" height="42" loading="lazy"')}
        <h3 id="care-title">Saúde médica</h3>
        <p>Plantão online 24h, 27 especialidades por agendamento e consultas e exames presenciais com coparticipação.</p>
        <a class="text-link" href="#faq-atendimento-medico" data-route>Como funciona o atendimento <span aria-hidden="true">↓</span></a>
      </article>
      <article class="care-focus-card care-focus-emotional" id="psicologia" aria-labelledby="mental-title">
        ${img('internacional/Atendimento_Psicologico.svg','','width="42" height="42" loading="lazy"')}
        <h3 id="mental-title">Saúde emocional</h3>
        <p>Psicologia e psiquiatria por agendamento, conforme a disponibilidade e as condições de cada serviço.</p>
        <a class="text-link" href="#faq-psicologia" data-route>Como agendar as sessões <span aria-hidden="true">↓</span></a>
      </article>
      <article class="care-focus-card">
        ${img('home/Carencia_Zero_Relogio.svg','','width="42" height="42" loading="lazy"')}
        <h3>Economia e conveniência</h3>
        <p>Condições da rede para consultas e exames, além de descontos em medicamentos elegíveis nas farmácias participantes.</p>
        <a class="text-link" href="#faq-coparticipacao" data-route>Entenda os valores <span aria-hidden="true">↓</span></a>
      </article>
    </div>
  </div></section>

  ${video('home','Como funciona a Rede Samed','Conheça os caminhos para falar com um médico, agendar um atendimento e encontrar a rede.',{action:cta('Escolher minha assinatura','video',{action:'planos'})})}

  <section class="section decision" id="como-funciona" aria-labelledby="decision-title"><div class="wrap">
    <div class="section-heading"><h2 id="decision-title">Como funciona a assinatura</h2></div>
    <ol class="decision-grid">
      <li><strong>Escolha seu plano</strong><p>Compare o Essencial e o Plus pelo atendimento que pretende usar. O Plus acrescenta check-up anual e benefícios de assistência.</p></li>
      <li><strong>Faça sua contratação</strong><p>Preencha o cadastro no ambiente da Rede Samed. Antes de pagar, revise os valores e as condições no resumo da assinatura.</p></li>
      <li><strong>Use seus benefícios</strong><p>Após a ativação, acesse a área do cliente para o atendimento online. Para agendar ou usar a rede presencial, confira os horários, a disponibilidade e os valores com o prestador.</p></li>
    </ol>
    <a class="button button--outline decision-cta" href="#planos" data-route data-cta-navigation="como_funciona">Comparar planos <span aria-hidden="true">↓</span></a>
  </div></section>

${plans(plusPrice)}

  <section class="section network-section" id="rede" aria-labelledby="network-title"><div class="wrap">
    <div class="section-heading"><h2 id="network-title">Hospitais, clínicas e laboratórios</h2></div>
    ${partnerLogos()}
    <p class="intro network-availability">A disponibilidade varia conforme a região, a unidade e as condições da assinatura. Antes de agendar, confirme com o prestador se ele oferece o serviço pela Rede Samed e qual valor se aplica.</p>
  </div></section>

  <section class="section benefits" id="beneficios" aria-labelledby="benefits-title"><div class="wrap">
    <div class="section-heading">
      <h2 id="benefits-title">Benefícios complementares</h2>
      <p class="intro">Veja também as opções de prevenção, odontologia e assistência disponíveis em cada modalidade.</p>
    </div>
    ${benefitGroup('Essencial e Plus','benefits-common',extraBenefits)}
    ${benefitGroup('Exclusivos do Plus','benefits-plus',plusBenefits)}
  </div></section>

  ${faq(homeFaq.map(([question,answer,id]) => [question,answer.replaceAll('{{plus}}',plusPrice),id]),'Perguntas frequentes','Respostas sobre agendamento, rede, preços, coparticipação e contratação.')}
  ${close('Sua assinatura Rede Samed','Escolha a modalidade para você ou para quem você ama. A assinatura é feita diretamente com a Rede Samed.','Escolher minha assinatura',{action:'planos'})}
  <aside class="mobile-contract" data-mobile-contract aria-label="Contratar benefícios" hidden>
    <div><small>A partir de</small><strong>R$ 29,90 <span>/ mês por pessoa</span></strong></div>
    ${cta('Escolher plano','mobile_fixo')}
  </aside>
`;
  return documentFor({page:'home',title:'Rede Samed | Saúde física e emocional a partir de R$ 29,90',description:'Compare Essencial e Plus. Plantão médico online 24h, psicologia com agendamento e consultas e exames na rede presencial, a partir de R$ 29,90 por mês por pessoa.',body});
}

function international() {
  const body = `
    <section class="hero hero--global"><div class="wrap hero-grid"><div class="hero-copy"><p class="eyebrow"><i></i> Rede Samed Internacional</p><h1>Seu cuidado<br>atravessa <em>fronteiras.</em></h1><p class="hero-intro">Conte com atendimento online e benefícios de saúde em mais de 12 países, conforme as condições do serviço.</p><div class="hero-actions">${cta('Assinar agora','hero')}<a class="text-link" href="#cobertura" data-route>Ver cobertura <span aria-hidden="true">↓</span></a></div></div>
    <div class="hero-visual global-visual"><div class="orbit" aria-hidden="true"></div>${portrait('internacional','Parceiro da Rede Samed Internacional')}${img('internacional/Globo_Internacional.svg','','class="orbit-icon" width="62" height="62"')}<div class="visual-label"><span class="live-dot" aria-hidden="true"></span><div><strong>Mais de 12 países</strong><small>Consulte seu destino</small></div></div></div></div></section>
    <section class="section global-coverage" id="cobertura"><div class="wrap">${heading('Benefícios para quando você está fora','Confira o atendimento disponível no seu destino e as condições da oferta antes de viajar.')}${iconCards('internacional',internationalBenefits)}</div></section>
    ${video('internacional','Conheça a Rede Samed Internacional','Veja como funciona o atendimento quando você está em um destino atendido.')}
    <section class="section travel"><div class="wrap travel-panel"><div>${heading('Antes de viajar, confira a cobertura','Confirme o país de destino, quais atendimentos estão disponíveis e como acessar cada serviço.')}</div><ol><li>Verifique se o destino é atendido.</li><li>Confira a disponibilidade de clínica online, especialidades e atendimento psicológico.</li><li>Leia as condições de reembolso, assistência e descontos.</li></ol></div></section>
    ${faq(internationalFaq)}
    ${close('Leve o cuidado na próxima viagem.','Confira os benefícios internacionais e as condições vigentes no ambiente de contratação.')}
  `;
  return documentFor({page:'internacional',title:'Rede Samed Internacional | Benefícios no exterior',description:'Conheça os benefícios internacionais da Rede Samed, atendimento online 24h e as condições de cobertura em mais de 12 países.',body});
}

module.exports = { home, international };
