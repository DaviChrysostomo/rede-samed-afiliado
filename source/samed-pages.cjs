const { care, benefits, planRows, homeFaq, internationalBenefits, internationalFaq, networkDirectory } = require('./samed-content.cjs');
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
      cta('Contratar '+name,'planos',{plan:id,style})+'</th>';
  }

  return `
    <section class="section plans" id="planos"><div class="wrap">
      <div class="section-heading" data-reveal data-story>
        <h2 data-story-text>Escolha o que faz sentido <em>para a sua rotina.</em></h2>
        <p class="intro story-intro">Psicologia, psiquiatria, especialidades médicas e opções de consultas e exames fazem parte da oferta dos dois planos. O Plus acrescenta benefícios específicos de prevenção e assistência.</p>
      </div>
      <div class="table-frame"><table class="plan-compare" aria-label="Preços e benefícios por plano" role="table">
        <thead role="rowgroup"><tr role="row"><th class="compare-feature" scope="col" role="columnheader">Benefício</th>${options.map(column).join('')}</tr></thead>
        ${group('Benefícios nos dois planos',shared,'comum')}
        ${group('Benefícios adicionais do Plus',additional,'plus')}
      </table></div>
      <p class="note">Confira os valores vigentes, a coparticipação e as condições de cada serviço antes de assinar.</p>
    </div></section>`;
}

function home(plusPrice) {
  const featured = [
    ['Telemedicina_24h_e_Especialistas', 'Apoio para o cuidado emocional', 'Psicologia e psiquiatria constam na oferta dos dois planos. Confirme como agendar e quais condições se aplicam.'],
    ['Consultas_e_Exames', 'Consultas e exames presenciais', 'Procure unidades na sua região e confirme o serviço e a coparticipação antes de marcar.'],
    ['Cobertura_Nacional_e_Carencia_Zero', 'Atendimento médico na rotina', 'Use o plantão médico online 24h ou consulte a disponibilidade de especialidades agendadas.'],
    ['Cobertura_Odontologica', 'Outras opções para cuidar da saúde', 'Confira os procedimentos odontológicos, os descontos em farmácias e as opções de bem-estar da sua modalidade.']
  ];
  const additionalBenefits = benefits.filter(([file]) => !featured.some(([featuredFile]) => featuredFile === file));
  const body = `
  <section class="hero home-hero">
    <div class="wrap hero-grid">
      <div class="hero-copy">
        <p class="eyebrow"><i></i> Benefícios de saúde por assinatura</p>
        <h1>Cuidar da sua saúde <em>não deveria pesar no bolso.</em></h1>
        <p class="hero-intro">Acesse atendimento médico, psicológico e opções de consultas e exames para cuidar de você e de quem você ama, conforme a modalidade contratada.</p>
        <p class="hero-price">A partir de <strong>R$ 29,90</strong> <span>/ mês por pessoa</span></p>
        <div class="hero-actions">${cta('Ver opções para contratar','hero')}<a class="text-link" href="#planos" data-route>Comparar planos <span aria-hidden="true">↓</span></a></div>
        <p class="note hero-kind">Assinatura de benefícios, distinta de um plano de saúde convencional.</p>
      </div>
      <div class="hero-visual home-visual"><div class="photo-field" aria-hidden="true"></div>${portrait('home','Imagem institucional da Rede Samed')}<div class="visual-label"><span class="live-dot" aria-hidden="true"></span><div><strong>Cuidado físico e emocional</strong><small>Atendimento conforme a modalidade</small></div></div></div>
    </div>
    <div class="wrap quick-facts"><span>Psicologia com agendamento</span><span>Rede nacional de benefícios</span><span>Contratação online</span></div>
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
            <h2 data-story-text>O custo de cuidar <em>não precisa ser uma surpresa.</em></h2>
            <p class="intro">Entre o valor de uma consulta particular e a dificuldade de encontrar um profissional, é fácil deixar o cuidado para depois. Ter um próximo passo claro ajuda a se planejar.</p>
          </article>
          <article class="story-step">
            <h2 data-story-text>Saúde física e emocional <em>na mesma rotina.</em></h2>
            <p class="intro">Na Rede Samed, uma assinatura dá acesso a benefícios médicos, atendimento psicológico agendado e opções presenciais na rede, conforme a modalidade escolhida.</p>
          </article>
          <article class="story-step">
            <h2 data-story-text>Planeje o cuidado <em>de quem importa.</em></h2>
            <p class="intro">Escolha o que faz sentido para você e confira o custo por pessoa se quiser contratar para familiares. A oferta tem carência zero após a ativação, observadas as regras de cada serviço.</p>
            <a class="text-link" href="#beneficios" data-route>Ver benefícios de cada atendimento <span aria-hidden="true">↓</span></a>
          </article>
        </div>
      </div>
      <div class="story-mobile-track" aria-hidden="true"></div>
    </div>
  </section>

  <section class="section care-focus" id="telemedicina" aria-labelledby="care-title"><div class="wrap">
    <div class="section-heading" data-reveal>
      <h2 id="care-title">O cuidado vai além da consulta médica.</h2>
      <p class="intro">Encontre o tipo de atendimento que faz sentido para a sua rotina e saiba como acessá-lo.</p>
    </div>
    <div class="care-focus-grid">
      <article class="care-focus-card care-focus-emotional" id="psicologia" data-reveal>
        ${img('internacional/Atendimento_Psicologico.svg','','width="58" height="58" loading="lazy"')}
        <h3>Psicologia e psiquiatria com agendamento</h3>
        <p>Reserve espaço para o cuidado emocional. As duas especialidades constam na oferta do Essencial e do Plus. Confira formato, horários e condições de cada atendimento.</p>
      </article>
      <article class="care-focus-card" data-reveal>
        ${img('home/Marcacao_Facil_Telefone.svg','','width="58" height="58" loading="lazy"')}
        <h3>Atendimento médico online e presencial</h3>
        <p>Conte com plantão médico online 24h e consulte as especialidades agendadas. Para consultas e exames presenciais, confira os prestadores e os valores de coparticipação.</p>
        ${specialties()}
      </article>
    </div>
  </div></section>

  <section class="section benefits" id="beneficios" aria-labelledby="benefits-title" data-scroll-story>
    <div class="wrap">
      <div class="section-heading" data-reveal data-story>
        <h2 id="benefits-title" data-story-text>Veja onde a assinatura <em>ajuda no dia a dia.</em></h2>
        <p class="intro story-intro">Do atendimento psicológico aos exames na sua região, conheça as opções que você pode consultar antes de contratar.</p>
        <a class="text-link benefits-jump" href="#planos" data-route>Ir direto à comparação dos planos <span aria-hidden="true">↓</span></a>
      </div>
      <div class="story-frame">
        <div class="story-mobile-panel">
          <figure class="story-stage" aria-hidden="true">
            <div class="story-stage-images">
              ${featured.map(([file]) => img('home/'+file+'.webp','','class="story-layer" loading="lazy" width="750" height="750"')).join('')}
            </div>
            <div class="story-meter"><span></span></div>
          </figure>
          <div class="story-steps">
            ${featured.map(([file,title,copy]) => '<article class="story-step">'+
              img('home/'+file+'.webp','','class="story-step-photo" loading="lazy" width="750" height="750"')+
              '<h3 data-story-text>'+title.replace(/(\S+(?:\s+\S+)?)$/u,'<em>$1</em>')+'</h3><p class="intro">'+copy+'</p></article>').join('')}
          </div>
        </div>
        <div class="story-mobile-track" aria-hidden="true"></div>
      </div>
      <details class="benefit-details"><summary>Ver a lista completa de benefícios</summary><ul>
        ${[...featured,...additionalBenefits].map(([,title,copy]) => '<li><strong>'+title+'</strong><p>'+copy+'</p></li>').join('')}
      </ul></details>
    </div>
  </section>

  <section class="section how" id="como-funciona"><div class="wrap">
    <div class="section-heading" data-reveal data-story>
      <h2 data-story-text>Confira a rede <em>antes de decidir.</em></h2>
      <p class="intro story-intro">A rede tem alcance nacional. Busque clínicas, laboratórios e outros prestadores da sua região e confirme com a unidade se o serviço que você precisa está disponível.</p>
    </div>
    ${iconCards('home',care)}
    <a class="button button--outline network-link" href="${networkDirectory}" target="_blank" rel="noopener">Consultar a rede de atendimento <span aria-hidden="true">↗</span></a>
  </div></section>

  <section class="section value-section" aria-labelledby="value-title"><div class="wrap">
    <div class="section-heading" data-reveal>
      <h2 id="value-title">Separe o custo mensal do custo de cada atendimento.</h2>
      <p class="intro">Compare a assinatura com o que você costuma pagar por atendimentos particulares, considerando os serviços que realmente pretende usar.</p>
    </div>
    <div class="value-grid">
      <article class="value-card"><h3>O valor da assinatura</h3><p>O Essencial parte de <strong>R$ 29,90 por mês, por pessoa</strong>. A mensalidade dá acesso aos benefícios da modalidade.</p></article>
      <article class="value-card"><h3>O valor na hora de usar</h3><p>Consultas e exames presenciais têm coparticipação conforme as condições do serviço. Confirme quanto vai pagar com o prestador antes de marcar.</p></article>
    </div>
  </div></section>

${plans(plusPrice)}

  <section class="section credibility" aria-labelledby="credibility-title"><div class="wrap credibility-grid">
    <div class="section-heading" data-reveal>
      <h2 id="credibility-title">Saiba com quem você está contratando.</h2>
      <p class="intro">O cadastro, a revisão dos valores e o pagamento acontecem no ambiente de contratação da Rede Samed.</p>
    </div>
    <div class="credibility-detail" data-reveal>
      <strong>Rede Samed Saúde Ltda.</strong><p>CNPJ 52.232.414/0001-40</p>
      <a class="text-link" href="https://m2n.com.br/clientes/samed/" target="_blank" rel="noopener">Conheça a operação de contratação e atendimento <span aria-hidden="true">↗</span></a>
    </div>
  </div></section>

  ${video('home','Veja como acessar o atendimento','O vídeo mostra como usar os benefícios depois de ativar a assinatura.')}

  <section class="section decision" aria-labelledby="decision-title"><div class="wrap">
    <div class="section-heading" data-reveal><h2 id="decision-title">Confira três pontos antes de assinar.</h2></div>
    <ol class="decision-grid">
      <li><strong>O atendimento que você quer usar</strong><p>Confira a modalidade e como funciona o agendamento do serviço.</p></li>
      <li><strong>As opções perto de você</strong><p>Consulte a rede e confirme com o prestador o procedimento e o valor.</p></li>
      <li><strong>O valor para cada pessoa</strong><p>Revise o total mensal no checkout, especialmente se a assinatura for para mais de uma pessoa.</p></li>
    </ol>
  </div></section>

  ${faq(homeFaq,'O que você precisa saber antes de contratar','Tire dúvidas sobre psicologia, atendimento, valores, rede e contratação.')}
  ${close('Dê o próximo passo para cuidar da saúde.','Escolha a modalidade, confira os benefícios que você pretende usar e conclua a assinatura no ambiente da Rede Samed.','Escolher meu plano e contratar')}
  <aside class="mobile-contract" data-mobile-contract aria-label="Contratar benefícios" hidden>
    <div><small>Mensalidade a partir de</small><strong>R$ 29,90 <span>/ pessoa</span></strong></div>
    ${cta('Contratar','mobile_fixo')}
  </aside>
`;
  return documentFor({page:'home',title:'Rede Samed | Benefícios de saúde física e emocional',description:'Compare as assinaturas da Rede Samed, a partir de R$ 29,90 por mês por pessoa. Confira atendimento médico, psicológico e opções de consultas e exames.',body});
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
