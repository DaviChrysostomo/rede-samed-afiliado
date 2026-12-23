import { createMatcher } from './chat-engine.js';

const storageKey = 'samed-assistente-v1';
const sessionLimit = 20;
const validPlans = new Set(['essencial','plus']);

export function createChat(root,{track,campaignUrl,links}) {
  const launcher = root.querySelector('[data-chat-launcher]');
  const panel = root.querySelector('#samed-chat-window');
  const title = panel.querySelector('#samed-chat-title');
  const log = panel.querySelector('[data-chat-log]');
  const form = panel.querySelector('form');
  const input = form.querySelector('input');
  const send = form.querySelector('button');
  const status = panel.querySelector('[data-chat-status]');
  const suggestionsBox = panel.querySelector('[data-chat-suggestions]');
  const actions = {
    assinar:{label:'Escolher minha assinatura',href:links.assinatura,action:'assinatura',event:'chat_signature_click'},
    afiliar:{label:'Cadastrar como afiliado',href:links.afiliado,action:'afiliado',event:'chat_affiliate_click'},
    diretorio:{label:'Buscar hospitais e clínicas',href:'https://clientes.redesamed.com.br/telemedicina/consultas/publico'},
    exames:{label:'Buscar laboratórios e exames',href:'https://clientes.redesamed.com.br/telemedicina/exames/publico'},
    cliente:{label:'Abrir a área do cliente',href:'https://clientes.redesamed.com.br/'},
    internacional:{label:'Ver cobertura internacional',href:'./internacional',campaign:true},
    planos:{label:'Comparar os planos',href:'./#planos',campaign:true},
    psicologia:{label:'Ver como funciona o atendimento psicológico',href:'./#psicologia',campaign:true},
    telemedicina:{label:'Conhecer a telemedicina',href:'./#telemedicina',campaign:true},
    beneficios:{label:'Ver os benefícios',href:'./#beneficios',campaign:true},
    faq:{label:'Ver perguntas frequentes',href:'./#perguntas',campaign:true}
  };

  let knowledge;
  let topics;
  let match;
  let pending = false;
  let turns = [];

  function message(container, type, text) {
    const element = document.createElement('p');
    element.className = 'samed-chat-message samed-chat-message--'+type;
    element.textContent = text;
    container.append(element);
  }

  function cleanTurn(turn) {
    if (!turn || !Array.isArray(turn.intents) || !Array.isArray(turn.related)) return null;
    return {
      intents:[...new Set(turn.intents.filter(id=>topics.has(id)))].slice(0,4),
      related:[...new Set(turn.related.filter(id=>topics.has(id) && !topics.get(id).exclusive))].slice(0,3),
      plan:validPlans.has(turn.plan) ? turn.plan : null
    };
  }

  function restore() {
    try {
      const saved = JSON.parse(sessionStorage.getItem(storageKey));
      if (Array.isArray(saved)) turns = saved.slice(-sessionLimit).map(cleanTurn).filter(Boolean);
    } catch {
      turns = [];
    }
  }

  function store() {
    try { sessionStorage.setItem(storageKey,JSON.stringify(turns)); } catch {}
  }

  function renderTurn(turn) {
    const container = document.createElement('div');
    container.className = 'samed-chat-turn';
    const entries = turn.intents.map(id=>topics.get(id));
    const labels = entries.map(entry=>entry.label);
    message(container,'question',labels.length ? labels.join(' · ') : 'Outra dúvida');
    if (!entries.length) {
      message(container,'answer',turn.related.length ? knowledge.partial : knowledge.fallback);
    }
    for (const entry of entries) {
      message(container,'answer',entry.planResponses?.[turn.plan] || entry.response);
    }
    const linksOffered = [...new Set(entries.flatMap(entry=>entry.actions || []))];
    for (const id of linksOffered) {
      if (!Object.hasOwn(actions,id)) continue;
      const action = actions[id];
      const selectedPlan = id === 'assinar' && window.samedPage === 'home' ? links.planos?.[turn.plan] : '';
      const link = document.createElement('a');
      link.className = action.action ? 'button button--primary samed-chat-link' : 'samed-chat-text-link';
      link.textContent = selectedPlan ? 'Contratar '+(turn.plan === 'plus' ? 'o Plus' : 'o Essencial') : action.label;
      link.href = action.campaign || action.action
        ? campaignUrl(new URL(selectedPlan || action.href,import.meta.url))
        : action.href;
      if (id === 'assinar' && window.samedPage === 'home' && !selectedPlan) {
        link.dataset.ctaNavigation = 'assistente';
        link.addEventListener('click',()=>close(true));
      } else if (action.action) {
        link.dataset.chatAction = action.action;
        link.addEventListener('click',() => {
          track(action.event,turn.plan && action.action==='assinatura' ? {plan:turn.plan} : {});
        });
      }
      container.append(link);
    }
    log.append(container);
  }

  function renderSuggestions(turn) {
    let ids = knowledge.starter;
    if (turn) {
      ids = turn.intents.length
        ? [...new Set(turn.intents.flatMap(id=>topics.get(id).suggestions))].filter(id=>!turn.intents.includes(id)).slice(0,5)
        : (turn.related.length ? turn.related : knowledge.common);
    }
    suggestionsBox.replaceChildren();
    for (const id of ids) {
      const topic = topics.get(id);
      if (!topic || topic.exclusive || topic.directOnly) continue;
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.chatSuggestion = id;
      button.textContent = topic.label;
      button.disabled = pending;
      suggestionsBox.append(button);
    }
  }

  function setPending(value,text='') {
    pending = value;
    status.textContent = text;
    input.disabled = !knowledge;
    input.readOnly = value;
    send.disabled = value || !knowledge;
    for (const button of suggestionsBox.querySelectorAll('button')) button.disabled = value;
  }

  function ensureKnowledge() {
    if (knowledge || pending) return;
    setPending(true,'Carregando respostas…');
    fetch(new URL('./chat-knowledge.json',import.meta.url),{credentials:'omit'})
      .then(response=>{
        if (!response.ok) throw new Error('Base indisponível');
        return response.json();
      })
      .then(data=>{
        const engine = createMatcher(data);
        topics = new Map(data.topics.map(topic=>[topic.id,topic]));
        knowledge = data;
        match = engine;
        restore();
        message(log,'answer',knowledge.greeting);
        for (const turn of turns) renderTurn(turn);
        setPending(false);
        renderSuggestions(turns.at(-1));
        log.scrollTop = log.scrollHeight;
      })
      .catch(()=>{
        setPending(false,'As respostas não carregaram. Tente novamente.');
        const retry = document.createElement('button');
        retry.type = 'button';
        retry.textContent = 'Tentar novamente';
        retry.addEventListener('click',ensureKnowledge,{once:true});
        suggestionsBox.replaceChildren(retry);
      });
  }

  function answer(result,source) {
    const turn = cleanTurn(result);
    const medical = turn.intents.some(id=>topics.get(id).exclusive);
    track('chat_question',{source});
    if (!turn.intents.length || medical) {
      track('chat_fallback',turn.related.length && !medical ? {partial:true} : {});
    } else {
      for (const intent of turn.intents) track('chat_intent_detected',{intent});
      for (const plan of result.plans) track('chat_plan_interest',{plan});
    }
    setPending(true,'Consultando respostas…');
    window.setTimeout(()=>{
      renderTurn(turn);
      if (!medical) {
        turns.push(turn);
        turns = turns.slice(-sessionLimit);
        store();
      }
      setPending(false);
      renderSuggestions(turn);
      log.scrollTop = log.scrollHeight;
    },180);
  }

  form.addEventListener('submit',event=>{
    event.preventDefault();
    const question = input.value.trim();
    if (!question || pending || !match) return;
    input.value = '';
    answer(match(question,turns.at(-1)), 'typed');
  });
  suggestionsBox.addEventListener('click',event=>{
    const suggestion = event.target.closest('[data-chat-suggestion]');
    const id = suggestion?.dataset.chatSuggestion;
    if (!id || pending || !topics.has(id)) return;
    track('chat_suggestion_click',{intent:id});
    answer({intents:[id],related:[],plans:[],plan:null},'suggestion');
  });

  function moveFocusOnOpen() {
    title.focus({preventScroll:true});
  }

  function close(minimized) {
    panel.hidden = true;
    if (minimized) root.dataset.chatMinimized = '';
    else delete root.dataset.chatMinimized;
    launcher.setAttribute('aria-expanded','false');
    launcher.setAttribute('aria-label',minimized ? 'Retomar conversa com Samed Assistente' : 'Abrir Samed Assistente');
    launcher.focus({preventScroll:true});
  }

  panel.querySelector('[data-chat-minimize]').addEventListener('click',()=>close(true));
  panel.querySelector('[data-chat-close]').addEventListener('click',()=>close(false));
  panel.addEventListener('keydown',event=>{
    if (event.key !== 'Escape') return;
    event.stopPropagation();
    close(false);
  });

  return {
    open() {
      if (!panel.hidden) return;
      panel.hidden = false;
      delete root.dataset.chatMinimized;
      launcher.setAttribute('aria-expanded','true');
      track('chat_open');
      ensureKnowledge();
      moveFocusOnOpen();
    }
  };
}
