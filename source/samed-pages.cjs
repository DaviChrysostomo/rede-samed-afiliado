const { planRows, homeFaq, internationalBenefits, internationalFaq } = require('./samed-content.cjs');
const { cta, img, iconCards, heading, portrait, video, faq, specialties, close, documentFor } = require('./samed-layout.cjs');

function plans(plusPrice) {
  const options = [
    { id:'essencial', name:'Essencial', price:'29,90', style:'outline', summary:'Para cuidar da rotina com atendimento médico 24h, psicologia, consultas e exames na rede.' },
    { id:'plus', name:'Plus', price:plusPrice, style:'primary', summary:'Tudo do Essencial, mais check-up anual, reembolso de internação, seguro de vida e assistência funeral.' }
  ];
  const additional = planRows.filter(([,essencial,plus]) => essencial === '—' && plus !== '—');
  const shared = planRows.filter(row => !additional.includes(row));

  function group(title, rows, id) {
    return '<tbody role="rowgroup"><tr class="compare-group" role="row"><th scope="rowgroup" colspan="3" role="rowheader">'+title+'</th></tr>'+
      rows.map(([label,...values],index) => {
        const rowId = 'compare-'+id+'-'+index;
        const status = value => value === '—' ? 'Não incluso' : /^Inclus[oa]s?$/.test(value) ? 'Incluso' : value;
        const cells = values[0] === values[1]
          ? '<td role="cell" colspan="2" headers="'+rowId+' compare-essencial compare-plus" class="compare-cell compare-cell--shared">'+status(values[0])+'</td>'
          : options.map(({id,name},column) => {
          const value = values[column];
          const state = value === '—' ? 'absent' : id === 'plus' && values[0] === '—' ? 'extra' : 'standard';
          const text = status(value);
          return '<td role="cell" headers="'+rowId+' compare-'+id+'" class="compare-cell compare-cell--'+state+'">'+
            '<span class="compare-mobile-label" aria-hidden="true">'+name+'</span><span>'+text+'</span></td>';
        }).join('');
        return '<tr class="compare-row" role="row"><th id="'+rowId+'" scope="row" role="rowheader">'+label+'</th>'+cells+'</tr>';
      }).join('')+'</tbody>';
  }

  function offer({id,name,price,style,summary}) {
    return '<article class="plan-offer plan-offer--'+id+'" aria-labelledby="offer-'+id+'">'+
      '<h3 id="offer-'+id+'" class="compare-plan-name">'+name+'</h3>'+(price ? '<strong class="compare-price">R$ '+price+'</strong><span class="compare-period">por mês, por pessoa</span>' : '<strong class="compare-price">Consulte o valor</strong>')+
      '<span class="compare-summary">'+summary+'</span>'+cta('Contratar o '+name,'planos',{plan:id,style})+'</article>';
  }

  return `
    <section class="section plans" id="planos"><div class="wrap">
      <div class="section-heading">
        <h2>Essencial e Plus</h2>
        <p class="intro">A partir de R$ 29,90 por mês, por pessoa, você já tem plantão médico online, psicologia e acesso à rede presencial. Escolha o Plus se também quiser colocar o check-up e a assistência no seu planejamento.</p>
      </div>
      <div class="plan-offers">${options.map(offer).join('')}</div>
      <details class="plan-details"><summary>Comparar todos os benefícios lado a lado</summary>
      <div class="table-frame"><table class="plan-compare" aria-label="Benefícios por modalidade" role="table">
        <thead role="rowgroup"><tr role="row"><th class="compare-feature" scope="col" role="columnheader">Benefício</th>${options.map(({id,name}) => '<th class="compare-option" scope="col" id="compare-'+id+'">'+name+'</th>').join('')}</tr></thead>
        ${group('Benefícios nos dois planos',shared,'comum')}
        ${group('Benefícios adicionais do Plus',additional,'plus')}
      </table></div></details>
    </div></section>`;
}

function partnerMarquee() {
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
  return `<div class="partner-marquee">
    <div class="partner-viewport" role="region" aria-labelledby="network-title" aria-description="Pressione Enter ou Espaço para pausar ou retomar o movimento." tabindex="0">
      <div class="partner-track">
        <ul class="partner-list" role="list">${logos}</ul>
        <ul class="partner-list partner-list-copy" aria-hidden="true">${logos}</ul>
      </div>
    </div>
  </div>`;
}

function home(plusPrice) {
  const commonBenefits = [
    ['home/Telemedicina_24h_e_Especialistas.webp', 'Médicos online 24h e 27 especialidades', 'Use o plantão médico online a qualquer hora. As consultas com especialistas, como cardiologia, dermatologia e pediatria, são agendadas.'],
    ['internacional/Atendimento_Psicologico.svg', 'Psicologia e psiquiatria', 'Agende atendimento psicológico ou psiquiátrico. Horários, frequência e eventual cobrança por sessão seguem as regras do serviço.'],
    ['home/Consultas_e_Exames.webp', 'Consultas e exames presenciais', 'Encontre clínicas e laboratórios da rede para consultas e exames. A coparticipação varia conforme o prestador e o procedimento.'],
    ['home/Cobertura_Odontologica.webp', 'Atendimento odontológico', 'Consulte os dentistas e os procedimentos disponíveis na rede odontológica.'],
    ['home/Descontos_em_Farmacias.webp', 'Descontos em farmácias', 'Economize em medicamentos elegíveis nas farmácias participantes.'],
    ['home/Bem_Estar_e_Vacinas.webp', 'Nutrição, bem-estar e vacinas', 'Agende atendimento em nutrição e veja as opções de bem-estar e vacinação disponíveis na rede.'],
    ['home/Cobertura_Nacional_e_Carencia_Zero.webp', 'Rede nacional de atendimento', 'Busque unidades na sua região ou em outra cidade do Brasil pelo tipo de atendimento de que você precisa.'],
    ['home/Carencia_Zero_Relogio.svg', 'Carência zero', 'Os benefícios podem ser usados após a ativação da assinatura. Consultas agendadas seguem os horários disponíveis.']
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
        <h1>Saúde para você <em>e sua família</em></h1>
        <p class="hero-intro">Tenha plantão médico online 24h, psicologia com agendamento e acesso a consultas e exames presenciais em uma rede nacional.</p>
        <p class="hero-price">A partir de <strong>R$ 29,90</strong> <span>por mês, por pessoa</span></p>
        <div class="hero-actions">${cta('Quero cuidar da minha saúde','hero')}<a class="text-link" href="#beneficios" data-route>Conhecer todos os benefícios <span aria-hidden="true">↓</span></a></div>
        <p class="note hero-kind">Carência zero após ativação. Consultas e exames presenciais com coparticipação.</p>
      </div>
      <div class="hero-visual home-visual"><div class="photo-field" aria-hidden="true"></div>${portrait('home','')}</div>
    </div>
  </section>

  <section class="section network-section" id="rede" aria-labelledby="network-title"><div class="wrap">
    <div class="section-heading">
      <h2 id="network-title">Hospitais e laboratórios</h2>
      <p class="intro">A Rede Samed tem prestadores em todo o Brasil. A disponibilidade de unidades e serviços varia conforme a cidade, o procedimento e a modalidade.</p>
    </div>
    ${partnerMarquee()}
  </div></section>

  ${video('home','Como funciona a Rede Samed','Conheça os caminhos para falar com um médico, agendar um atendimento e encontrar a rede.',{action:cta('Escolher minha assinatura','video')})}

  <section class="section home-story" id="historia" aria-labelledby="story-title"><div class="wrap">
    <div class="section-heading">
      <h2 id="story-title">Cuidado no dia a dia</h2>
      <p class="intro">Uma consulta que falta marcar, um exame de rotina ou aquele tempo que você quer reservar para a terapia. Ter um lugar para começar facilita tirar esses cuidados da lista de pendências.</p>
    </div>
    <div class="solution-card">
      <h3>Uma assinatura de benefícios</h3>
      <p>Comece pelo atendimento que mais faz falta hoje. Com a Rede Samed, você pode usar o plantão online, agendar com especialistas ou buscar uma unidade para consultas e exames presenciais.</p>
    </div>
  </div></section>

  <section class="section care-focus" id="telemedicina" aria-labelledby="care-title"><div class="wrap care-focus-grid">
    <div class="section-heading">
      <h2 id="care-title">Plantão médico online 24h</h2>
      <p class="intro">Fale com um médico pelo plantão online 24h e agende consultas entre as 27 especialidades da oferta.</p>
    </div>
    <div class="care-focus-card">
      <h3>Consultas com especialistas</h3>
      <p>Entre as especialidades estão cardiologia, dermatologia, ginecologia e pediatria.</p>
      ${specialties()}
    </div>
  </div></section>

  <section class="section mental-health" id="psicologia" aria-labelledby="mental-title"><div class="wrap care-focus-grid">
    <div class="section-heading">
      <h2 id="mental-title">Psicologia e psiquiatria</h2>
      <p class="intro">Psicologia e psiquiatria estão no Essencial e no Plus. Você pode agendar com um profissional e conversar sobre o que tem pesado na sua rotina ou dar continuidade ao seu cuidado.</p>
    </div>
    <div class="care-focus-card care-focus-emotional">
      <h3>Agendamento das sessões</h3>
      <p>A Rede Samed informa o formato, a frequência e o valor aplicável às sessões nos canais de atendimento.</p>
      <a class="text-link" href="#perguntas" data-route>Tirar dúvidas sobre psicologia <span aria-hidden="true">↓</span></a>
    </div>
  </div></section>

  <section class="section benefits" id="beneficios" aria-labelledby="benefits-title"><div class="wrap">
    <div class="section-heading">
      <h2 id="benefits-title">Benefícios da assinatura</h2>
      <p class="intro">O Plus reúne todos os benefícios do Essencial e acrescenta check-up anual, reembolso de internação, seguro de vida e assistência funeral.</p>
    </div>
    ${benefitGroup('Essencial e Plus','benefits-common',commonBenefits)}
    ${benefitGroup('Exclusivos do Plus','benefits-plus',plusBenefits)}
  </div></section>

${plans(plusPrice)}

  <section class="section credibility" aria-labelledby="credibility-title"><div class="wrap credibility-grid">
    <div class="section-heading">
      <h2 id="credibility-title">Quem oferece a assinatura</h2>
      <p class="intro">Você escolhe a modalidade e vê os dados da empresa, o valor e o resumo da assinatura no ambiente de contratação.</p>
    </div>
    <div class="credibility-detail">
      <strong>Rede Samed Saúde Ltda.</strong><p>CNPJ 52.232.414/0001-40</p>
      <a class="text-link" href="https://start.redesamed.com.br/parceirodc#coberturas" target="_blank" rel="noopener" data-route>Conferir a oferta da Rede Samed <span aria-hidden="true">↗</span></a>
    </div>
  </div></section>

  <section class="section decision" id="como-funciona" aria-labelledby="decision-title"><div class="wrap">
    <div class="section-heading"><h2 id="decision-title">Como contratar em três passos</h2></div>
    <ol class="decision-grid">
      <li><strong>Escolha sua assinatura</strong><p>Decida se quer os benefícios do Essencial ou também o check-up e as assistências do Plus.</p></li>
      <li><strong>Preencha o cadastro</strong><p>Informe os dados da pessoa que vai usar os benefícios no site de contratação da Rede Samed.</p></li>
      <li><strong>Revise e conclua</strong><p>Confira o resumo da assinatura, os valores e as regras de uso antes de seguir para o pagamento.</p></li>
    </ol>
  </div></section>

  ${faq(homeFaq.map(([question,answer]) => [question,answer.replaceAll('{{plus}}',plusPrice)]),'Perguntas frequentes','Respostas sobre agendamento, rede, preços, coparticipação e contratação.')}
  ${close('Sua assinatura Rede Samed','Escolha a modalidade para você ou para quem você ama. A assinatura é feita diretamente com a Rede Samed.','Escolher minha assinatura')}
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
