// lexicon.js
// Länderlexikon: alle Länder als Karten, erzeugt aus dem Array "countries" (M4),
// mit Suche und Sortierung (Erweiterung E3).

// Erzeugt eine Karte (li-Element) mit Flagge und Namen für ein Land.
function createCountryCard(country) {
    const card = document.createElement("li");
    card.className = "country-card";

    const flagImage = document.createElement("img");
    flagImage.src = getFlagUrl(country.code, 160);
    flagImage.alt = "Flagge von " + country.name;
    flagImage.loading = "lazy"; // Bild erst laden, wenn es in Sichtweite kommt

    const nameText = document.createElement("span");
    nameText.textContent = country.name;

    card.appendChild(flagImage);
    card.appendChild(nameText);
    return card;
}

// Zeichnet die Liste neu, passend zu Suchtext und Sortierung.
function renderLexicon() {
    const searchText = document.querySelector("#lexicon-search").value.trim().toLowerCase();
    const sortOrder = document.querySelector("#lexicon-sort").value;

    // filter erzeugt ein neues Array, das Original bleibt unverändert
    const filteredCountries = countries.filter((country) =>
        country.name.toLowerCase().includes(searchText)
    );

    // countries ist schon von A bis Z sortiert, für Z bis A drehen wir die Kopie um
    if (sortOrder === "desc") {
        filteredCountries.reverse();
    }

    const list = document.querySelector("#country-list");
    list.innerHTML = "";
    filteredCountries.forEach((country) => {
        list.appendChild(createCountryCard(country));
    });

    document.querySelector("#lexicon-count").textContent =
        filteredCountries.length + " von " + countries.length + " Ländern";
}

function initLexicon() {
    // "input" feuert bei jedem Tastendruck im Suchfeld, "change" bei neuer Auswahl
    document.querySelector("#lexicon-search").addEventListener("input", renderLexicon);
    document.querySelector("#lexicon-sort").addEventListener("change", renderLexicon);
}
