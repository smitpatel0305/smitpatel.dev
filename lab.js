const topics={
  "build": {
    "q": "What projects have you worked on?",
    "a": "At Rutgers, I worked on BuyMe, an online auction service using Java, JDBC and MySQL, and on Twitter Data Analysis. At Georgia Tech, my Peachtree Savings Club team project uses Python, Flask and MySQL. I also worked on Competitive Brand Analysis during my internship at PIM Brands.",
    "link": [
      "View projects",
      "#work"
    ]
  },
  "experience": {
    "q": "What experience do you have with analytics?",
    "a": "At Best Nutritional's, I automated cross-platform KPI reports and reduced manual reporting effort by 40%. I used SQL and Power BI to analyze sales and support inventory and marketing decisions. At PIM Brands, I prepared Excel reports and analyzed competitive sales data in Unify.",
    "link": [
      "View reporting case study",
      "reporting.html"
    ]
  },
  "ai": {
    "q": "How do you approach data quality?",
    "a": "In my Meta contract role, I create and review coding, multilingual and web-navigation datasets. I check records against labeling guidelines, develop and review documentation, and implement approved workflow changes.",
    "link": [
      "View data quality experience",
      "experience.html#quality"
    ]
  },
  "skills": {
    "q": "What tools and technologies do you use?",
    "a": "I've used SQL, Power BI, Excel and Unify for reporting and business analysis. My technical background also includes Python, pandas, MySQL, relational database design, ETL/ELT, Informatica and Alteryx.",
    "link": [
      "View technical skills",
      "#toolkit"
    ]
  },
  "approach": {
    "q": "How would you handle messy data?",
    "a": "I'd first check for missing values, duplicate records, incorrect data types and inconsistent formats. After making the necessary changes, I'd compare the results against the original data and document what changed. Then I'd calculate the metrics needed.",
    "link": [
      "Try the data cleaning demo",
      "#data-demo"
    ]
  },
  "education": {
    "q": "What is your educational background?",
    "a": "I earned an associate's degree in Computer Science from Middlesex County College in 2021 and a bachelor's degree in Computer Science from Rutgers University in 2024. I'm currently pursuing a master's in Analytics at Georgia Tech with a focus on Computational Data Analytics, expected in 2027.",
    "link": [
      "View education",
      "#journey"
    ]
  },
  "contact": {
    "q": "What are your career interests?",
    "a": "I'm open to opportunities in data engineering, data analytics, business intelligence and related fields, especially work involving SQL, data transformation, reporting automation or data quality. You can reach me by email or LinkedIn.",
    "link": [
      "Contact me",
      "#contact"
    ]
  },
  "fun": {
    "q": "Tell me a data joke.",
    "a": "A SQL query walks into a bar, sees two tables and asks: “May I JOIN you?”",
    "link": [
      "Try the data cleaning demo",
      "#data-demo"
    ]
  }
};
const answer=document.getElementById('lab-answer'),input=document.getElementById('lab-input'),announcement=document.getElementById('lab-announcement');
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
let animation=0,frame=0;
function cancelTyping(){animation++;cancelAnimationFrame(frame);answer.removeAttribute('aria-busy');announcement.textContent=''}
function makeLine(cls,value){const p=document.createElement('p');p.className=cls;p.textContent=value;return p}
function selectTopic(topic){document.querySelectorAll('.topic').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.topic===topic)))}
function showAnswer(topic,query){cancelTyping();selectTopic(topic);const item=topics[topic],token=animation;const prompt=makeLine('terminal-question','$ '+(query||item.q)),response=makeLine('terminal-response','');answer.replaceChildren(makeLine('terminal-intro','smit@portfolio:~'),prompt,response);const link=document.createElement('a');link.className='terminal-answer-link';link.href=item.link[1];link.textContent=item.link[0]+' ↗';const finish=()=>{answer.removeAttribute('aria-busy');response.textContent=item.a;answer.append(link);announcement.textContent=item.a};if(reduceMotion.matches){finish();return}answer.setAttribute('aria-busy','true');const start=performance.now();function type(now){if(token!==animation)return;const n=Math.min(item.a.length,Math.max(1,Math.floor((now-start)/7)));response.textContent=item.a.slice(0,n);if(n===item.a.length)finish();else frame=requestAnimationFrame(type)}frame=requestAnimationFrame(type)}
function chooseTopic(q){
  const t=q.toLowerCase();
  if(/joke|funny|humou?r|something fun|personality/.test(t))return 'fun';
  if(/messy|duplicate|missing value|clean.*data|data.*clean|how.*handle|how.*approach.*problem/.test(t))return 'approach';
  if(/project|peachtree|twitter|buyme|competitive brand|case study|auction/.test(t))return 'build';
  if(/contact|email|connect|linkedin|hire|job|roles? are you looking|career interests?|opportunit/.test(t))return 'contact';
  if(/education|study|school|university|degree|college|georgia tech|rutgers|academic background/.test(t))return 'education';
  if(/\bai\b|llm|model|quality|validat|labeling|\bqa\b|meta/.test(t))return 'ai';
  if(/sql|python|pandas|etl|elt|engineering|database|pipeline|coding|skill|toolkit|informatica|alteryx|technical/.test(t))return 'skills';
  if(/analytics|analyst|reports?|kpi|excel|power bi|experience|pim|nutritional|career|achievement|business/.test(t))return 'experience';
  return null;
}
document.querySelectorAll('[data-topic]').forEach(b=>b.addEventListener('click',()=>showAnswer(b.dataset.topic)));
document.getElementById('lab-form').addEventListener('submit',e=>{e.preventDefault();const q=input.value.trim();if(!q)return;input.value='';const topic=chooseTopic(q);if(topic){showAnswer(topic,q);return}cancelTyping();selectTopic(null);const msg='Try one of these topics: projects, SQL, Python, reporting, data quality, education or career interests.';answer.replaceChildren(makeLine('terminal-intro','smit@portfolio:~'),makeLine('terminal-question','$ '+q),makeLine('terminal-response',msg));announcement.textContent=msg});
document.getElementById('clear-lab').addEventListener('click',()=>{cancelTyping();selectTopic(null);answer.replaceChildren(makeLine('terminal-intro','smit@portfolio:~'),makeLine('terminal-question','$ waiting for your question'),makeLine('terminal-response','Select a question, or type a topic below.'));input.value='';input.focus()});
const dialog=document.getElementById('command'),cmdInput=document.getElementById('command-input'),cmdLinks=[...document.querySelectorAll('#command-results a')];
function filterCommand(){let n=0;const term=cmdInput.value.trim().toLowerCase();cmdLinks.forEach(a=>{a.hidden=!a.textContent.toLowerCase().includes(term);if(!a.hidden)n++});document.getElementById('command-empty').hidden=!!n}
function openCommand(){if(!dialog.open){dialog.showModal();cmdInput.value='';filterCommand();cmdInput.focus()}}
document.querySelectorAll('[data-open-command]').forEach(b=>b.addEventListener('click',openCommand));
document.getElementById('command-close').addEventListener('click',()=>dialog.close());
cmdInput.addEventListener('input',filterCommand);
cmdInput.addEventListener('keydown',e=>{if(e.key==='Enter'){const first=cmdLinks.find(a=>!a.hidden);if(first){e.preventDefault();first.click()}}});
cmdLinks.forEach(a=>a.addEventListener('click',()=>dialog.close()));
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(dialog.open)dialog.close();else openCommand()}});
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
