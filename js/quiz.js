const questions = [
  {
    question: "Que signifie le geste des deux bras tendus horizontalement ?",
    answers: ["Coup franc indirect", "Avantage", "Penalty", "Hors-jeu"],
    correct: 1,
    explanation: "Les deux bras tendus horizontalement indiquent que l’arbitre laisse l’avantage."
  },
  {
    question: "Un joueur touche le ballon avec la main de manière involontaire dans sa surface. Que doit faire l’arbitre ?",
    answers: ["Penalty + carton jaune", "Penalty uniquement", "Rien (pas de faute)", "Coup franc indirect"],
    correct: 2,
    explanation: "Depuis les dernières évolutions des Lois du Jeu, une main involontaire n’est plus systématiquement sifflée."
  },
  {
    question: "Quel carton est montré pour un tacle dangereux par derrière ?",
    answers: ["Carton jaune", "Carton rouge", "Aucun carton", "Carton jaune + rouge"],
    correct: 1,
    explanation: "Un tacle dangereux qui met en danger l’intégrité du joueur est généralement sanctionné d’un carton rouge."
  },
  {
    question: "L’arbitre lève un bras verticalement au-dessus de sa tête. Que signale-t-il ?",
    answers: ["Coup franc direct", "Coup franc indirect", "Avantage", "Remplacement"],
    correct: 1,
    explanation: "Le bras levé verticalement indique un coup franc indirect."
  },
  {
    question: "Un joueur est en position de hors-jeu mais ne participe pas au jeu. Que doit faire l’arbitre ?",
    answers: ["Siffler le hors-jeu", "Laisser jouer", "Donner un carton jaune", "Accorder un coup franc"],
    correct: 1,
    explanation: "Le hors-jeu n’est sifflé que si le joueur participe activement au jeu (interfère ou tire avantage)."
  },
  {
    question: "Combien de joueurs maximum une équipe peut-elle avoir sur le terrain ?",
    answers: ["10", "11", "12", "9"],
    correct: 1,
    explanation: "Une équipe ne peut pas avoir plus de 11 joueurs sur le terrain (gardien inclus)."
  },
  {
    question: "Que doit faire l’arbitre en cas de blessure grave d’un joueur ?",
    answers: ["Laisser le jeu continuer", "Arrêter le jeu immédiatement", "Attendre la fin de l’action", "Demander au capitaine"],
    correct: 1,
    explanation: "En cas de blessure grave, l’arbitre doit arrêter le jeu immédiatement pour permettre les soins."
  },
  {
    question: "Le ballon sort de la ligne de but après avoir été touché par un défenseur. Quelle décision ?",
    answers: ["Corner", "Six mètres", "Coup franc", "Remise en jeu"],
    correct: 0,
    explanation: "Si le dernier joueur à toucher le ballon est un défenseur et que le ballon sort par la ligne de but, c’est corner."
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

totalQuestionsEl.textContent = questions.length;
maxScoreEl.textContent = questions.length;

function loadQuestion() {
  answered = false;
  feedback.hidden = true;
  const q = questions[currentQuestion];

  questionText.textContent = q.question;
  answersContainer.innerHTML = '';

  q.answers.forEach((answer, index) => {
    const btn = document.createElement('button');
    btn.classList.add('answer-btn');
    btn.textContent = answer;
    btn.addEventListener('click', () => selectAnswer(index));
    answersContainer.appendChild(btn);
  });

  // Mise à jour progression
  currentQuestionEl.textContent = currentQuestion + 1;
  const progress = ((currentQuestion) / questions.length) * 100;
  progressFill.style.width = `${progress}%`;
}

function selectAnswer(index) {
  if (answered) return;
  answered = true;

  const q = questions[currentQuestion];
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
    feedbackText.innerHTML = `<span class="correct-text">✓ Bonne réponse !</span><br>${q.explanation}`;
  } else {
    feedbackText.innerHTML = `<span class="wrong-text">✗ Mauvaise réponse</span><br>${q.explanation}`;
  }

  feedback.hidden = false;

  // Si c'est la dernière question, changer le texte du bouton
  if (currentQuestion === questions.length - 1) {
    nextBtn.textContent = "Voir mon résultat";
  }
}

nextBtn.addEventListener('click', () => {
  currentQuestion++;

  if (currentQuestion < questions.length) {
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

  const percentage = (score / questions.length) * 100;

  if (percentage >= 80) {
    resultEmoji.textContent = "🏆";
    resultMessage.textContent = "Excellent ! Tu as de très bonnes bases.";
  } else if (percentage >= 50) {
    resultEmoji.textContent = "👍";
    resultMessage.textContent = "Pas mal ! Continue de t’entraîner.";
  } else {
    resultEmoji.textContent = "📚";
    resultMessage.textContent = "Il faut encore réviser un peu. Recommence le quiz !";
  }
}

restartBtn.addEventListener('click', () => {
  currentQuestion = 0;
  score = 0;
  quizResult.hidden = true;
  quizCard.hidden = false;
  loadQuestion();
});

// Démarrage
loadQuestion();
