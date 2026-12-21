// highscores.js
// Bestenliste: gespeicherte Runden aus localStorage (M7), als Tabelle erzeugt (M4),
// mit Suche, Filter und Sortierung (Erweiterung E3).

// Liefert alle gespeicherten Ergebnisse als Array von Objekten.
function loadHighscores() {
    return loadFromStorage(STORAGE_KEYS.highscores, []);
}

// Hängt ein neues Ergebnis an und speichert die Liste.
function addHighscore(entry) {
    const highscores = loadHighscores();
    highscores.push(entry);
    saveToStorage(STORAGE_KEYS.highscores, highscores);
    renderHighscores();
}

// Wandelt das gespeicherte Datum in deutsches Format um, z. B. 14.12.2026
function formatDate(isoText) {
    return new Date(isoText).toLocaleDateString("de-AT");
}

// Erzeugt eine Tabellenzeile aus einzelnen Texten.
function createTableRow(cellTexts) {
    const row = document.createElement("tr");
    cellTexts.forEach((text) => {
        const cell = document.createElement("td");
        cell.textContent = text;
        row.appendChild(cell);
    });
    return row;
}

// Zeichnet die Tabelle passend zu Suche, Filter und Sortierung neu.
function renderHighscores() {
    const searchText = document.querySelector("#highscore-search").value.trim().toLowerCase();
    const sortBy = document.querySelector("#highscore-sort").value;
    const onlyOwn = document.querySelector("#highscore-own").checked;
    const playerName = loadSettings().playerName;

    let entries = loadHighscores().filter((entry) =>
        entry.name.toLowerCase().includes(searchText)
    );
    if (onlyOwn) {
        entries = entries.filter((entry) => entry.name === playerName);
    }

    if (sortBy === "score") {
        entries.sort((a, b) => b.score - a.score); // größte Punktzahl zuerst
    } else {
        // ISO-Datumstexte lassen sich direkt als Text vergleichen, neuestes zuerst
        entries.sort((a, b) => b.date.localeCompare(a.date));
    }

    const tableBody = document.querySelector("#highscore-body");
    tableBody.innerHTML = "";

    if (entries.length === 0) {
        const row = createTableRow(["Keine Einträge gefunden.", "", "", "", ""]);
        tableBody.appendChild(row);
        return;
    }

    entries.forEach((entry, index) => {
        const row = createTableRow([
            index + 1,
            entry.name,
            entry.score,
            entry.correct + " / " + entry.questionCount,
            formatDate(entry.date)
        ]);
        tableBody.appendChild(row);
    });
}

// Löscht nach einer Sicherheitsfrage alle Ergebnisse.
function clearHighscores() {
    if (confirm("Willst du wirklich alle Ergebnisse löschen?")) {
        saveToStorage(STORAGE_KEYS.highscores, []);
        renderHighscores();
    }
}

function initHighscores() {
    document.querySelector("#highscore-search").addEventListener("input", renderHighscores);
    document.querySelector("#highscore-sort").addEventListener("change", renderHighscores);
    document.querySelector("#highscore-own").addEventListener("change", renderHighscores);
    document.querySelector("#clear-highscores-button").addEventListener("click", clearHighscores);
    renderHighscores();
}
