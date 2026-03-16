const questions = [
  {
    q: "kamu lagi mikirin siapa nih sekarang?",
    options: ["Temanmu", "Mantanmu", "firman dong, pacarku yg ganteng!"],
    correct: 2
  },
  {
    q: "Kalau aku bilang 'I miss you', kamu jawab apa?",
    options: ["Siapa lu?", "Aku juga", "Kangen juga sayang 💕"],
    correct: 2
  },
  {
    q: "Apa yang paling bikin kamu deg-degan?",
    options: ["Ujian", "Ketemu firman pacarkuu", "Film horor"],
    correct: 1
  },
  {
    q: "Kamu lebih suka apa: peluk lama atau cium cepet?",
    options: ["Cium cepet", "Peluk lama", "Dua-duanya dong!,apalagi sama firmankuu"],
    correct: 2
  },
  {
    q: "menurutmu firman ganteng dan manis ga?",
    options: ["Teh botol", "jelas dong firmanku ganteng dan manis", "Teh poci"],
    correct: 1
  },
  {
    q: "Apa yang selalu ada di hatimu?",
    options: ["Dompet kosong", "firman firman dan firman", "Rindu"],
    correct: 1
  }
];

let current = -1;
const qEl = document.getElementById('question');
const progressEl = document.getElementById('progress');
const optionsEl = document.getElementById('options');
const hintEl = document.getElementById('hint');
const startBtn = document.getElementById('startBtn');
const surpriseEl = document.getElementById('surprise');

function startGame() {
  current = 0;
  showQuestion();
  startBtn.classList.add('hidden');
  setInterval(createHeart, 3000); // Hati background lebih sering
}

function showQuestion() {
  if (current >= questions.length) {
    endGame();
    return;
  }
  qEl.innerText = questions[current].q;
  progressEl.innerText = `Pertanyaan ${current + 1} dari ${questions.length}`;
  hintEl.innerText = '';
  optionsEl.innerHTML = '';

  questions[current].options.forEach((opt, index) => {
    const btn = document.createElement('button');
    btn.classList.add('option');
    btn.innerText = opt;

    if (index === questions[current].correct) {
      btn.classList.add('correct');
      btn.onclick = () => handleCorrect(btn);
    } else {
      btn.classList.add('wrong');
      btn.onmouseover = makeButtonRun;
      btn.onclick = () => {
        hintEl.innerText = "Salah! Coba lagi ya~ 😏";
        makeButtonRun.call(btn);
      };
    }

    optionsEl.appendChild(btn);
  });
}

function handleCorrect(btn) {
  hintEl.innerText = "uuuuu cocwitttt 💖";
  hintEl.style.color = '#2ecc71';
  btn.style.transform = 'scale(1.15)';
  for (let i = 0; i < 15; i++) {
    setTimeout(createHeart, i * 100);
  }
  setTimeout(() => {
    current++;
    showQuestion();
  }, 1800); // Tunggu 1.8 detik lalu lanjut otomatis
}

function makeButtonRun() {
  const maxX = window.innerWidth - 320;
  const maxY = window.innerHeight - 220;
  const newX = Math.floor(Math.random() * maxX);
  const newY = Math.floor(Math.random() * maxY);

  this.style.position = 'fixed';
  this.style.zIndex = '10';
  this.style.left = `${newX}px`;
  this.style.top = `${newY}px`;
  this.style.transition = 'all 0.5s ease-out';
  this.style.transform = 'scale(0.85) rotate(5deg)';
  setTimeout(() => {
    this.style.transform = 'scale(1) rotate(0deg)';
  }, 500);
}

function endGame() {
  qEl.innerText = '';
  optionsEl.innerHTML = '';
  progressEl.classList.add('hidden');
  hintEl.classList.add('hidden');
  surpriseEl.classList.remove('hidden');
  for (let i = 0; i < 80; i++) {
    setTimeout(createHeart, i * 60);
  }
}

function createHeart() {
  const heart = document.createElement('div');
  heart.classList.add('heart-float');
  heart.innerHTML = Math.random() > 0.4 ? '❤️' : '💖';
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.animationDuration = (Math.random() * 5 + 4) + 's';
  heart.style.fontSize = (Math.random() * 2.5 + 1.5) + 'rem';
  document.getElementById('hearts').appendChild(heart);
  setTimeout(() => heart.remove(), 8000);
}

// Event
startBtn.onclick = startGame;

// Hati background periodik
setInterval(() => {
  if (Math.random() > 0.7) createHeart();
}, 1800);