// api.js
// Lädt die Länderdaten von flagcdn.com (Erweiterung E1).
// Die Schnittstelle ist kostenlos und braucht keinen API-Key.

const COUNTRY_NAMES_URL = "https://flagcdn.com/de/codes.json";

// Diese Codes sind keine Staaten und kommen deshalb nicht ins Quiz.
const EXCLUDED_CODES = ["eu", "un"];

// Holt die Ländernamen und gibt ein Array von Objekten zurück,
// z. B. [{ code: "at", name: "Österreich" }, ...]
async function fetchCountries() {
    const response = await fetch(COUNTRY_NAMES_URL);

    // fetch wirft bei HTTP-Fehlern wie 404 keinen Fehler, das prüfen wir selbst
    if (!response.ok) {
        throw new Error("HTTP-Fehler " + response.status);
    }

    // Die Antwort ist ein Objekt: { "ad": "Andorra", "ae": "Vereinigte Arabische Emirate", ... }
    const data = await response.json();
    const countryList = [];

    for (const code in data) {
        // Codes mit Bindestrich sind Regionen wie US-Bundesstaaten (z. B. "us-ca")
        if (code.includes("-") || EXCLUDED_CODES.includes(code)) {
            continue;
        }
        countryList.push({ code: code, name: data[code] });
    }

    // Alphabetisch nach deutschem Namen sortieren (localeCompare kennt Umlaute)
    countryList.sort((a, b) => a.name.localeCompare(b.name, "de"));
    return countryList;
}

// Baut die Bildadresse einer Flagge, z. B. https://flagcdn.com/w320/at.png
function getFlagUrl(code, width) {
    return "https://flagcdn.com/w" + width + "/" + code + ".png";
}
