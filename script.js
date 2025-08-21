/* ================= script.js ================= */
let currentSubject = "";
let currentIndex = 0;
let score = 0;
let timer;
let selectedAnswers = [];

function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.add('hidden'));
  document.getElementById(id).classList.remove('hidden');
}

function startQuiz(subject) {
  currentSubject = subject;
  currentIndex = 0;
  score = 0;
  selectedAnswers = [];
  showPage('quiz-page');
  loadQuestion();
  startTimer();
}

function loadQuestion() {
  const q = questions[currentSubject][currentIndex];
  document.getElementById('question-container').innerText = q.question;
  const optionsContainer = document.getElementById('options-container');
  optionsContainer.innerHTML = '';
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.innerText = opt;
    btn.onclick = () => selectAnswer(i);
    optionsContainer.appendChild(btn);
  });
}

function selectAnswer(i) {
  selectedAnswers[currentIndex] = i;
}

function nextQuestion() {
  if (currentIndex < questions[currentSubject].length - 1) {
    currentIndex++;
    loadQuestion();
    resetTimer();
  } else {
    finishQuiz();
  }
}

function prevQuestion() {
  if (currentIndex > 0) {
    currentIndex--;
    loadQuestion();
    resetTimer();
  }
}

function startTimer() {
  let time = 15;
  document.getElementById('timer').innerText = time;
  timer = setInterval(() => {
    time--;
    document.getElementById('timer').innerText = time;
    if (time <= 0) {
      clearInterval(timer);
      nextQuestion();
    }
  }, 1000);
}

function resetTimer() {
  clearInterval(timer);
  startTimer();
}

function finishQuiz() {
  clearInterval(timer);
  let correct = 0;
  questions[currentSubject].forEach((q, i) => {
    if (selectedAnswers[i] === q.answer) correct++;
  });
  score = correct;
  showPage('result-page');
  document.getElementById('score').innerText = `Score: ${score}/${questions[currentSubject].length}`;
  document.getElementById('percentage').innerText = `Percentage: ${(score / questions[currentSubject].length * 100).toFixed(2)}%`;
}

function saveScore() {
  const username = document.getElementById('username').value;
  if (!username) return alert('Enter your name!');
  let leaderboard = JSON.parse(localStorage.getItem('leaderboard')) || [];
  leaderboard.push({ name: username, score });
  leaderboard.sort((a, b) => b.score - a.score);
  leaderboard = leaderboard.slice(0, 5);
  localStorage.setItem('leaderboard', JSON.stringify(leaderboard));
  showLeaderboard();
}

function showLeaderboard() {
  showPage('leaderboard-page');
  const leaderboard = JSON.parse(localStorage.getItem('leaderboard')) || [];
  const list = document.getElementById('leaderboard');
  list.innerHTML = '';
  leaderboard.forEach(entry => {
    const li = document.createElement('li');
    li.innerText = `${entry.name}: ${entry.score}`;
    list.appendChild(li);
  });
}

function restartQuiz() {
  showPage('landing-page');
}

function goHome() {
  showPage('landing-page');
}
