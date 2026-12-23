const { benefits, planRows, homeFaq, internationalBenefits, internationalFaq, networkDirectory, examDirectory } = require('./samed-content.cjs');
const { cta, img, iconCards, heading, portrait, video, faq, specialties, close, documentFor } = require('./samed-layout.cjs');

function plans(plusPrice) {
  const options = [
    { id:'essencial', name:'Essencial', price:'29,90', style:'outline', summary:'Atendimento médico, psicologia e acesso à rede de consultas e exames.' },
    { id:'plus', name:'Plus', price:plusPrice, style:'primary', summary:'Os benefícios do Essencial, mais check-up anual e benefícios de assistência.' }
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

  function column({id,name,price,style,summary}) {
    return '<th scope="col" role="columnheader" aria-label="'+name+'" id="compare-'+id+'" class="compare-option compare-option--'+id+'">'+
      '<span class="compare-plan-name">'+name+'</span>'+(price ? '<strong class="compare-price">R$ '+price+'</strong><span class="compare-period">por mês, por pessoa</span>' : '<strong class="compare-price">Consulte o valor</strong>')+
      '<span class="compare-summary">'+summary+'</span>'+cta('Contratar o '+name,'planos',{plan:id,style})+'</th>';
  }

  return `
    <section class="section plans" id="planos"><div class="wrap">
      <div class="section-heading" data-reveal data-story>
        <h2 data-story-text>Compare o Essencial <em>e o Plus.</em></h2>
        <p class="intro story-intro">Os dois dão acesso ao cuidado físico e emocional. Confira o que cada um oferece e decida se os extras do Plus fazem sentido para você.</p>
      </div>
      <div class="table-frame"><table class="plan-compare" aria-label="Preços e benefícios por plano" role="table">
        <thead role="rowgroup"><tr role="row"><th class="compare-feature" scope="col" role="columnheader">Benefício</th>${options.map(column).join('')}</tr></thead>
        ${group('Benefícios nos dois planos',shared,'comum')}
        ${group('Benefícios adicionais do Plus',additional,'plus')}
      </table></div>
      <p class="note">Confira os valores vigentes, a coparticipação e as condições de cada serviço antes de assinar.</p>
    </div></section>`;
}

function cardsCarousel(cards,labelId) {
  const trackId = labelId + "-cartoes";
  return `<div class="cards-carousel" data-carousel>
    <div class="carousel-controls" data-carousel-controls hidden>
      <button type="button" data-carousel-previous aria-controls="${trackId}" aria-label="Cartão anterior"><span aria-hidden="true">←</span></button>
      <button type="button" data-carousel-next aria-controls="${trackId}" aria-label="Próximo cartão"><span aria-hidden="true">→</span></button>
    </div>
    <div class="carousel-track" id="${trackId}" data-carousel-track role="region" aria-labelledby="${labelId}" tabindex="0">
      ${cards.map(([file,title,copy,action]) => `<article class="carousel-card">
        ${img("home/"+file+".webp","","class=\"carousel-photo\" loading=\"lazy\" width=\"750\" height=\"750\"")}
        <div class="carousel-card-copy"><h3>${title}</h3><p>${copy}</p>${action || ""}</div>
      </article>`).join("")}
    </div>
  </div>`;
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
    <h3 id="partner-title">Redes e laboratórios parceiros</h3>
    <div class="partner-viewport" role="region" aria-labelledby="partner-title" aria-description="Pressione Enter ou Espaço para pausar ou retomar o movimento." tabindex="0">
      <div class="partner-track">
        <ul class="partner-list" role="list">${logos}</ul>
        <ul class="partner-list partner-list-copy" aria-hidden="true">${logos}</ul>
      </div>
    </div>
  </div>`;
}

function home(plusPrice) {
  const stories = [
    ['carteirinha', 'Quando a consulta fica para depois', 'Você precisa marcar uma consulta, mas adia porque ainda não sabe quanto vai custar ou onde pode ser atendido. Com a Samed, você pode consultar a rede e verificar o valor antes de marcar.'],
    ['Consultas_e_Exames', 'Quando o cuidado é para mais de uma pessoa', 'Se quer contratar para alguém da família, calcule a mensalidade por pessoa e verifique os serviços que cada um pretende usar.'],
    ['Telemedicina_24h_e_Especialistas', 'Quando você quer começar pelo essencial', 'Veja como agendar o cuidado que mais faz falta hoje. Se também quiser um check-up anual e benefícios de assistência, compare o que o Plus acrescenta.',
      '<a class="text-link" href="#planos" data-route>Comparar Essencial e Plus <span aria-hidden="true">↓</span></a>']
  ];
  const featured = [
    ['Consultas_e_Exames', 'Consultas e exames presenciais', 'Encontre clínicas e laboratórios na sua região. Informe o procedimento à unidade e confirme a coparticipação antes de marcar.'],
    ['Telemedicina_24h_e_Especialistas', 'Atendimento médico online', 'Acesse o plantão médico 24h ou consulte as especialidades disponíveis por agendamento.'],
    ['Cobertura_Nacional_e_Carencia_Zero', 'Rede de atendimento em todo o país', 'Se precisar de uma consulta ou exame em outra cidade, pesquise o serviço no diretório antes de se deslocar.'],
    ['Cobertura_Odontologica', 'Dentista e descontos em farmácias', 'Confira os procedimentos disponíveis e os descontos em medicamentos elegíveis nas farmácias participantes.']
  ];
  const additionalBenefits = benefits.filter(([file]) => !featured.some(([featuredFile]) => featuredFile === file));
  const body = `
  <section class="hero home-hero">
    <div class="wrap hero-grid">
      <div class="hero-copy">
        <p class="eyebrow"><i></i> Benefícios de saúde por assinatura</p>
        <h1>Consultas, exames e psicologia <em>em uma assinatura de saúde.</em></h1>
        <p class="hero-intro">Cuide de você e da sua família com plantão médico online 24h, atendimento psicológico agendado e acesso a consultas e exames na rede presencial, com coparticipação.</p>
        <p class="hero-price">A partir de <strong>R$ 29,90</strong> <span>/ mês por pessoa</span></p>
        <div class="hero-actions">${cta('Quero cuidar da minha saúde','hero')}<a class="text-link" href="#beneficios" data-route>Conhecer os benefícios <span aria-hidden="true">↓</span></a></div>
        <p class="note hero-kind">Assinatura de benefícios com condições próprias de uso.</p>
      </div>
      <div class="hero-visual home-visual"><div class="photo-field" aria-hidden="true"></div>${portrait('home','Imagem institucional da Rede Samed')}<div class="visual-label"><span class="live-dot" aria-hidden="true"></span><div><strong>Cuidado físico e emocional</strong><small>Rede Samed</small></div></div></div>
    </div>
    <div class="wrap quick-facts"><span>Psicologia com agendamento</span><span>Consultas e exames presenciais</span><span>Contratação online</span></div>
  </section>

  <section class="section network-section" id="rede" aria-labelledby="network-title"><div class="wrap">
    <div class="section-heading" data-reveal>
      <h2 id="network-title">Confira onde você pode ser atendido na sua cidade.</h2>
      <p class="intro">Pesquise pelo serviço que precisa e confirme com a unidade se o atendimento está disponível pela Rede Samed. A participação e os valores variam conforme o prestador e o procedimento.</p>
    </div>
    ${partnerMarquee()}
    <div class="network-actions">
      <a class="button button--outline" href="${networkDirectory}" target="_blank" rel="noopener">Buscar hospitais e clínicas <span aria-hidden="true">↗</span></a>
      <a class="button button--outline" href="${examDirectory}" target="_blank" rel="noopener">Buscar laboratórios e exames <span aria-hidden="true">↗</span></a>
    </div>
  </div></section>

  <section class="section home-story" id="historia" aria-labelledby="story-title"><div class="wrap">
    <div class="section-heading"><h2 id="story-title">Quando foi a última vez que você adiou uma consulta?</h2></div>
    ${cardsCarousel(stories,'story-title')}
  </div></section>

  <section class="section care-focus" id="telemedicina" aria-labelledby="care-title"><div class="wrap">
    <div class="section-heading" data-reveal data-story>
      <h2 id="care-title" data-story-text>Médicos online a qualquer hora. <em>Especialistas com agendamento.</em></h2>
      <p class="intro story-intro">O Essencial e o Plus dão acesso ao plantão médico online 24h e a consultas agendadas com especialistas. Confira a disponibilidade da especialidade que você procura.</p>
      ${specialties()}
    </div>
  </div></section>

  <section class="section mental-health" id="psicologia" aria-labelledby="mental-title"><div class="wrap care-focus-grid">
    <div class="section-heading" data-reveal data-story>
      <h2 id="mental-title" data-story-text>Cuidar da mente <em>também é cuidar da saúde.</em></h2>
      <p class="intro story-intro">Encontrar espaço para conversar com um profissional pode ser o primeiro passo para colocar o cuidado emocional na sua rotina. Psicologia e psiquiatria fazem parte do Essencial e do Plus, com agendamento.</p>
    </div>
    <div class="care-focus-card care-focus-emotional" data-reveal>
      <h3>Como se planejar para as sessões</h3>
      <p>Antes de assinar, confirme o formato, a disponibilidade, a frequência permitida e se existe cobrança por sessão. O plantão médico 24h segue regras próprias de atendimento.</p>
      <a class="text-link" href="#perguntas" data-route>Tirar dúvidas sobre psicologia <span aria-hidden="true">↓</span></a>
    </div>
  </div></section>

  <section class="section benefits" id="beneficios" aria-labelledby="benefits-title">
    <div class="wrap">
      <div class="section-heading" data-reveal data-story>
        <h2 id="benefits-title" data-story-text>Da consulta de rotina <em>ao exame que você precisa marcar.</em></h2>
        <p class="intro story-intro">Além do atendimento online, os dois planos oferecem opções presenciais. Veja os serviços e confirme as condições na sua cidade.</p>
        <a class="text-link benefits-jump" href="#planos" data-route>Ir direto à comparação dos planos <span aria-hidden="true">↓</span></a>
      </div>
      ${cardsCarousel(featured,'benefits-title')}
      <details class="benefit-details"><summary>Ver a lista completa de benefícios</summary><ul>
        ${[...featured,...additionalBenefits].map(([,title,copy]) => '<li><strong>'+title+'</strong><p>'+copy+'</p></li>').join('')}
      </ul></details>
    </div>
  </section>

${plans(plusPrice)}

  <section class="section credibility" aria-labelledby="credibility-title"><div class="wrap credibility-grid">
    <div class="section-heading" data-reveal>
      <h2 id="credibility-title">Você contrata diretamente com a Rede Samed.</h2>
      <p class="intro">Confira a empresa, o valor e as condições da assinatura no checkout antes de pagar.</p>
    </div>
    <div class="credibility-detail" data-reveal>
      <strong>Rede Samed Saúde Ltda.</strong><p>CNPJ 52.232.414/0001-40</p>
      <a class="text-link" href="https://start.redesamed.com.br/parceirodc#coberturas" target="_blank" rel="noopener" data-route>Conferir a oferta da Rede Samed <span aria-hidden="true">↗</span></a>
    </div>
  </div></section>

  ${video('home','Veja como acessar o atendimento','O vídeo mostra como usar os benefícios depois de ativar a assinatura.')}

  <section class="section decision" id="como-funciona" aria-labelledby="decision-title"><div class="wrap">
    <div class="section-heading" data-reveal><h2 id="decision-title">Como contratar em três passos</h2></div>
    <ol class="decision-grid">
      <li><strong>Escolha a modalidade</strong><p>Compare o Essencial e o Plus pelo atendimento que você mais pretende usar.</p></li>
      <li><strong>Preencha seu cadastro</strong><p>Abra a oferta escolhida na Rede Samed e confira seus dados e o valor por pessoa.</p></li>
      <li><strong>Revise as condições e conclua</strong><p>Leia o resumo, confira as regras de uso e cancelamento e siga para o pagamento.</p></li>
    </ol>
  </div></section>

  ${faq(homeFaq,'Tire suas dúvidas antes de assinar','Veja como usar os benefícios, consultar valores e conferir as condições da assinatura.')}
  ${close('Comece pelo cuidado que faz falta na sua rotina.','Escolha a assinatura para você ou para quem você quer cuidar. Confira o valor e as condições na Rede Samed antes de concluir.','Escolher minha assinatura')}
  <aside class="mobile-contract" data-mobile-contract aria-label="Contratar benefícios" hidden>
    <div><small>Mensalidade a partir de</small><strong>R$ 29,90 <span>/ pessoa</span></strong></div>
    ${cta('Escolher plano','mobile_fixo')}
  </aside>
`;
  return documentFor({page:'home',title:'Rede Samed | Benefícios de saúde física e emocional',description:'Compare Essencial e Plus da Rede Samed, a partir de R$ 29,90 por mês por pessoa. Veja como acessar psicologia, médicos online e consultas e exames presenciais.',body});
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
