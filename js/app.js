// app.js
// Startpunkt der Anwendung: Navigation zwischen den Ansichten (M1)
// und Laden der Länderdaten mit Ladezustand und Fehlerbehandlung (E1).

const VIEW_IDS = ["quiz", "lexicon", "highscores", "settings"];

// Alle Länder als Array von Objekten { code, name }, wird beim Start gefüllt.
let countries = [];

// Zeigt eine Ansicht und versteckt die anderen.
function showView(viewId) {
    // unbekannte oder leere Adresse: Quiz anzeigen
    if (!VIEW_IDS.includes(viewId)) {
        viewId = "quiz";
    }
    VIEW_IDS.forEach((id) => {
        document.querySelector("#" + id).hidden = id !== viewId;
    });
    // den aktiven Link markieren
    document.querySelectorAll(".nav-link").forEach((link) => {
        if (link.getAttribute("href") === "#" + viewId) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

// Liest die Ansicht aus der Adresse, z. B. "#lexicon" ergibt "lexicon".
function showViewFromHash() {
    showView(location.hash.slice(1));
}

// Lädt die Länderdaten und zeigt dabei Lade- und Fehlermeldungen.
async function loadCountries() {
    const status = document.querySelector("#load-status");
    const retryButton = document.querySelector("#retry-button");
    const startButton = document.querySelector("#start-button");

    status.textContent = "Länderdaten werden geladen …";
    retryButton.hidden = true;
    startButton.disabled = true;

    try {
        countries = await fetchCountries();
        status.textContent = ""; // leerer Text blendet die Meldung aus (siehe CSS :empty)
        startButton.disabled = false;
        renderLexicon();
    } catch (error) {
        console.error(error);
        status.textContent = "Die Länderdaten konnten nicht geladen werden. " +
            "Bitte prüfe deine Internetverbindung und versuche es erneut.";
        retryButton.hidden = false;
    }
}

function initApp() {
    window.addEventListener("hashchange", showViewFromHash);
    document.querySelector("#retry-button").addEventListener("click", loadCountries);

    initQuiz();
    initLexicon();
    initHighscores();
    initSettings();

    showViewFromHash();
    loadCountries();
}

initApp();
