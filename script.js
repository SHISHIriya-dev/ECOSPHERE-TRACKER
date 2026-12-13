// 1. Tab Switching for Information Section
function openTab(evt, sdgId) {
  const contents = document.querySelectorAll('.tab-content');
  contents.forEach(c => c.classList.remove('active'));

  const buttons = document.querySelectorAll('.tab-btn');
  buttons.forEach(b => b.classList.remove('active'));

  document.getElementById(sdgId).classList.add('active');
  evt.currentTarget.classList.add('active');
}

// 2. Solution Filtering
function filterSolutions(evt, sdg) {
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach(b => b.classList.remove('active'));
  evt.currentTarget.classList.add('active');

  const cards = document.querySelectorAll('.solution-card');
  cards.forEach(card => {
    if (sdg === 'all' || card.getAttribute('data-sdg') === sdg) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}

// 3. Eco-Sorter Mini-Game (Loaded with Your Researched Data)
const items = [
  {
    text: "Mobilizing $300B+ per year in climate finance by 2035 for developing nations",
    sdg: 13,
    fact: "Target 13.a updated the climate finance goal at COP29 to at least $300B annually by 2035."
  },
  {
    text: "Addressing global temperatures reaching 1.43°C above pre-industrial levels",
    sdg: 13,
    fact: "2023–2025 were the three warmest years on record, highlighting the urgency of SDG 13."
  },
  {
    text: "Strengthening multi-hazard early warning systems for typhoons and extreme weather",
    sdg: 13,
    fact: "Better early warning systems have cut disaster death rates by 65% over the past decade."
  },
  {
    text: "Monitoring ocean acidification, eutrophication, and bathing water quality",
    sdg: 14,
    fact: "These are key scientific indicators used to monitor progress toward SDG 14."
  },
  {
    text: "Preventing marine pollution from doubling from 17 million tons by 2040",
    sdg: 14,
    fact: "UN data shows marine pollution hit 17 million tons in 2021 and could double by 2040."
  },
  {
    text: "Protecting warm-water reef-building corals from high extinction risk",
    sdg: 14,
    fact: "44% of warm-water reef-building corals faced high extinction risk in 2025, up from one-third in 2008."
  },
  {
    text: "Halting desertification across 3.6 billion hectares of degraded land",
    sdg: 15,
    fact: "Human activities and climate change have caused the desertification of 3.6 billion hectares."
  },
  {
    text: "Stopping annual forest loss of 13 million hectares through reforestation",
    sdg: 15,
    fact: "Forests cover 30.7% of Earth's surface, yet 41 million hectares have been lost since 2015."
  },
  {
    text: "Controlling harmful invasive species and protecting mountain biodiversity",
    sdg: 15,
    fact: "SDG 15 aims to protect terrestrial habitats and prevent species extinction by 2030."
  }
];

let score = 0, timeLeft = 30, currentItem = null, timerInterval = null, gameActive = false;

function startGame() {
  score = 0;
  timeLeft = 30;
  gameActive = true;
  document.getElementById("score").innerText = score;
  document.getElementById("timer").innerText = timeLeft;
  document.getElementById("start-btn").style.display = "none";
  nextCard();

  timerInterval = setInterval(() => {
    timeLeft--;
    document.getElementById("timer").innerText = timeLeft;
    if (timeLeft <= 0) endGame();
  }, 1000);
}

function nextCard() {
  currentItem = items[Math.floor(Math.random() * items.length)];
  document.getElementById("prompt-card").innerText = currentItem.text;
}

function checkAnswer(selectedSdg) {
  if (!gameActive) return;
  const feedbackEl = document.getElementById("feedback");
  if (selectedSdg === currentItem.sdg) {
    score += 10;
    document.getElementById("score").innerText = score;
    feedbackEl.innerHTML = `<span style="color:#4ade80;">Correct!</span> ${currentItem.fact}`;
  } else {
    feedbackEl.innerHTML = `<span style="color:#f87171;">Not quite—that's SDG ${currentItem.sdg}.</span> ${currentItem.fact}`;
  }
  nextCard();
}

function endGame() {
  clearInterval(timerInterval);
  gameActive = false;
  document.getElementById("prompt-card").innerText = `Time's Up! Final Score: ${score}`;
  document.getElementById("feedback").innerText = "Read the reflections below or post your own green pledge!";
  document.getElementById("start-btn").innerText = "Play Again";
  document.getElementById("start-btn").style.display = "inline-block";
}

// 4. Community Pledge Board (Saved via LocalStorage)
const reflectionForm = document.getElementById('reflection-form');
const reflectionFeed = document.getElementById('reflection-feed');

function loadReflections() {
  const saved = JSON.parse(localStorage.getItem('ecoReflections')) || [];
  reflectionFeed.innerHTML = '';
  saved.forEach(item => {
    const div = document.createElement('div');
    div.className = 'reflection-item';
    div.innerHTML = `
      <div class="reflection-meta"><strong>${item.name}</strong> • ${item.sdg}</div>
      <p>${item.text}</p>
    `;
    reflectionFeed.appendChild(div);
  });
}

reflectionForm.addEventListener('submit', function(e) {
  e.preventDefault();
  const name = document.getElementById('author-name').value;
  const sdg = document.getElementById('focus-sdg').value;
  const text = document.getElementById('reflection-text').value;

  const saved = JSON.parse(localStorage.getItem('ecoReflections')) || [];
  saved.unshift({ name, sdg, text });
  localStorage.setItem('ecoReflections', JSON.stringify(saved));

  reflectionForm.reset();
  loadReflections();
});

loadReflections();