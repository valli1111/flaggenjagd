// settings.js
// Einstellungsformular mit clientseitiger Validierung (M6) und Speicherung (M7).

const DEFAULT_SETTINGS = {
    playerName: "Gast",
    questionCount: 10
};
const MIN_QUESTIONS = 5;
const MAX_QUESTIONS = 30;
// erlaubt: Buchstaben (auch Umlaute), Ziffern und Leerzeichen
const NAME_PATTERN = /^[A-Za-zÄÖÜäöüß0-9 ]+$/;

function loadSettings() {
    return loadFromStorage(STORAGE_KEYS.settings, DEFAULT_SETTINGS);
}

// Prüft den Namen. Gibt eine Fehlermeldung zurück oder "" wenn alles passt.
function validatePlayerName(name) {
    if (name.length === 0) {
        return "Bitte gib einen Spielernamen ein.";
    }
    if (name.length < 2) {
        return "Der Name muss mindestens 2 Zeichen lang sein.";
    }
    if (name.length > 15) {
        return "Der Name darf höchstens 15 Zeichen lang sein.";
    }
    if (!NAME_PATTERN.test(name)) {
        return "Erlaubt sind nur Buchstaben, Ziffern und Leerzeichen.";
    }
    return "";
}

// Prüft die Fragenanzahl. Der Wert kommt als Text aus dem Eingabefeld.
function validateQuestionCount(valueText) {
    if (valueText === "") {
        return "Bitte gib eine Anzahl an Fragen ein.";
    }
    const count = Number(valueText);
    if (!Number.isInteger(count)) {
        return "Bitte gib eine ganze Zahl ein.";
    }
    if (count < MIN_QUESTIONS || count > MAX_QUESTIONS) {
        return "Die Anzahl muss zwischen " + MIN_QUESTIONS + " und " + MAX_QUESTIONS + " liegen.";
    }
    return "";
}

// Zeigt eine Fehlermeldung unter einem Feld an (oder entfernt sie bei "").
function showFieldError(input, errorElement, message) {
    errorElement.textContent = message;
    // aria-invalid färbt das Feld rot (siehe CSS) und hilft Screenreadern
    input.setAttribute("aria-invalid", message !== "" ? "true" : "false");
}

function handleSettingsSubmit(event) {
    event.preventDefault(); // Seite nicht neu laden, wir prüfen selbst

    const nameInput = document.querySelector("#player-name");
    const countInput = document.querySelector("#question-count");
    const successMessage = document.querySelector("#settings-success");

    const name = nameInput.value.trim();
    const nameError = validatePlayerName(name);
    const countError = validateQuestionCount(countInput.value);

    showFieldError(nameInput, document.querySelector("#player-name-error"), nameError);
    showFieldError(countInput, document.querySelector("#question-count-error"), countError);

    if (nameError !== "" || countError !== "") {
        successMessage.textContent = "";
        return;
    }

    saveToStorage(STORAGE_KEYS.settings, {
        playerName: name,
        questionCount: Number(countInput.value)
    });
    successMessage.textContent = "Einstellungen gespeichert.";
    updatePlayerInfo();
    renderHighscores(); // "Nur meine Ergebnisse" hängt vom Namen ab
}

// Entfernt die Fehlermeldung, sobald man im Feld tippt.
function clearErrorOnInput(inputId, errorId) {
    const input = document.querySelector(inputId);
    input.addEventListener("input", () => {
        showFieldError(input, document.querySelector(errorId), "");
        document.querySelector("#settings-success").textContent = "";
    });
}

function initSettings() {
    const settings = loadSettings();
    // gespeicherte Werte ins Formular eintragen
    document.querySelector("#player-name").value = settings.playerName;
    document.querySelector("#question-count").value = settings.questionCount;

    document.querySelector("#settings-form").addEventListener("submit", handleSettingsSubmit);
    clearErrorOnInput("#player-name", "#player-name-error");
    clearErrorOnInput("#question-count", "#question-count-error");
}
