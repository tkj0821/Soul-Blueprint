'use strict';
// 1. Question bank: each answer maps to one of the four archetypes.
const questions = [
  { category: 'Unexpected events', text: 'What do you do when your plans suddenly change?', choices: [ ['doer', 'Solve the problem right away.'], ['observer', 'Assess the causes and possible impact.'], ['guardian', 'Discuss the situation and help each other.'], ['explorer', 'Adapt at my own pace and explore alternatives.'] ] },
  { category: 'Teamwork', text: 'Your group project is falling behind. How do you respond?', choices: [ ['guardian', 'Check in with everyone and offer support.'], ['doer', 'Take the lead and set clear next steps.'], ['explorer', 'Suggest a new way to organize the work.'], ['observer', 'Identify what is causing the delay first.'] ] },
  { category: 'Social situations', text: 'You arrive at a gathering where you know very few people. What feels natural?', choices: [ ['explorer', 'Wander around and see where the evening takes me.'], ['guardian', 'Find someone who seems left out and say hello.'], ['observer', 'Observe the atmosphere before joining a conversation.'], ['doer', 'Introduce myself and start a conversation.'] ] },
  { category: 'Pressure', text: 'You have several deadlines coming up. What is your first step?', choices: [ ['observer', 'Review each task and carefully plan my time.'], ['explorer', 'Try a different routine to find what works.'], ['doer', 'Start the most urgent task immediately.'], ['guardian', 'Coordinate with others and ask for support if needed.'] ] },
  { category: 'Conflict', text: 'Two friends disagree about a decision. What would you usually do?', choices: [ ['doer', 'Suggest a practical solution.'], ['guardian', 'Help both friends feel heard.'], ['observer', 'Analyze why they disagree.'], ['explorer', 'Suggest a new approach.'] ] },
  { category: 'New challenges', text: 'You are asked to learn something completely unfamiliar. How do you begin?', choices: [ ['explorer', 'Try different methods.'], ['observer', 'Study the basics first.'], ['guardian', 'Learn with others.'], ['doer', 'Set a goal and take action.'] ] },
  { category: 'Free time', text: 'You unexpectedly have a whole afternoon free. What would you choose?', choices: [ ['guardian', 'Spend quality time with someone I care about.'], ['explorer', 'Visit a new place or try something different.'], ['doer', 'Finish something I have been meaning to do.'], ['observer', 'Enjoy a quiet activity and reflect on my thoughts.'] ] },
  { category: 'Decision-making', text: 'You have to make an important decision. What matters most to you?', choices: [ ['observer', 'Understanding the facts and possible consequences.'], ['doer', 'Taking a clear step toward my goal.'], ['explorer', 'Keeping my options open and being willing to adapt.'], ['guardian', 'Considering how the decision affects other people.'] ] }
];

const archetypes = {
  doer: { name: 'The Doer', symbol: '✦', description: 'You tend to respond with action. You prefer to solve problems directly, take initiative and turn ideas into practical steps.', traits: ['Proactive', 'Decisive', 'Goal-oriented'], advice: 'Give yourself time to consider other perspectives before making a fast decision.' },
  observer: { name: 'The Observer', symbol: '◉', description: 'You tend to respond by analyzing the situation. You value understanding, careful planning and thoughtful decisions.', traits: ['Analytical', 'Thoughtful', 'Observant'], advice: 'When you have enough information, try taking a small step rather than waiting for perfect certainty.' },
  guardian: { name: 'The Guardian', symbol: '♡', description: 'You tend to respond by supporting others. You value relationships, cooperation and making people feel understood.', traits: ['Supportive', 'Empathetic', 'Cooperative'], advice: 'Remember to make room for your own needs while taking care of others.' },
  explorer: { name: 'The Explorer', symbol: '◇', description: 'You tend to respond with flexibility and curiosity. You enjoy trying new approaches and finding possibilities when things change.', traits: ['Flexible', 'Curious', 'Open-minded'], advice: 'Try setting a small, clear goal to help turn your ideas and discoveries into action.' }
};

// 2. State: one stored answer per question. Scores are recalculated at the end,
// so going back and changing an answer never counts it twice.
let questionIndex = 0;
let selectedType = null;
let userAnswers = [];
const $ = id => document.getElementById(id);
const screens = ['home', 'quiz', 'result'];

function showScreen(name) {
  screens.forEach(id => { $(id).hidden = id !== name; });
  window.scrollTo(0, 0);
}

function resetQuiz() {
  questionIndex = 0;
  selectedType = null;
  userAnswers = Array(questions.length).fill(null);
  $('result-cards').replaceChildren();
  $('score-list').replaceChildren();
  $('copy-status').textContent = '';
  $('progress-bar').style.width = '0%';
  $('progress-track').setAttribute('aria-valuenow', '0');
}

function startQuiz() {
  resetQuiz();
  showScreen('quiz');
  renderQuestion();
}

// 3. DOM rendering and event listeners for the quiz interface.
function renderQuestion() {
  const q = questions[questionIndex];
  selectedType = userAnswers[questionIndex];
  $('question-count').textContent = `${String(questionIndex + 1).padStart(2, '0')} / ${String(questions.length).padStart(2, '0')}`;
  $('progress-bar').style.width = `${(questionIndex + 1) / questions.length * 100}%`;
  $('progress-track').setAttribute('aria-valuenow', String(questionIndex + 1));
  $('question-category').textContent = q.category;
  $('question-text').textContent = q.text;
  $('answers').replaceChildren();
  q.choices.forEach(([type, label], index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer';
    button.dataset.type = type;
    button.setAttribute('aria-pressed', String(type === selectedType));
    const letter = document.createElement('span');
    letter.className = 'answer-letter';
    letter.textContent = 'ABCD'[index];
    const text = document.createElement('span');
    text.className = 'answer-text';
    text.textContent = label;
    const check = document.createElement('span');
    check.className = 'answer-check';
    check.setAttribute('aria-hidden', 'true');
    check.textContent = '✓';
    button.append(letter, text, check);
    button.addEventListener('click', () => chooseAnswer(type));
    $('answers').append(button);
  });
  $('next-btn').disabled = selectedType === null;
  $('next-btn').innerHTML = questionIndex === questions.length - 1 ? 'View my result <span aria-hidden="true">→</span>' : 'Continue <span aria-hidden="true">→</span>';
  $('back-btn').textContent = questionIndex === 0 ? '← Home' : '← Previous';
  $('question-text').focus({preventScroll:true});
}

function chooseAnswer(type) {
  selectedType = type;
  userAnswers[questionIndex] = type;
  document.querySelectorAll('.answer').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.type === type));
  });
  $('next-btn').disabled = false;
}

function nextQuestion() {
  if (selectedType === null) return;
  if (questionIndex < questions.length - 1) {
    questionIndex++;
    renderQuestion();
  } else {
    showResult();
  }
}

// 4. Scoring: each answer adds one point. All highest-scoring types are kept.
function calculateScores(answers) {
  const scores = { doer: 0, observer: 0, guardian: 0, explorer: 0 };
  answers.forEach(type => { if (Object.hasOwn(scores, type)) scores[type] += 1; });
  const highest = Math.max(...Object.values(scores));
  const winners = Object.keys(scores).filter(type => scores[type] === highest);
  return { scores, winners };
}

function showResult() {
  if (userAnswers.some(answer => answer === null)) return;
  const { scores, winners } = calculateScores(userAnswers);
  showScreen('result');
  $('result-emblem').textContent = winners.length === 1 ? archetypes[winners[0]].symbol : '✧';
  $('result-label').textContent = winners.length === 1 ? 'YOUR ARCHETYPE' : 'YOUR SHARED ARCHETYPES';
  $('result-heading').textContent = winners.map(type => archetypes[type].name).join(' & ');
  $('result-intro').textContent = winners.length === 1 ? 'Your choices suggest the following response pattern.' : 'Your highest scores are tied. Your choices reflect a blend of these response patterns.';
  $('result-cards').replaceChildren();
  winners.forEach(type => {
    const a = archetypes[type];
    const card = document.createElement('article');
    card.className = 'result-card';
    const title = document.createElement('h3'); title.textContent = a.name;
    const desc = document.createElement('p'); desc.textContent = a.description;
    const traits = document.createElement('div'); traits.className = 'traits';
    a.traits.forEach(trait => { const el = document.createElement('span'); el.className = 'trait'; el.textContent = trait; traits.append(el); });
    const advice = document.createElement('p'); const label = document.createElement('strong'); label.textContent = 'A moment of reflection: '; advice.append(label, a.advice);
    card.append(createResultImage(type), title, desc, traits, advice);
    $('result-cards').append(card);
  });
  $('score-list').replaceChildren();
  Object.entries(scores).forEach(([type, score]) => {
    const row = document.createElement('div'); row.className = 'score-row';
    const label = document.createElement('span'); label.textContent = archetypes[type].name;
    const rail = document.createElement('div'); rail.className = 'score-rail'; rail.setAttribute('aria-hidden','true');
    const fill = document.createElement('div'); fill.className = 'score-fill'; fill.style.width = `${score / questions.length * 100}%`; rail.append(fill);
    const number = document.createElement('span'); number.className = 'score-number'; number.textContent = `${score}/8`;
    row.append(label, rail, number); $('score-list').append(row);
  });
  $('result-heading').focus({preventScroll:true});
}

async function copyResult() {
  const { scores, winners } = calculateScores(userAnswers);
  const names = winners.map(type => archetypes[type].name).join(' & ');
  const lines = [`My Soul Blueprint result: ${names}`];
  for (const [type, score] of Object.entries(scores)) {
    const percentage = score / questions.length * 100;
    lines.push(`${archetypes[type].name}: ${percentage}% (${score}/${questions.length})`);
  }
  lines.push('https://tkj0821.github.io/Soul-Blueprint/');

  const button = $('copy-result-btn');
  const status = $('copy-status');
  button.disabled = true;
  status.textContent = '';
  try {
    await navigator.clipboard.writeText(lines.join('\n'));
    if (!$('result').hidden) status.textContent = 'Copied!';
  } catch {
    if (!$('result').hidden) status.textContent = 'Could not copy your result. Please check your browser’s clipboard permissions and try again.';
  } finally {
    button.disabled = false;
  }
}

function goHome() {
  const hasAnswers = userAnswers.some(answer => answer !== null);
  if (!$('quiz').hidden && hasAnswers &&
      !window.confirm('Leave this quiz? Your current answers will be lost.')) {
    return;
  }
  resetQuiz();
  showScreen('home');
  $('home-title').focus({preventScroll:true});
}
$('start-btn').addEventListener('click', startQuiz);
$('next-btn').addEventListener('click', nextQuestion);
$('back-btn').addEventListener('click', () => {
  if (questionIndex === 0) goHome();
  else { questionIndex--; renderQuestion(); }
});
$('retake-btn').addEventListener('click', goHome);
$('brand').addEventListener('click', event => { event.preventDefault(); goHome(); });
$('copy-result-btn').addEventListener('click', copyResult);
