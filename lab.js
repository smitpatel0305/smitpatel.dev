const topics={
build:{q:"What projects have you worked on?",a:"My résumé lists Peachtree Savings Club (Georgia Tech), Competitive Brand Analysis (PIM Brands), Twitter Data Analysis (Rutgers University), and the BuyMe Project (Rutgers University). My professional work also includes cross-platform KPI reporting automation at Best Nutritional's.",link:["View projects","#work"]},
experience:{q:"How do you turn data into insight?",a:"At PIM Brands, I prepared weekly and monthly KPI reports in Excel and analyzed competitive sales and market data in Unify. At Best Nutritional's, I automated cross-platform KPI reporting, reducing manual reporting effort by 40%, and used SQL and Power BI to analyze sales trends and support inventory and marketing decisions.",link:["See experience","#journey"]},
ai:{q:"How do you validate data?",a:"As a Data Labeling Analyst II on a Meta contract, I create, annotate, and validate coding, multilingual, and web navigation datasets supporting large language model data quality initiatives. I also develop and review labeling guidelines, implement approved workflow changes, and maintain knowledge repositories.",link:["View professional experience","#journey"]},
skills:{q:"What are your data engineering skills?",a:"My technical foundation includes SQL, Python and pandas, ETL/ELT, relational databases, database management, query optimization, Informatica, and Alteryx. My background in reporting automation and dataset validation is a practical foundation for data engineering and analytics roles.",link:["View technical toolkit","#toolkit"]},
education:{q:"What are you studying?",a:"I am pursuing a Master's in Analytics (Computational Data Analytics) at Georgia Tech, expected in 2027. I completed a Bachelor's in Computer Science at Rutgers University in 2024 and an Associate's in Computer Science at Middlesex County College in 2021.",link:["View education","#journey"]},
contact:{q:"How can we connect?",a:"You can reach me by email at smitnp05@gmail.com, or connect on LinkedIn. I am interested in data engineering and data analyst opportunities.",link:["Contact information","#contact"]}
};
const answer = document.getElementById('lab-answer');
const input = document.getElementById('lab-input');
const announcement = document.getElementById('lab-announcement');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let animation = 0;
let frame = 0;

function stopTyping() {
  animation++;
  cancelAnimationFrame(frame);
  announcement.textContent = '';
  answer.removeAttribute('aria-busy');
}

function selectTopic(topic) {
  document.querySelectorAll('.topic').forEach(button => {
    const active = button.dataset.topic === topic;
    button.classList.toggle('selected', active);
    button.setAttribute('aria-pressed', String(active));
  });
}

// Animate text without changing the prepared answer or calling an AI service.
function typeText(element, text, duration, run, done) {
  const characters = Array.from(text);
  if (reduceMotion.matches) {
    element.textContent = text;
    done();
    return;
  }
  element.classList.add('typing');
  let startTime;
  function tick(now) {
    if (run !== animation) return;
    startTime ??= now;
    const count = Math.min(characters.length, Math.max(1, Math.floor((now - startTime) / duration * characters.length)));
    element.textContent = characters.slice(0, count).join('');
    if (count < characters.length) {
      frame = requestAnimationFrame(tick);
    } else {
      element.classList.remove('typing');
      done();
    }
  }
  frame = requestAnimationFrame(tick);
}

function showAnswer(topic, question) {
  const data = topics[topic];
  if (!data) return;
  stopTyping();
  const run = animation;
  const query = question || data.q;
  selectTopic(topic);
  answer.replaceChildren();
  answer.setAttribute('aria-busy', 'true');

  const q = document.createElement('div');
  q.className = 'lab-question';
  const prompt = document.createElement('span');
  prompt.className = 'lab-prompt-symbol';
  prompt.textContent = '›';
  prompt.setAttribute('aria-hidden', 'true');
  const questionText = document.createElement('span');
  q.append(prompt, questionText);

  const response = document.createElement('div');
  response.className = 'lab-response';
  const mark = document.createElement('span');
  mark.className = 'answer-mark';
  mark.textContent = 'SP';
  mark.setAttribute('aria-hidden', 'true');
  const body = document.createElement('div');
  const title = document.createElement('h3');
  title.textContent = 'Smit’s portfolio';
  const p = document.createElement('p');
  p.className = 'lab-typed-answer';
  const l = document.createElement('a');
  l.className = 'lab-link';
  l.textContent = data.link[0];
  l.href = data.link[1];
  l.hidden = true;
  body.append(title, p, l);
  response.append(mark, body);
  answer.append(q);

  typeText(questionText, query, Math.min(550, Math.max(180, query.length * 11)), run, () => {
    if (run !== animation) return;
    answer.append(response);
    typeText(p, data.a, Math.min(2800, Math.max(650, data.a.length * 11)), run, () => {
      if (run !== animation) return;
      l.hidden = false;
      answer.removeAttribute('aria-busy');
      announcement.textContent = query + ' ' + data.a;
    });
  });
}
function chooseTopic(q){let t=q.toLowerCase();if(/peachtree|twitter|buyme|competitive brand|project/.test(t))return 'build';const patterns={contact:/contact|email|connect|linkedin|github|hire|reach/,education:/education|study|studying|school|university|degree|college|georgia|rutgers|graduate/,ai:/\bai\b|artificial intelligence|generative|model|llm|data quality|quality assurance|validat|labeling|\bqa\b/,skills:/skill|tool|sql|python|pandas|programming|language|tech stack|etl|elt|data engineer|database|pipeline|informatica|alteryx/,experience:/experience|work history|career|meta|pim|job|nutritional|reporting|achievement|analytics|data analyst|power bi|excel|kpi|business intelligence|dashboard/,build:/project|build|built|portfolio|case study|peachtree|twitter|buyme|competitive/};for(const [key,re] of Object.entries(patterns)){if(re.test(t))return key}return null}
document.querySelectorAll('.topic').forEach(b=>{b.classList.remove('selected');b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>showAnswer(b.dataset.topic))});
document.getElementById('lab-form').addEventListener('submit',e=>{e.preventDefault();const q=input.value.trim();if(!q)return;const topic=chooseTopic(q);if(topic){showAnswer(topic,q)}else{stopTyping();answer.replaceChildren();const h=document.createElement('h3');h.textContent='Try a portfolio topic';const p=document.createElement('p');p.textContent='I can answer prepared questions about projects, experience, data quality, engineering skills, education, or contact information. Select one of the topics to continue.';answer.append(h,p);announcement.textContent=h.textContent+' '+p.textContent;document.querySelectorAll('.topic').forEach(b=>{b.classList.remove('selected');b.setAttribute('aria-pressed','false')})}input.value=''});
document.getElementById('clear-lab').addEventListener('click',()=>{stopTyping();answer.replaceChildren();const h=document.createElement('h3');h.textContent='Ready for a new question.';const p=document.createElement('p');p.textContent='Choose a topic or type a question about my portfolio.';answer.append(h,p);announcement.textContent=h.textContent+' '+p.textContent;document.querySelectorAll('.topic').forEach(b=>{b.classList.remove('selected');b.setAttribute('aria-pressed','false')});input.value='';input.focus()});
const dialog=document.getElementById('command'),cmdInput=document.getElementById('command-input'),cmdLinks=[...document.querySelectorAll('#command-results a')];
function filterCommand(){let n=0;const term=cmdInput.value.trim().toLowerCase();cmdLinks.forEach(a=>{a.hidden=!a.textContent.toLowerCase().includes(term);if(!a.hidden)n++});document.getElementById('command-empty').hidden=!!n}
function openCommand(){if(!dialog.open){dialog.showModal();cmdInput.value='';filterCommand();cmdInput.focus()}}
document.querySelectorAll('[data-open-command]').forEach(b=>b.addEventListener('click',openCommand));document.getElementById('command-close').addEventListener('click',()=>dialog.close());cmdInput.addEventListener('input',filterCommand);cmdInput.addEventListener('keydown',e=>{if(e.key==='Enter'){const first=cmdLinks.find(a=>!a.hidden);if(first){e.preventDefault();first.click()}}});cmdLinks.forEach(a=>a.addEventListener('click',()=>dialog.close()));document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(dialog.open)dialog.close();else openCommand()}});dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
