// storage.js
// Hilfsfunktionen für localStorage (Mindestanforderung M7).
// localStorage kann nur Text speichern, deshalb wandeln wir Objekte mit JSON um.

const STORAGE_KEYS = {
    settings: "flaggenjagd-settings",
    highscores: "flaggenjagd-highscores"
};

// Liest einen Wert aus localStorage. Gibt es nichts oder ist der Text kaputt,
// kommt der Ersatzwert (fallback) zurück.
function loadFromStorage(key, fallback) {
    const text = localStorage.getItem(key);
    if (text === null) {
        return fallback;
    }
    try {
        return JSON.parse(text);
    } catch (error) {
        return fallback;
    }
}

// Speichert einen Wert als JSON-Text in localStorage.
function saveToStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}
