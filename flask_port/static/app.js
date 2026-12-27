const langSelect = document.getElementById('lang-select');
const micBtn = document.getElementById('mic-btn');
const queryInput = document.getElementById('query-input');
const askBtn = document.getElementById('ask-btn');
const transcriptEl = document.getElementById('transcript');
const answerEl = document.getElementById('answer');
const schemesListEl = document.getElementById('schemes-list');

async function loadSchemes() {
  const res = await fetch('/api/schemes');
  const data = await res.json();
  schemesListEl.innerHTML = '';
  for (const s of data.schemes || []) {
    const div = document.createElement('div');
    div.style.padding = '8px 0';
    div.style.borderBottom = '1px solid #E5E2DC';
    const strong = document.createElement('strong');
    strong.textContent = langSelect.value === 'kn' ? (s.name_kn || s.name_en) : s.name_en;
    const meta = document.createElement('div');
    meta.style.fontSize = '12px';
    meta.style.color = '#57534E';
    meta.textContent = `${s.government_level} · ${s.category}`;
    div.appendChild(strong);
    div.appendChild(meta);
    schemesListEl.appendChild(div);
  }
}

async function askAssistant(query) {
  const res = await fetch('/api/assistant/query', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, language: langSelect.value }),
  });
  const data = await res.json();
  answerEl.textContent = data.spoken_text || data.error || '';
  if (data.spoken_text && 'speechSynthesis' in window) {
    const utt = new SpeechSynthesisUtterance(data.spoken_text);
    utt.lang = langSelect.value === 'kn' ? 'kn-IN' : 'en-IN';
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utt);
  }
}

micBtn.addEventListener('click', () => {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    transcriptEl.textContent = 'Web Speech API unavailable in this browser. Type your question instead.';
    return;
  }
  const rec = new SR();
  rec.lang = langSelect.value === 'kn' ? 'kn-IN' : 'en-IN';
  rec.onresult = (e) => {
    const text = e.results[0][0].transcript;
    transcriptEl.textContent = `Recognized: ${text}`;
    queryInput.value = text;
    askAssistant(text);
  };
  rec.start();
});

askBtn.addEventListener('click', () => {
  if (queryInput.value.trim()) askAssistant(queryInput.value.trim());
});

langSelect.addEventListener('change', loadSchemes);
loadSchemes();
