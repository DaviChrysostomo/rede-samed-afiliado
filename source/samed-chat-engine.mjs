const knownPlans = ['essencial','plus'];

export function normalize(text) {
  return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'')
    .replace(/[^a-z0-9]+/g,' ').trim();
}

function closeSpelling(word, target) {
  if (word === target) return true;
  const length = target.length;
  if (length < 5 && target !== 'plus') return false;
  const limit = length >= 10 ? 2 : 1;
  if (Math.abs(word.length - length) > limit) return false;

  let previous = Array.from({length:length+1},(_,index)=>index);
  let beforePrevious = previous;
  for (let i=1;i<=word.length;i++) {
    const row = [i];
    for (let j=1;j<=length;j++) {
      row[j] = Math.min(row[j-1]+1,previous[j]+1,previous[j-1]+Number(word[i-1]!==target[j-1]));
      if (i>1 && j>1 && word[i-1]===target[j-2] && word[i-2]===target[j-1]) {
        row[j] = Math.min(row[j],beforePrevious[j-2]+1);
      }
    }
    beforePrevious = previous;
    previous = row;
  }
  return previous[length] <= limit;
}

function matchTerms(words, terms, intent, allowTypos=true) {
  const results = [];
  for (const term of terms) {
    for (let start=0;start<=words.length-term.length;start++) {
      let typos = 0;
      for (let index=0;index<term.length;index++) {
        if (words[start+index] === term[index]) continue;
        typos += allowTypos && closeSpelling(words[start+index],term[index]) ? 1 : 2;
        if (typos > 1) break;
      }
      if (typos <= 1) {
        results.push({intent,start,end:start+term.length,score:(typos ? 2 : 5)+term.length,term:term.join(' ')});
      }
    }
  }
  return results;
}

export function createMatcher(knowledge) {
  const entries = knowledge.topics.map(topic => ({
    ...topic,
    terms:topic.keywords.map(word=>normalize(word).split(' ')),
    hints:(topic.related || []).map(word=>normalize(word).split(' '))
  }));

  return function match(question, context={}) {
    const text = normalize(question);
    const words = text.split(' ');
    const plans = knownPlans.filter(plan=>words.some(word=>closeSpelling(word,plan) &&
      (word === plan || (plan === 'plus' && /^plu[a-z]$/.test(word)) || (plan==='essencial' && /^es[se][a-z]+l$/.test(word)))));
    const matches = entries.flatMap(({id,terms,directOnly})=>matchTerms(words,terms,id,!directOnly));
    matches.sort((a,b)=>b.score-a.score || a.start-b.start);
    const safetyTopic = entries.find(topic=>topic.exclusive && matches.some(match=>match.intent===topic.id));
    if (safetyTopic) return {intents:[safetyTopic.id],plans:[],plan:null,related:[]};

    const selected = [];
    for (const hit of matches) {
      if (selected.length === 4) break;
      const collides = selected.some(other=>other.intent === hit.intent || (other.start < hit.end && hit.start < other.end));
      if (!collides) selected.push(hit);
    }
    let intents = selected.sort((a,b)=>a.start-b.start).map(hit=>hit.intent);
    const chosenPlan = plans.length === 1 ? plans[0] : null;
    const planOnly = selected.find(hit=>hit.intent==='planos' && knownPlans.includes(hit.term));
    if (planOnly && intents.length > 1) {
      intents = intents.filter(id=>id!=='planos');
    }
    const followUp = context.intents?.find(id=>['precos','psicologia','especialidades','consultas'].includes(id));
    if (chosenPlan && intents.length===1 && intents[0]==='planos' && followUp &&
        /^(?:(?:e|o|a|do|da|no|na|sobre|plano) )*(?:plus|pluz|essencial)$/.test(text)) {
      intents = [followUp];
    }

    const related = intents.length ? [] : entries.filter(topic=>!topic.exclusive && !topic.directOnly && (
      matchTerms(words,topic.hints,topic.id).length ||
      words.some(word=>word.length>=4 && topic.terms.some(term=>term.some(part=>part.startsWith(word))))))
      .slice(0,3).map(topic=>topic.id);

    const plan = chosenPlan || (plans.length===0 && intents.includes('precos') ? context.plan : null);
    return {intents,plans,plan:plan || null,related};
  };
}
