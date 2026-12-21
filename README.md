# Flaggenjagd

Flaggenjagd ist ein Flaggenquiz im Browser. Das Spiel zeigt eine Flagge und vier Ländernamen, und man wählt das richtige Land. Ergebnisse landen in einer Bestenliste, die auch nach dem Neuladen erhalten bleibt.

## Starten und Bedienen

1. Repository herunterladen oder klonen.
2. `index.html` im Browser öffnen (Doppelklick genügt). Alternativ mit der VS-Code-Erweiterung "Live Server" starten.
3. Eine Internetverbindung ist nötig, weil die Ländernamen und Flaggen von flagcdn.com geladen werden.

Bedienung:

- **Quiz:** "Quiz starten" klicken. Eine Antwort mit der Maus oder mit den Tasten 1 bis 4 wählen. Eine richtige Antwort bringt 10 Punkte, wer in weniger als 5 Sekunden antwortet, bekommt bis zu 5 Bonuspunkte.
- **Länderlexikon:** Alle Länder mit Flagge. Oben kann man nach einem Land suchen und die Reihenfolge (A bis Z oder Z bis A) wählen.
- **Bestenliste:** Alle gespielten Runden. Man kann nach Namen suchen, nach Punkten oder Datum sortieren und mit "Nur meine Ergebnisse" filtern. "Bestenliste löschen" entfernt alle Einträge.
- **Einstellungen:** Spielername (2 bis 15 Zeichen, nur Buchstaben, Ziffern und Leerzeichen) und Anzahl der Fragen (5 bis 30). Bei falschen Eingaben erscheint eine Fehlermeldung unter dem Feld.

## Projektstruktur

```
index.html          Seitenstruktur mit vier Ansichten
css/style.css       Layout und Animationen
js/storage.js       Lesen und Schreiben von localStorage
js/api.js           Laden der Länderdaten mit fetch
js/quiz.js          Spiellogik
js/lexicon.js       Länderlexikon mit Suche und Sortierung
js/highscores.js    Bestenliste mit Suche, Filter und Sortierung
js/settings.js      Einstellungsformular mit Validierung
js/app.js           Start der App und Navigation
```

## Umgesetzte Erweiterungen

- **E1 – Externe Daten:** Die Ländernamen werden mit `fetch` von `https://flagcdn.com/de/codes.json` geladen (ohne API-Key). Während des Ladens erscheint ein Hinweis, bei einem Fehler eine Meldung mit dem Knopf "Erneut versuchen".
- **E3 – Suchen, Filtern, Sortieren:** Länderlexikon (Suche, Sortierung) und Bestenliste (Suche, Filter "Nur meine Ergebnisse", Sortierung nach Punkten oder Datum).
- **E6 – Animationen:** Neue Flaggen blenden ein, eine richtige Antwort pulsiert grün, eine falsche wackelt rot. So sieht man sofort, ob die Antwort stimmt. Bei der Systemeinstellung "Bewegung reduzieren" sind die Animationen aus.

## Bekannte Fehler und Einschränkungen

- Ohne Internetverbindung lässt sich das Quiz nicht spielen, weil die Daten von flagcdn.com kommen.
- flagcdn.com liefert nur Ländernamen und Flaggen, keine Hauptstädte oder Kontinente. Darum gibt es nur den Spielmodus "Flagge erkennen".
- Die Liste enthält auch einige abhängige Gebiete (z. B. Anguilla) und die Antarktis, nicht nur unabhängige Staaten.
- Die Bestenliste wird nur im eigenen Browser gespeichert (localStorage), nicht online.

## Quellen

- Flaggen und Ländernamen: [flagpedia.net](https://flagpedia.net) über flagcdn.com, gemeinfrei.
- Nachschlagen: [MDN Web Docs](https://developer.mozilla.org/de/).
