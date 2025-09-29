// ---- data (edit textbooks URLs here) ----
const textbooks = [
    { class: 1, title: "Class 1 Textbook", url: "#" },
    { class: 2, title: "Class 2 Textbook", url: "#" },
    { class: 3, title: "Class 3 Textbook", url: "#" },
    { class: 4, title: "Class 4 Textbook", url: "#" },
    { class: 5, title: "Class 5 Textbook", url: "#" },
    { class: 6, title: "Class 6 Textbook", url: "#" },
    { class: 7, title: "Class 7 Textbook", url: "#" },
    { class: 8, title: "Class 8 Textbook", url: "#" },
    { class: 9, title: "Class 9 Textbook", url: "#" },
    { class: 10, title: "Class 10 Textbook", url: "#" },
    { class: 11, title: "Class 11 Textbook", url: "#" },
    { class: 12, title: "Class 12 Textbook", url: "#" },
  ];
  
  const quiz = [
    { q: "Who did Jesus heal in John 9?", options: ["A blind man", "A paralyzed man", "A leper", "A deaf man"], answer: 0 },
    { q: "What did Jesus use to anoint the man's eyes?", options: ["Water", "Oil", "Mud made with saliva", "Perfume"], answer: 2 },
    { q: "Where was the man told to wash?", options: ["Pool of Siloam", "Jordan River", "Sea of Galilee", "Bethesda"], answer: 0 }
  ];
  
  // ---- navigation ----
  const tabs = document.querySelectorAll('.tab');
  const sections = {
    home: document.getElementById('home'),
    textbooks: document.getElementById('textbooks'),
    quiz: document.getElementById('quiz'),
    videos: document.getElementById('videos'),
    askai: document.getElementById('askai')
  };
  function show(tab) {
    Object.entries(sections).forEach(([k, el]) => {
      const sel = k === tab;
      el.hidden = !sel;
      document.querySelector(`.tab[data-tab="${k}"]`)?.setAttribute('aria-selected', String(sel));
    });
  }
  tabs.forEach(b => b.addEventListener('click', () => {
    const t = b.dataset.tab || (b.id === 'langToggle' ? 'home' : null);
    if (b.id === 'langToggle') toggleLang(); else show(t);
  }));
  show('home');
  
  // ---- render textbooks ----
  const grid = document.getElementById('textbook-grid');
  grid.innerHTML = textbooks.map(t => `
    <article class="card">
      <h3>Class ${t.class}</h3>
      <p>${t.title}</p>
      <a class="btn" href="${t.url}" target="_blank" rel="noopener">Open</a>
    </article>
  `).join('');
  
  // ---- render quiz ----
  const quizBox = document.getElementById('quiz-box');
  quizBox.innerHTML = quiz.map((q, i) => `
    <div class="q">
      <div class="quiz-q">${i+1}. ${q.q}</div>
      ${q.options.map((opt,j)=>`
        <label class="opt"><input type="radio" name="q${i}" value="${j}" /> <span>${opt}</span></label>
      `).join('')}
    </div>
  `).join('');
  
  document.getElementById('submit-quiz').addEventListener('click', ()=>{
    let score=0;
    quiz.forEach((q,i)=>{
      const sel = document.querySelector(`input[name="q${i}"]:checked`);
      const v = sel ? Number(sel.value) : -1;
      if (v === q.answer) score++;
      // show colors
      document.querySelectorAll(`input[name="q${i}"]`).forEach((node,j)=>{
        const label = node.parentElement;
        label.style.padding='6px 8px';
        label.style.borderRadius='8px';
        label.style.background = (j===q.answer? '#dcfce7' : (sel && Number(sel.value)===j && j!==q.answer ? '#fee2e2' : 'transparent'));
      });
    });
    document.getElementById('quiz-score').textContent = `You scored ${score} / ${quiz.length}`;
  });
  
  // ---- language toggle (simple) ----
  const i18n = {
    en: { verseRef: 'John 9:5', verseText: 'While I am in the world, I am the light of the world.', verseMl: '\"ഞാൻ ലോകത്തിലിരിക്കുമ്പോൾ ലോകത്തിന്റെ വെളിച്ചം ആകുന്നു.\"' },
    ml: { verseRef: 'യോഹന്നാൻ 9:5', verseText: '\"ഞാൻ ലോകത്തിലിരിക്കുമ്പോൾ ലോകത്തിന്റെ വെളിച്ചം ആകുന്നു.\"', verseMl: 'While I am in the world, I am the light of the world.' }
  };
  let lang = localStorage.getItem('lang') || 'en';
  function renderLang(){ const d = i18n[lang]; document.getElementById('verse-ref').textContent = d.verseRef; document.getElementById('verse-text').textContent = d.verseText; document.getElementById('verse-ml').textContent = d.verseMl; localStorage.setItem('lang',lang); }
  function toggleLang(){ lang = lang==='en' ? 'ml' : 'en'; renderLang(); document.getElementById('langToggle').textContent = lang==='en' ? 'മലയാളം' : 'EN'; }
  renderLang();
  
  // ---- footer year ----
  document.getElementById('year').textContent = new Date().getFullYear();
  