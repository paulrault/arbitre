const situations = [
  {
    question: "Un attaquant est accroché par un défenseur juste à l’entrée de la surface de réparation. L’attaquant chute. Quelle décision prends-tu ?",
    answers: [
      "Coup franc direct à l’entrée de la surface",
      "Penalty",
      "Avantage (le ballon est encore jouable)",
      "Coup franc indirect"
    ],
    correct: 0,
    explanation: "La faute a lieu juste en dehors de la surface → coup franc direct. Un penalty n’est accordé que si la faute est commise à l’intérieur de la surface."
  },
  {
    question: "Un joueur fait un tacle par derrière, touche clairement le ballon, mais blesse l’adversaire. Que fais-tu ?",
    answers: [
      "Rien, il a touché le ballon",
      "Coup franc + carton jaune",
      "Coup franc + carton rouge",
      "Avantage"
    ],
    correct: 2,
    explanation: "Même s’il touche le ballon, un tacle par derrière qui met en danger l’intégrité physique du joueur est une faute grave → carton rouge + coup franc."
  },
  {
    question: "Le gardien sort de sa surface et touche le ballon avec la main pour empêcher un but. Quelle décision ?",
    answers: [
      "Coup franc direct + carton rouge",
      "Penalty + carton rouge",
      "Coup franc indirect + carton jaune",
      "Rien"
    ],
    correct: 0,
    explanation: "Le gardien qui touche le ballon avec la main en dehors de sa surface commet une faute → coup franc direct. S’il empêche clairement un but, c’est aussi un carton rouge."
  },
  {
    question: "Un joueur célèbre un but en enlevant son maillot. Que dois-tu faire ?",
    answers: [
      "Rien, c’est une célébration normale",
      "Carton jaune",
      "Carton rouge",
      "Avertissement verbal uniquement"
    ],
    correct: 1,
    explanation: "Enlever son maillot lors d’une célébration est un comportement antisportif → carton jaune obligatoire."
  },
  {
    question: "Lors d’un corner, un attaquant pousse légèrement le défenseur dans le dos pour gagner sa position. Que fais-tu ?",
    answers: [
      "Laisser jouer",
      "Coup franc pour l’équipe qui défend",
      "Penalty",
      "Carton jaune uniquement"
    ],
    correct: 1,
    explanation: "Pousser un adversaire dans le dos est une faute. Ici elle a lieu dans la surface adverse → coup franc pour l’équipe qui défend (pas penalty)."
  },
  {
    question: "Un joueur est clairement en position de hors-jeu et reçoit le ballon. L’arbitre assistant ne lève pas le drapeau. Que fais-tu ?",
    answers: [
      "Laisser jouer car l’assistant n’a rien signalé",
      "Siffler le hors-jeu toi-même",
      "Attendre la fin de l’action puis consulter l’assistant",
      "Accorder un avantage"
    ],
    correct: 1,
    explanation: "L’arbitre central reste le décideur final. S’il voit clairement le hors-jeu, il doit siffler même si l’assistant n’a pas levé le drapeau."
  }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionText = document.getElementById('question-text');
const answersContainer = document.getElementById('answers');
const feedback = document.getElementById('feedback');
const feedbackText = document.getElementById('feedback-text');
const nextBtn = document.getElementById('next-btn');
const progressFill = document.getElementById('progress-fill');
const currentQuestionEl = document.getElementById('current-question');
const totalQuestionsEl = document.getElementById('total-questions');
const quizCard = document.getElementById('quiz-card');
const quizResult = document.getElementById('quiz-result');
const scoreEl = document.getElementById('score');
const maxScoreEl = document.getElementById('max-score');
const resultMessage = document.getElementById('result-message');
const resultEmoji = document.getElementById('result-emoji');
const restartBtn = document.getElementById('restart-btn');

totalQuestionsEl.textContent = situations.length;
maxScoreEl.textContent = situations.length;

function loadQuestion() {
  answered = false;
  feedback.hidden = true;
  const q = situations[currentQuestion];

  questionText.textContent = q.question;
  answersContainer.innerHTML = '';

  q.answers.forEach((answer, index) => {
    const btn = document.createElement('button');
    btn.classList.add('answer-btn');
    btn.textContent = answer;
    btn.addEventListener('click', () => selectAnswer(index));
    answersContainer.appendChild(btn);
  });

  currentQuestionEl.textContent = currentQuestion + 1;
  const progress = (currentQuestion / situations.length) * 100;
  progressFill.style.width = `${progress}%`;
}

function selectAnswer(index) {
  if (answered) return;
  answered = true;

  const q = situations[currentQuestion];
  const buttons = answersContainer.querySelectorAll('.answer-btn');

  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.correct) {
      btn.classList.add('correct');
    } else if (i === index) {
      btn.classList.add('wrong');
    }
  });
// Anime l'apparition des réponses
gsap.from(".answer-btn", {
  x: 30,
  opacity: 0,
  duration: 0.45,
  stagger: 0.08,
  ease: "power2.out"
});
  if (index === q.correct) {
    score++;
    feedbackText.innerHTML = `<span class="correct-text">✓ Bonne décision !</span><br>${q.explanation}`;
  } else {
    feedbackText.innerHTML = `<span class="wrong-text">✗ Mauvaise décision</span><br>${q.explanation}`;
  }

  feedback.hidden = false;

  if (currentQuestion === situations.length - 1) {
    nextBtn.textContent = "Voir mon résultat";
  }
}

nextBtn.addEventListener('click', () => {
  currentQuestion++;

  if (currentQuestion < situations.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  quizCard.hidden = true;
  quizResult.hidden = false;
  progressFill.style.width = "100%";

  scoreEl.textContent = score;
  const percentage = (score / situations.length) * 100;

  if (percentage >= 80) {
    resultEmoji.textContent = "🏆";
    resultMessage.textContent = "Très bon niveau de décision ! Tu es prêt pour le terrain.";
  } else if (percentage >= 50) {
    resultEmoji.textContent = "👍";
    resultMessage.textContent = "Pas mal. Continue de t’entraîner sur les situations ambiguës.";
  } else {
    resultEmoji.textContent = "📚";
    resultMessage.textContent = "Il faut encore travailler les situations. Recommence pour progresser.";
  }
}

restartBtn.addEventListener('click', () => {
  currentQuestion = 0;
  score = 0;
  quizResult.hidden = true;
  quizCard.hidden = false;
  nextBtn.textContent = "Situation suivante";
  loadQuestion();
});

// Démarrage
loadQuestion();
