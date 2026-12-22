const { care, benefits, planRows, homeFaq, internationalBenefits, internationalFaq } = require('./samed-content.cjs');
const { cta, img, iconCards, heading, portrait, video, faq, specialties, close, documentFor } = require('./samed-layout.cjs');

function plans(plusPrice) {
  const options = [
    { id:'essencial', name:'Essencial', price:'29,90', style:'outline' },
    { id:'plus', name:'Plus', price:plusPrice, style:'primary' }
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

  function column({id,name,price,style}) {
    return '<th scope="col" role="columnheader" aria-label="'+name+'" id="compare-'+id+'" class="compare-option compare-option--'+id+'">'+
      '<span class="compare-plan-name">'+name+'</span>'+(price ? '<strong class="compare-price">R$ '+price+'</strong><span class="compare-period">por mês, por pessoa</span>' : '<strong class="compare-price">Consulte o valor</strong>')+
      cta('Assinar '+name,'planos',{plan:id,style})+'</th>';
  }

  return `
    <section class="section plans" id="planos"><div class="wrap">
      <div class="section-heading" data-reveal data-story>
        <h2 data-story-text>Compare <em>Essencial e Plus.</em></h2>
        <p class="intro story-intro">Veja o que os dois planos oferecem e quais benefícios o Plus acrescenta.</p>
      </div>
      <div class="table-frame"><table class="plan-compare" aria-label="Preços e benefícios por plano" role="table">
        <thead role="rowgroup"><tr role="row"><th class="compare-feature" scope="col" role="columnheader">Benefício</th>${options.map(column).join('')}</tr></thead>
        ${group('Benefícios nos dois planos',shared,'comum')}
        ${group('Benefícios adicionais do Plus',additional,'plus')}
      </table></div>
      <p class="note">Consulte os valores vigentes, a disponibilidade, a coparticipação e as condições de uso na oferta de contratação.</p>
    </div></section>`;
}

function home(plusPrice) {
  const body = `
  <section class="hero">
    <div class="wrap hero-grid">
      <div class="hero-copy">
        <p class="eyebrow"><i></i> Plano de benefícios para a saúde</p>
        <h1>Sua saúde merece <em>qualidade.</em></h1>
        <p class="hero-promise">Seu orçamento merece inteligência.</p>
        <p class="hero-intro">Conte com plantão médico online 24h e tenha mais opções de consultas e exames para cuidar de você e de quem você ama.</p>
        <p class="hero-price">A partir de <strong>R$ 29,90</strong> <span>/ mês por pessoa</span></p>
        <div class="hero-actions">${cta('Quero ser Samed','hero')}<a class="text-link" href="#historia" data-route>Ver como funciona <span aria-hidden="true">↓</span></a></div>
      </div>
      <div class="hero-visual home-visual"><div class="photo-field" aria-hidden="true"></div>${portrait('home','Médico da Rede Samed')}<div class="visual-label"><span class="live-dot" aria-hidden="true"></span><div><strong>Telemedicina 24h</strong><small>Plantão médico online</small></div></div></div>
    </div>
    <div class="wrap quick-facts"><span>Carência zero</span><span>Cobertura nacional</span><span>Todas as idades</span></div>
  </section>

  <section class="section home-story" id="historia" aria-label="Como os benefícios acompanham sua rotina" data-scroll-story>
    <div class="wrap story-frame">
      <div class="story-mobile-panel">
        <figure class="story-stage" aria-hidden="true">
          <div class="story-stage-images">
            ${img('home/carteirinha.webp','','class="story-layer story-layer--member" loading="lazy" width="740" height="740"')}
            ${img('home/Telemedicina_24h_e_Especialistas.webp','','class="story-layer" loading="lazy" width="750" height="750"')}
            ${img('home/Consultas_e_Exames.webp','','class="story-layer" loading="lazy" width="750" height="750"')}
          </div>
          <div class="story-meter"><span></span></div>
        </figure>
        <div class="story-steps">
          <article class="story-step">
            <h2 data-story-text>Mais opções de cuidado. <em>Mais liberdade para escolher.</em></h2>
            <p class="intro">Conte com uma mensalidade que você conhece de antemão e planeje com tranquilidade o que faz sentido para a sua rotina.</p>
          </article>
          <article class="story-step">
            <h2 data-story-text>Quando precisar, <em>fale com um médico.</em></h2>
            <p class="intro">O plantão online funciona 24 horas. Você também pode agendar consultas com especialistas conforme as condições da sua assinatura.</p>
          </article>
          <article class="story-step">
            <h2 data-story-text>O cuidado começa <em>sem carência.</em></h2>
            <p class="intro">Os benefícios podem ser usados após a ativação. Compare os planos e escolha os serviços que fazem sentido para você e sua família.</p>
            <a class="text-link" href="#planos" data-route>Comparar planos <span aria-hidden="true">↓</span></a>
          </article>
        </div>
      </div>
      <div class="story-mobile-track" aria-hidden="true"></div>
    </div>
  </section>

  <section class="section benefits" id="beneficios" aria-labelledby="benefits-title" data-scroll-story>
    <div class="wrap">
      <div class="section-heading" data-reveal data-story>
        <h2 id="benefits-title" data-story-text>Do plantão online ao <em>exame presencial.</em></h2>
        <p class="intro story-intro">Saiba com quais serviços você pode contar no dia a dia e quais benefícios fazem parte de cada plano.</p>
      </div>
      <div class="story-frame">
        <div class="story-mobile-panel">
          <figure class="story-stage" aria-hidden="true">
            <div class="story-stage-images">
              ${benefits.map(([file]) => img('home/'+file+'.webp','','class="story-layer" loading="lazy" width="750" height="750"')).join('')}
            </div>
            <div class="story-meter"><span></span></div>
          </figure>
          <div class="story-steps">
            ${benefits.map(([file,title,copy]) => '<article class="story-step">'+
              img('home/'+file+'.webp','','class="story-step-photo" loading="lazy" width="750" height="750"')+
              '<h3 data-story-text>'+title.replace(/(\S+(?:\s+\S+)?)$/u,'<em>$1</em>')+'</h3><p class="intro">'+copy+'</p></article>').join('')}
          </div>
        </div>
        <div class="story-mobile-track" aria-hidden="true"></div>
      </div>
    </div>
  </section>

  <section class="section telemedicine" id="telemedicina"><div class="wrap tele-grid" data-reveal data-story>
    <figure class="story-photo">${img('home/Telemedicina_24h_e_Especialistas.webp','Atendimento remoto por telemedicina','loading="lazy" width="750" height="750"')}</figure>
    <div><div class="section-heading">
      <p class="eyebrow">Telemedicina</p>
      <h2 data-story-text>Orientação médica <em>a qualquer hora.</em></h2>
      <p class="intro story-intro">Fale com um médico pelo plantão online 24h. Agende consultas com especialistas e atendimentos de psicologia, psiquiatria ou nutrição conforme as condições do seu plano.</p>
    </div>${specialties()}<p class="note">Exemplos de atendimento. Confira disponibilidade e regras de agendamento.</p>${cta('Quero ser Samed','telemedicina')}</div>
  </div></section>

  <section class="section how" id="como-funciona"><div class="wrap">
    <div class="section-heading" data-reveal data-story>
      <h2 data-story-text>Sem carência. <em>Para todas as idades.</em></h2>
      <p class="intro story-intro">Conte com os benefícios após a ativação da assinatura, conforme as condições de cada serviço.</p>
    </div>
    ${iconCards('home',care)}</div></section>

${plans(plusPrice)}
  ${video('home','Veja como usar seus benefícios','Saiba como acessar os atendimentos disponíveis na sua assinatura.')}
  ${faq(homeFaq)}
  ${close('Faça uma escolha inteligente para a sua saúde.','A partir de R$ 29,90 por mês por pessoa, com plantão médico online 24h e benefícios para consultas e exames conforme o plano.','Quero ser Samed')}
  `;
  return documentFor({page:'home',title:'Rede Samed | Planos de benefícios para a saúde',description:'Cuide da sua saúde com plantão médico online 24h, consultas e exames na rede de benefícios. Compare os planos da Rede Samed, a partir de R$ 29,90 por mês.',body});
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