// quiz.js
// Die Spiellogik: Fragen auswählen, Antworten prüfen, Punkte zählen.

const ANSWER_COUNT = 4;          // Anzahl der Antwortmöglichkeiten pro Frage
const POINTS_PER_ANSWER = 10;    // Punkte für eine richtige Antwort
const MAX_BONUS = 5;             // höchster Bonus für eine schnelle Antwort
const NEXT_QUESTION_DELAY = 1200; // Wartezeit in Millisekunden bis zur nächsten Frage

// Zustand des laufenden Spiels
let quizQuestions = [];   // die Länder, die in dieser Runde gefragt werden
let currentIndex = 0;     // Nummer der aktuellen Frage (beginnt bei 0)
let score = 0;
let correctCount = 0;
let questionStartTime = 0; // Zeitpunkt, an dem die Frage angezeigt wurde
let answerLocked = false;  // verhindert, dass man zweimal antwortet

// Mischt ein Array zufällig (Fisher-Yates-Verfahren).
// Von hinten nach vorne wird jedes Element mit einem zufälligen davor getauscht.
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const randomIndex = Math.floor(Math.random() * (i + 1));
        const temp = array[i];
        array[i] = array[randomIndex];
        array[randomIndex] = temp;
    }
    return array;
}

// Erstellt drei falsche und eine richtige Antwort in zufälliger Reihenfolge.
function createAnswerOptions(correctCountry) {
    const options = [correctCountry];
    while (options.length < ANSWER_COUNT) {
        const randomCountry = countries[Math.floor(Math.random() * countries.length)];
        // kein Land doppelt anbieten
        if (!options.includes(randomCountry)) {
            options.push(randomCountry);
        }
    }
    return shuffle(options);
}

// Zeigt genau einen der drei Quiz-Bereiche an: "start", "game" oder "result".
function showQuizPart(partName) {
    document.querySelector("#quiz-start").hidden = partName !== "start";
    document.querySelector("#quiz-game").hidden = partName !== "game";
    document.querySelector("#quiz-result").hidden = partName !== "result";
}

// Startet eine neue Runde mit der Fragenanzahl aus den Einstellungen.
function startQuiz() {
    const settings = loadSettings();
    // Kopie mischen, damit die Originalliste sortiert bleibt
    const shuffledCountries = shuffle(countries.slice());
    quizQuestions = shuffledCountries.slice(0, settings.questionCount);
    currentIndex = 0;
    score = 0;
    correctCount = 0;
    showQuizPart("game");
    showQuestion();
}

// Zeigt die aktuelle Frage: Flagge und vier Antwortknöpfe.
function showQuestion() {
    const country = quizQuestions[currentIndex];
    answerLocked = false;

    document.querySelector("#question-counter").textContent =
        "Frage " + (currentIndex + 1) + " von " + quizQuestions.length;
    document.querySelector("#score-display").textContent = "Punkte: " + score;
    document.querySelector("#feedback").textContent = "";

    // Für jede Frage ein neues Bild erzeugen, so startet die Einblend-Animation jedes Mal
    const flagImage = document.createElement("img");
    flagImage.src = getFlagUrl(country.code, 320);
    flagImage.alt = "Flagge des gesuchten Landes";
    flagImage.className = "flag-image";
    const flagBox = document.querySelector("#flag-box");
    flagBox.innerHTML = "";
    flagBox.appendChild(flagImage);

    // Antwortknöpfe aus dem Array der Antwortmöglichkeiten erzeugen
    const answerContainer = document.querySelector("#answer-buttons");
    answerContainer.innerHTML = "";
    const options = createAnswerOptions(country);
    options.forEach((option, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "answer-button";
        button.textContent = (index + 1) + ". " + option.name;
        button.dataset.code = option.code; // merkt sich, zu welchem Land der Knopf gehört
        button.addEventListener("click", () => checkAnswer(button));
        answerContainer.appendChild(button);
    });

    questionStartTime = Date.now();
}

// Berechnet den Bonus: pro Sekunde unter 5 Sekunden einen Punkt.
function calculateBonus() {
    const secondsNeeded = (Date.now() - questionStartTime) / 1000;
    return Math.max(0, Math.round(MAX_BONUS - secondsNeeded));
}

// Prüft die gewählte Antwort und färbt die Knöpfe.
function checkAnswer(selectedButton) {
    if (answerLocked) {
        return;
    }
    answerLocked = true;

    const correctCode = quizQuestions[currentIndex].code;
    const buttons = document.querySelectorAll(".answer-button");
    const feedback = document.querySelector("#feedback");

    // alle Knöpfe sperren und den richtigen grün markieren
    buttons.forEach((button) => {
        button.disabled = true;
        if (button.dataset.code === correctCode) {
            button.classList.add("correct");
        }
    });

    if (selectedButton.dataset.code === correctCode) {
        const points = POINTS_PER_ANSWER + calculateBonus();
        score += points;
        correctCount++;
        feedback.textContent = "Richtig! +" + points + " Punkte";
    } else {
        selectedButton.classList.add("wrong");
        feedback.textContent = "Leider falsch. Richtig ist: " + quizQuestions[currentIndex].name;
    }

    document.querySelector("#score-display").textContent = "Punkte: " + score;
    setTimeout(nextQuestion, NEXT_QUESTION_DELAY);
}

// Geht zur nächsten Frage oder beendet das Quiz nach der letzten.
function nextQuestion() {
    currentIndex++;
    if (currentIndex < quizQuestions.length) {
        showQuestion();
    } else {
        finishQuiz();
    }
}

// Zeigt das Ergebnis und speichert es in der Bestenliste.
function finishQuiz() {
    const settings = loadSettings();
    addHighscore({
        name: settings.playerName,
        score: score,
        correct: correctCount,
        questionCount: quizQuestions.length,
        date: new Date().toISOString()
    });

    document.querySelector("#result-text").textContent =
        settings.playerName + ", du hast " + correctCount + " von " + quizQuestions.length +
        " Flaggen erkannt und " + score + " Punkte erreicht.";
    showQuizPart("result");
}

// Tastatursteuerung: Tasten 1 bis 4 wählen eine Antwort.
function handleQuizKeydown(event) {
    const gameIsVisible = !document.querySelector("#quiz-game").hidden;
    const quizViewIsVisible = !document.querySelector("#quiz").hidden;
    if (!gameIsVisible || !quizViewIsVisible) {
        return;
    }
    const answerNumber = Number(event.key); // "3" wird zu 3, "a" wird zu NaN
    if (answerNumber >= 1 && answerNumber <= ANSWER_COUNT) {
        const buttons = document.querySelectorAll(".answer-button");
        checkAnswer(buttons[answerNumber - 1]);
    }
}

// Zeigt auf der Startseite, unter welchem Namen gespielt wird.
function updatePlayerInfo() {
    const settings = loadSettings();
    document.querySelector("#player-info").textContent =
        "Du spielst als " + settings.playerName + " mit " + settings.questionCount +
        " Fragen. Ändern kannst du das in den Einstellungen.";
}

function initQuiz() {
    document.querySelector("#start-button").addEventListener("click", startQuiz);
    document.querySelector("#restart-button").addEventListener("click", startQuiz);
    document.addEventListener("keydown", handleQuizKeydown);
    updatePlayerInfo();
}
