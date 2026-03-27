function startQuiz() {
    window.location.href = "quiz.html";
}

const QUESTIONS = [
    { id: 1, category: 'Politikk', question: 'Hva betyr demokrati?', answers: ['At én person bestemmer alt', 'At folket har makt til å påvirke beslutninger', 'At lærere bestemmer alt', 'At ingen bestemmer'], correct: 1 },
    { id: 2, category: 'Helse', question: 'Hva er et viktig prinsipp i smittevern?', answers: ['Håndhygiene', 'Mørke rom', 'Mindre mat', 'Mindre søvn'], correct: 0 },
    { id: 3, category: 'Idrett', question: 'Hva måler makspuls?', answers: ['Maks antall hjerteslag per minutt', 'Maks oksygenopptak', 'Maks muskelstyrke', 'Maks blodtrykk'], correct: 0 },
    { id: 4, category: 'Biologi', question: 'Hvilket system transporterer oksygen i kroppen?', answers: ['Fordøyelsessystemet', 'Sirkulasjonssystemet', 'Nervesystemet', 'Hormonsystemet'], correct: 1 },
    { id: 5, category: 'Jus', question: 'Hva betyr opphavsrett?', answers: ['Rett til å kopiere alt', 'Rettigheter til eget kreativt arbeid', 'Rett til gratis programvare', 'Rett til reklame'], correct: 1 },
    { id: 6, category: 'Sosiologi', question: 'Hvilket fagområde studerer samfunn og politikk?', answers: ['Sosiologi', 'Biologi', 'Fysikk', 'Geografi'], correct: 0 },
    { id: 7, category: 'Økonomi', question: 'Hva er en målgruppe i salg?', answers: ['Alle mennesker', 'Kundene produktet er laget for', 'Bare ungdom', 'Bare turister'], correct: 1 },
    { id: 8, category: 'Produksjon', question: 'Hva er toleranse i produksjon?', answers: ['Maks temperatur', 'Tillatt avvik i mål', 'Maskinstørrelse', 'Produksjonstid'], correct: 1 },
    { id: 9, category: 'IT', question: 'Hva gjør CSS i webdesign?', answers: ['Lager databaser', 'Bestemmer utseendet på nettsider', 'Lagrer data', 'Lager servere'], correct: 1 },
    { id: 10, category: 'Politikk', question: 'Hvilket styresett har Norge?', answers: ['Republikk', 'Militærstyre', 'Konstitusjonelt monarki', 'Diktatur'], correct: 2 },
    { id: 11, category: 'Påske', question: 'Se videoinnslaget og svar: Hva er hovedtemaet i presentasjonen?', answers: ['Symbol på våren, nytt liv og energi', 'Gult er kult', 'Jesus korsfestelse'], correct: 0, video: 'https://drive.google.com/file/d/1nYWWxP_Dh3FoxXUeHT-CBM1y67BDPOwS/preview' },
    { id: 12, category: 'Økonomi', question: 'Hva er opplevelsesøkonomi?', answers: ['Salg av mat', 'Salg av opplevelser og aktiviteter', 'Salg av maskiner', 'Salg av råvarer'], correct: 1 },
    { id: 13, category: 'Elektro', question: 'Hva brukes en transformator til?', answers: ['Endre spenning', 'Lagre strøm', 'Måle strøm', 'Produsere strøm'], correct: 0 },
    { id: 14, category: 'Helse', question: 'Hva står HLR for?', answers: ['Hjerte-lungeredning', 'Helse-lege-rutine', 'Hjelp-liv-redning', 'Hjerte-liv-reaksjon'], correct: 0 },
    { id: 15, category: 'Markedsføring', question: 'Hva er clickbait?', answers: ['Overskrifter som lokker til klikk', 'Kameraeffekt', 'Lydfilter', 'Videoformat'], correct: 0 }
];

let currentQuestionIndex = 0;
let score = 0;
let answered = false;

function initQuiz() {
    const questionBox = document.getElementById('question-box');
    const answersBox = document.getElementById('answers');
    const feedbackEl = document.getElementById('feedback');
    const nextBtn = document.getElementById('next-btn');
    const resultBox = document.getElementById('result-box');
    const highscoreBox = document.getElementById('highscore-box');

    if (!questionBox || !answersBox || !nextBtn) return;

    showQuestion();

    nextBtn.addEventListener('click', () => {
        if (!answered) return;
        if (currentQuestionIndex + 1 < QUESTIONS.length) {
            currentQuestionIndex++;
            showQuestion();
            feedbackEl.textContent = '';
            answered = false;
        } else {
            showResult();
        }
    });

    function showQuestion() {
        const q = QUESTIONS[currentQuestionIndex];
        let videoHTML = '';
        if (q.video) {
            videoHTML = `<div class="quiz-video-container" style="position:relative; width:100%; padding-bottom:56.25%; height:0; overflow:hidden; border-radius:8px; margin:14px 0;">
                <iframe src="${q.video}" style="position:absolute; top:0; left:0; width:100%; height:100%; border:none; border-radius:8px;"></iframe>
            </div>`;
        }
        questionBox.innerHTML = `<h2>Spørsmål ${currentQuestionIndex + 1} av ${QUESTIONS.length}</h2><p>${q.question}</p>${videoHTML}`;
        answersBox.innerHTML = '';
        resultBox.classList.add('hidden');
        highscoreBox.classList.add('hidden');

        q.answers.forEach((answer, index) => {
            const btn = document.createElement('button');
            btn.className = 'quiz-answer-btn';
            btn.textContent = answer;
            btn.addEventListener('click', () => selectAnswer(index));
            answersBox.appendChild(btn);
        });

        nextBtn.textContent = currentQuestionIndex + 1 === QUESTIONS.length ? 'Se resultat' : 'Neste spørsmål';
        answered = false;
        feedbackEl.textContent = '';
        feedbackEl.className = 'feedback';
    }

    function selectAnswer(index) {
        if (answered) return;
        answered = true;
        const q = QUESTIONS[currentQuestionIndex];
        const isCorrect = index === q.correct;

        if (isCorrect) {
            score += 10;
            feedbackEl.textContent = 'Riktig! +10 poeng.';
            feedbackEl.className = 'feedback correct';
        } else {
            feedbackEl.textContent = `Feil. Riktig svar er: ${q.answers[q.correct]}`;
            feedbackEl.className = 'feedback wrong';
        }

        const buttons = Array.from(document.querySelectorAll('.quiz-answer-btn'));
        buttons.forEach((btn, idx) => {
            btn.disabled = true;
            if (idx === q.correct) btn.classList.add('correct-answer');
            if (idx === index && !isCorrect) btn.classList.add('wrong-answer');
        });
    }

    function showResult() {
        const name = prompt('Skriv inn navnet ditt for highscore:', 'Deltaker') || 'Anonym';
        storeScore(name, score);

        resultBox.classList.remove('hidden');
        resultBox.innerHTML = `
            <h2>Ferdig!</h2>
            <p>Din poengsum: ${score} / ${QUESTIONS.length * 10}</p>
            <button id="restart-btn" class="button">Prøv igjen</button>
        `;

        showHighscores();

        document.getElementById('restart-btn').addEventListener('click', () => {
            currentQuestionIndex = 0;
            score = 0;
            answered = false;
            showQuestion();
        });
    }

    function storeScore(name, points) {
        const storageKey = 'bleikerquizzen_highscores';
        const highscores = JSON.parse(localStorage.getItem(storageKey) || '[]');
        highscores.push({ name, points, date: new Date().toISOString() });
        highscores.sort((a, b) => b.points - a.points);
        highscores.length = Math.min(highscores.length, 5);
        localStorage.setItem(storageKey, JSON.stringify(highscores));
    }

    function showHighscores() {
        const storageKey = 'bleikerquizzen_highscores';
        const highscores = JSON.parse(localStorage.getItem(storageKey) || '[]');
        highscoreBox.classList.remove('hidden');
        if (!highscores.length) {
            highscoreBox.innerHTML = '<h3>Highscore</h3><p>Ingen resultater ennå.</p>';
            return;
        }
        highscoreBox.innerHTML = `
            <h3>Highscore (Topp 5)</h3>
            <ol>
                ${highscores.map(hs => `<li>${hs.name} - ${hs.points} poeng</li>`).join('')}
            </ol>
        `;
    }
}

if (window.location.pathname.endsWith('quiz.html')) {
    window.addEventListener('DOMContentLoaded', initQuiz);
}