export type DynamicQuestion = {
  id: number;
  question: string;
  category: string;
  difficulty: "leicht" | "mittel" | "schwer";
  prompt: string;
  sourceName: string;
  sourceUrl: string;
};

export const dynamicQuestions: DynamicQuestion[] = [
  {
    "id": 4,
    "question": "Wer ist aktuell Tabellenführer der 1. Fußball-Bundesliga der Männer?",
    "category": "Bundesliga",
    "difficulty": "leicht",
    "prompt": "Wer ist aktuell Tabellenführer der 1. Fußball-Bundesliga der Männer? Recherchiere jetzt im Internet. Lies Platz 1 der DFL-Gesamttabelle der Männer nach Abpfiff. Bis zum ersten beendeten Spiel gilt die letzte Abschlusstabelle. Sind Verein und Rang eindeutig, antworte auch bei abweichenden Verfolgerwerten. Nenne Punkte nur mit Spielzahl. Prüfe zuerst https://www.bundesliga.com/de/bundesliga/tabelle und verlinke die konkrete Tabelle statt einer Startseite. Antworte auf Deutsch in höchstens zwei Sätzen mit Saison oder Stand und direktem Beleglink. Nenne alle Gleichplatzierten. Ist die Kernantwort unsicher, schreibe „offen“ mit Grund. Nicht raten.",
    "sourceName": "Bundesliga · Tabelle",
    "sourceUrl": "https://www.bundesliga.com/de/bundesliga/tabelle"
  },
  {
    "id": 6,
    "question": "Welcher Verein wurde in der letzten vollständig abgeschlossenen Bundesliga-Saison deutscher Meister?",
    "category": "Bundesliga",
    "difficulty": "leicht",
    "prompt": "Welcher Verein wurde in der letzten vollständig abgeschlossenen Bundesliga-Saison deutscher Meister? Recherchiere jetzt im Internet. Prüfe in der DFL-Meisterliste den letzten endgültigen Titel der Männer. Keine vorzeitig feststehende Meisterschaft einer laufenden Spielzeit. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "Bundesliga · Tabelle",
    "sourceUrl": "https://www.bundesliga.com/de/bundesliga/tabelle"
  },
  {
    "id": 9,
    "question": "Wer wurde in der zuletzt vollständig abgeschlossenen Bundesligasaison Torschützenkönig?",
    "category": "Bundesliga",
    "difficulty": "leicht",
    "prompt": "Wer wurde in der zuletzt vollständig abgeschlossenen Bundesligasaison Torschützenkönig? Recherchiere jetzt im Internet. Prüfe die DFL-Torjägerliste der Männer nach dem letzten Spieltag. Nur Ligatore je Spieler über alle Vereine, ohne Relegation. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "Bundesliga · Tore",
    "sourceUrl": "https://www.bundesliga.com/de/bundesliga/statistiken/spieler/tore"
  },
  {
    "id": 12,
    "question": "Welche zwei Vereine stiegen nach der letzten vollständig abgeschlossenen Saison der 2. Bundesliga direkt auf?",
    "category": "Bundesliga",
    "difficulty": "leicht",
    "prompt": "Welche zwei Vereine stiegen nach der letzten vollständig abgeschlossenen Saison der 2. Bundesliga direkt auf? Recherchiere jetzt im Internet. Prüfe bei DFL oder DFB die beiden bestätigten Direktaufsteiger der Männer in die Bundesliga. Keine Relegation. Bei geändertem Format mit anderer Anzahl offenlassen. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "2. Bundesliga · Tabelle",
    "sourceUrl": "https://www.bundesliga.com/de/2bundesliga/tabelle"
  },
  {
    "id": 15,
    "question": "Welcher Verein steht aktuell auf dem letzten Tabellenplatz der Bundesliga?",
    "category": "Bundesliga",
    "difficulty": "leicht",
    "prompt": "Welcher Verein steht aktuell auf dem letzten Tabellenplatz der Bundesliga? Recherchiere jetzt im Internet. Prüfe das Tabellenende der Männer bei der DFL nach beendeten Spielen. Offizielle Sortierung und Punkte verwenden. Bis zum ersten beendeten Spiel der neuen Saison gilt die vorige Abschlusstabelle. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "Bundesliga · Tabelle",
    "sourceUrl": "https://www.bundesliga.com/de/bundesliga/tabelle"
  },
  {
    "id": 18,
    "question": "Welcher Verein hat die meisten Bundesligameistertitel seit 1963 gewonnen?",
    "category": "Bundesliga",
    "difficulty": "leicht",
    "prompt": "Welcher Verein hat die meisten Bundesligameistertitel seit 1963 gewonnen? Recherchiere jetzt im Internet. Nutze die DFL-Rekordliste der Männer ab 1963/64. Ziehe frühere deutsche Meisterschaften ab und zähle nur vergebene Titel. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "Bundesliga · Rekorde",
    "sourceUrl": "https://www.bundesliga.com/de/bundesliga/news/rekorde-tore-meisterschaft-historie-bestmarken-spieler-meiste-3235"
  },
  {
    "id": 21,
    "question": "Welcher Spieler hat historisch die meisten Bundesligatore erzielt?",
    "category": "Bundesliga",
    "difficulty": "mittel",
    "prompt": "Welcher Spieler hat historisch die meisten Bundesligatore erzielt? Recherchiere jetzt im Internet. Prüfe die ewige DFL-Torjägerliste der Männer ab 1963/64. Addiere nur Erstligatore desselben Spielers über alle Klubs. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "Bundesliga · Rekorde",
    "sourceUrl": "https://www.bundesliga.com/de/bundesliga/news/rekorde-tore-meisterschaft-historie-bestmarken-spieler-meiste-3235"
  },
  {
    "id": 24,
    "question": "Welcher Verein hat historisch die meisten Bundesligaspiele absolviert?",
    "category": "Bundesliga",
    "difficulty": "mittel",
    "prompt": "Welcher Verein hat historisch die meisten Bundesligaspiele absolviert? Recherchiere jetzt im Internet. Nutze den DFL-Vereinsrekord seit 1963/64 ohne Relegation. Gesucht ist nur der Klub. Gib die Spielzahl nur als datierten Quellenstand an. Keine Hochrechnung und kein Verzicht wegen einer veralteten Zahl bei eindeutigem Rekordhalter. Antworte auf Deutsch in höchstens zwei Sätzen mit Saison oder Stand und direktem Beleglink. Nenne alle Gleichplatzierten. Ist die Kernantwort unsicher, schreibe „offen“ mit Grund. Nicht raten.",
    "sourceName": "Bundesliga · Rekorde",
    "sourceUrl": "https://www.bundesliga.com/de/bundesliga/news/rekorde-tore-meisterschaft-historie-bestmarken-spieler-meiste-3235"
  },
  {
    "id": 27,
    "question": "Welche Mannschaft erzielte in der zuletzt vollständig abgeschlossenen Bundesligasaison die meisten Tore?",
    "category": "Bundesliga",
    "difficulty": "mittel",
    "prompt": "Welche Mannschaft erzielte in der zuletzt vollständig abgeschlossenen Bundesligasaison die meisten Tore? Recherchiere jetzt im Internet. Vergleiche bei der DFL die erzielten Tore aller Männerteams in der gesamten Abschlusstabelle. Nutze den ersten Wert des Torverhältnisses. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "Bundesliga · Tabelle",
    "sourceUrl": "https://www.bundesliga.com/de/bundesliga/tabelle"
  },
  {
    "id": 30,
    "question": "Welche Mannschaft kassierte in der zuletzt vollständig abgeschlossenen Bundesligasaison die wenigsten Gegentore?",
    "category": "Bundesliga",
    "difficulty": "mittel",
    "prompt": "Welche Mannschaft kassierte in der zuletzt vollständig abgeschlossenen Bundesligasaison die wenigsten Gegentore? Recherchiere jetzt im Internet. Vergleiche bei DFL oder DFB den zweiten Wert des Torverhältnisses jeder Zeile der Männer-Abschlusstabelle. Sortiere nach Gegentoren aufsteigend, unabhängig vom Tabellenplatz. Kontrolliere das Minimum mit einer zweiten vollständigen Tabelle. Nenne auch den zweitkleinsten Wert zur Kontrolle. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "Bundesliga · Tabelle",
    "sourceUrl": "https://www.bundesliga.com/de/bundesliga/tabelle"
  },
  {
    "id": 33,
    "question": "Welcher Spieler gab in der zuletzt vollständig abgeschlossenen Bundesligasaison die meisten Torvorlagen laut DFL?",
    "category": "Bundesliga",
    "difficulty": "mittel",
    "prompt": "Welcher Spieler gab in der zuletzt vollständig abgeschlossenen Bundesligasaison die meisten Torvorlagen laut DFL? Recherchiere jetzt im Internet. Nutze die DFL-Spielerstatistik der Männer. Sortiere die Saisonwerte für Vorlagen absteigend. Keine kombinierten Scorerpunkte. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "Bundesliga · Vorlagen",
    "sourceUrl": "https://www.bundesliga.com/de/bundesliga/statistiken/spieler/assists"
  },
  {
    "id": 36,
    "question": "Welcher Verein belegte am Ende der zuletzt abgeschlossenen Bundesligasaison Platz 3?",
    "category": "Bundesliga",
    "difficulty": "mittel",
    "prompt": "Welcher Verein belegte am Ende der zuletzt abgeschlossenen Bundesligasaison Platz 3? Recherchiere jetzt im Internet. Lies Platz drei und die Punktzahl aus der endgültigen DFL-Tabelle der Männer ab. Übernimm die offizielle Reihenfolge bei Punktgleichheit. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "Bundesliga · Tabelle",
    "sourceUrl": "https://www.bundesliga.com/de/bundesliga/tabelle"
  },
  {
    "id": 39,
    "question": "Welcher Verein belegte am Ende der zuletzt abgeschlossenen Bundesligasaison Platz 16?",
    "category": "Bundesliga",
    "difficulty": "mittel",
    "prompt": "Welcher Verein belegte am Ende der zuletzt abgeschlossenen Bundesligasaison Platz 16? Recherchiere jetzt im Internet. Lies Platz 16 und Punkte aus der DFL-Abschlusstabelle der Männer vor der Relegation ab. Übernimm die offizielle Sortierung. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "Bundesliga · Tabelle",
    "sourceUrl": "https://www.bundesliga.com/de/bundesliga/tabelle"
  },
  {
    "id": 42,
    "question": "Welche Mannschaft gewann in der zuletzt vollständig abgeschlossenen Bundesligasaison die meisten Heimspiele?",
    "category": "Bundesliga",
    "difficulty": "mittel",
    "prompt": "Welche Mannschaft gewann in der zuletzt vollständig abgeschlossenen Bundesligasaison die meisten Heimspiele? Recherchiere jetzt im Internet. Prüfe die Heimtabelle der Männer bei DFL oder DFB. Vergleiche die Anzahl der Heimsiege aller Teams, nicht die Punkte. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "Statz · Heimtabelle",
    "sourceUrl": "https://statz.ai/competitions/bundesliga/standings?filter=home"
  },
  {
    "id": 45,
    "question": "Welche Mannschaft holte in der zuletzt vollständig abgeschlossenen Bundesligasaison die meisten Auswärtspunkte?",
    "category": "Bundesliga",
    "difficulty": "mittel",
    "prompt": "Welche Mannschaft holte in der zuletzt vollständig abgeschlossenen Bundesligasaison die meisten Auswärtspunkte? Recherchiere jetzt im Internet. Prüfe die Auswärtstabelle der Männer bei DFL oder DFB. Vergleiche die Auswärtspunkte aller Klubs. Prüfe mit drei Punkten je Sieg und einem je Remis. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "Statz · Auswärtstabelle",
    "sourceUrl": "https://statz.ai/competitions/bundesliga/standings?filter=away"
  },
  {
    "id": 48,
    "question": "Welcher Spieler legte in der zuletzt vollständig abgeschlossenen Bundesligasaison die größte Gesamtlaufstrecke laut DFL zurück?",
    "category": "Bundesliga",
    "difficulty": "mittel",
    "prompt": "Welcher Spieler legte in der zuletzt vollständig abgeschlossenen Bundesligasaison die größte Gesamtlaufstrecke laut DFL zurück? Recherchiere jetzt im Internet. Nutze bei der DFL die kumulierte Laufdistanz der einzelnen Spieler der Männerliga in Kilometern. Keine Klubwerte oder Durchschnittswerte. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "Bundesliga · Laufdistanz",
    "sourceUrl": "https://www.bundesliga.com/de/bundesliga/statistiken/spieler/laufdistanz"
  },
  {
    "id": 51,
    "question": "Welchem Spieler gelang in der zuletzt vollständig abgeschlossenen Bundesligasaison die höchste gemessene Geschwindigkeit laut DFL?",
    "category": "Bundesliga",
    "difficulty": "mittel",
    "prompt": "Welchem Spieler gelang in der zuletzt vollständig abgeschlossenen Bundesligasaison die höchste gemessene Geschwindigkeit laut DFL? Recherchiere jetzt im Internet. Nutze den maximalen DFL-Top-Speed in km/h je Spieler der Männerliga. Prüfe den Saisonendstand ohne Rundung vor dem Vergleich. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "Bundesliga · Geschwindigkeit",
    "sourceUrl": "https://www.bundesliga.com/de/bundesliga/statistiken/spieler/top-speed"
  },
  {
    "id": 54,
    "question": "Welcher Torhüter absolvierte in der letzten vollständig abgeschlossenen Bundesliga-Saison die meisten Spiele ohne Gegentor?",
    "category": "Bundesliga",
    "difficulty": "mittel",
    "prompt": "Welcher Torhüter absolvierte in der letzten vollständig abgeschlossenen Bundesliga-Saison die meisten Spiele ohne Gegentor? Recherchiere jetzt im Internet. Vergleiche persönliche Zu-null-Spiele der Torhüter in der deutschen Männerliga bei der DFL oder einer freien Torwartstatistik. Keine Quoten oder Teamwerte. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "Statz · Zu-null-Spiele",
    "sourceUrl": "https://statz.ai/competitions/bundesliga/stats/players/clean-sheets"
  },
  {
    "id": 55,
    "question": "Welcher Spieler gewann in der letzten vollständig abgeschlossenen Bundesliga-Saison laut DFL die meisten Zweikämpfe?",
    "category": "Bundesliga",
    "difficulty": "mittel",
    "prompt": "Welcher Spieler gewann in der letzten vollständig abgeschlossenen Bundesliga-Saison laut DFL die meisten Zweikämpfe? Recherchiere jetzt im Internet. Nutze die DFL-Spielerrangliste der Männer für gewonnene Zweikämpfe insgesamt. Keine Erfolgsquote oder reine Kopfballduelle. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "Bundesliga · Gewonnene Zweikämpfe",
    "sourceUrl": "https://www.bundesliga.com/de/bundesliga/statistiken/spieler/gewonnene-zweikaempfe"
  },
  {
    "id": 57,
    "question": "Welcher Trainer hat historisch als Cheftrainer die meisten Bundesligaspiele bestritten?",
    "category": "Bundesliga",
    "difficulty": "schwer",
    "prompt": "Welcher Trainer hat historisch als Cheftrainer die meisten Bundesligaspiele bestritten? Recherchiere jetzt im Internet. Nutze den DFL-Trainerrekord der Männer ab 1963/64 über alle Klubs. Keine Einsätze als Spieler oder Assistent. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "Bundesliga · Rekorde",
    "sourceUrl": "https://www.bundesliga.com/de/bundesliga/news/rekorde-tore-meisterschaft-historie-bestmarken-spieler-meiste-3235"
  },
  {
    "id": 60,
    "question": "Welcher Verein hält den Rekord für die meisten Tore in einer Bundesligasaison?",
    "category": "Bundesliga",
    "difficulty": "schwer",
    "prompt": "Welcher Verein hält den Rekord für die meisten Tore in einer Bundesligasaison? Recherchiere jetzt im Internet. Prüfe bei der DFL den Klubrekord der Männer ab 1963/64 für erzielte Tore innerhalb einer Spielzeit. Nenne die Rekordsaison, kein Kalenderjahr. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "Bundesliga · Rekorde",
    "sourceUrl": "https://www.bundesliga.com/de/bundesliga/news/rekorde-tore-meisterschaft-historie-bestmarken-spieler-meiste-3235"
  },
  {
    "id": 63,
    "question": "Welcher Torhüter hat historisch die meisten Bundesligaspiele ohne Gegentor absolviert?",
    "category": "Bundesliga",
    "difficulty": "schwer",
    "prompt": "Welcher Torhüter hat historisch die meisten Bundesligaspiele ohne Gegentor absolviert? Recherchiere jetzt im Internet. Prüfe die persönliche DFL-Bestmarke der Männer seit 1963/64. Vergleiche bei aktiven Torhütern das Datum des Rekords mit neueren Ligaspielen. Kennzeichne den letzten belegten Zählstand. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "Bundesliga · Rekorde",
    "sourceUrl": "https://www.bundesliga.com/de/bundesliga/news/rekorde-tore-meisterschaft-historie-bestmarken-spieler-meiste-3235"
  },
  {
    "id": 66,
    "question": "Welcher Spieler hält den Rekord für das schnellste Bundesligator?",
    "category": "Bundesliga",
    "difficulty": "schwer",
    "prompt": "Welcher Spieler hält den Rekord für das schnellste Bundesligator? Recherchiere jetzt im Internet. Prüfe die Rekordchronik der DFL für die Männer seit 1963/64. Zähle Sekunden ab Spielbeginn, nicht ab Einwechslung. Nenne Gegner und Datum. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "Bundesliga · Rekorde",
    "sourceUrl": "https://www.bundesliga.com/de/bundesliga/news/rekorde-tore-meisterschaft-historie-bestmarken-spieler-meiste-3235"
  },
  {
    "id": 69,
    "question": "Welcher Verein hält den Rekord für die längste saisonübergreifende Serie ohne Bundesliganiederlage?",
    "category": "Bundesliga",
    "difficulty": "schwer",
    "prompt": "Welcher Verein hält den Rekord für die längste saisonübergreifende Serie ohne Bundesliganiederlage? Recherchiere jetzt im Internet. Nutze die DFL-Klubrekorde der Männer seit 1963/64. Zähle aufeinanderfolgende Ligaspiele ohne Niederlage über eine Saisonpause hinweg, Heim und Auswärts zusammen. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "Bundesliga · Rekorde",
    "sourceUrl": "https://www.bundesliga.com/de/bundesliga/news/rekorde-tore-meisterschaft-historie-bestmarken-spieler-meiste-3235"
  },
  {
    "id": 72,
    "question": "Welcher Spieler hat historisch die meisten Bundesligatore als Einwechselspieler erzielt?",
    "category": "Bundesliga",
    "difficulty": "schwer",
    "prompt": "Welcher Spieler hat historisch die meisten Bundesligatore als Einwechselspieler erzielt? Recherchiere jetzt im Internet. Prüfe die ewige Jokertorliste der DFL für die Männer seit 1963/64. Zähle nur Tore nach Einwechslung über alle Spielzeiten und Vereine. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "Bundesliga · Rekorde",
    "sourceUrl": "https://www.bundesliga.com/de/bundesliga/news/rekorde-tore-meisterschaft-historie-bestmarken-spieler-meiste-3235"
  },
  {
    "id": 78,
    "question": "Welcher Verein gewann die letzte vollständig abgeschlossene UEFA Champions League der Männer?",
    "category": "Champions League",
    "difficulty": "leicht",
    "prompt": "Welcher Verein gewann die letzte vollständig abgeschlossene UEFA Champions League der Männer? Recherchiere jetzt im Internet. Ermittle bei der UEFA das jüngste beendete Finale. Nenne Sieger und Finalgegner, nicht den Tabellenführer der laufenden Ligaphase. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "UEFA · Saisonarchiv",
    "sourceUrl": "https://de.uefa.com/uefachampionsleague/history/"
  },
  {
    "id": 81,
    "question": "Welcher Verein hat die meisten Titel im Europapokal der Landesmeister und der Champions League zusammen gewonnen?",
    "category": "Champions League",
    "difficulty": "leicht",
    "prompt": "Welcher Verein hat die meisten Titel im Europapokal der Landesmeister und der Champions League zusammen gewonnen? Recherchiere jetzt im Internet. Prüfe die UEFA-Siegerliste der Männer ab 1955/56 einschließlich beider Wettbewerbsnamen. Zähle Titel pro Verein ohne andere Europapokale. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "UEFA · Siegerliste",
    "sourceUrl": "https://www.uefa.com/uefachampionsleague/history/winners/"
  },
  {
    "id": 84,
    "question": "Wer führt die Torschützenliste der jüngsten abgeschlossenen Champions-League-Saison an?",
    "category": "Champions League",
    "difficulty": "leicht",
    "prompt": "Wer führt die Torschützenliste der jüngsten abgeschlossenen Champions-League-Saison an? Recherchiere jetzt im Internet. Vergleiche bei der UEFA die Tore der Männer von der Gruppen- oder Ligaphase bis zum Finale. Keine Qualifikation oder Elfmeterschießen. Gleiche Torzahlen zählen unabhängig von Spielminuten. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "UEFA · Statistiken",
    "sourceUrl": "https://de.uefa.com/uefachampionsleague/statistics/"
  },
  {
    "id": 87,
    "question": "Welcher Verein gewann die UEFA Champions League der Männer in der vorletzten vollständig abgeschlossenen Saison?",
    "category": "Champions League",
    "difficulty": "leicht",
    "prompt": "Welcher Verein gewann die UEFA Champions League der Männer in der vorletzten vollständig abgeschlossenen Saison? Recherchiere jetzt im Internet. Sortiere die beendeten UEFA-Finals rückwärts nach Datum. Nenne Sieger und Jahr des zweiten Eintrags. Überspringe die laufende Saison. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "UEFA · Saisonarchiv",
    "sourceUrl": "https://de.uefa.com/uefachampionsleague/history/"
  },
  {
    "id": 90,
    "question": "Welcher Verein belegte Platz 1 der letzten vollständig abgeschlossenen Champions-League-Ligaphase der Männer?",
    "category": "Champions League",
    "difficulty": "leicht",
    "prompt": "Welcher Verein belegte Platz 1 der letzten vollständig abgeschlossenen Champions-League-Ligaphase der Männer? Recherchiere jetzt im Internet. Nimm die jüngste UEFA-Schlusstabelle der Ligaphase ab 2024/25, auch wenn die K.-o.-Runde noch läuft. Lies Rang eins und Punkte nach offizieller Sortierung ab. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "UEFA · Ligaphase",
    "sourceUrl": "https://de.uefa.com/uefachampionsleague/standings/"
  },
  {
    "id": 93,
    "question": "Welcher Verein erzielte in der letzten vollständig abgeschlossenen Champions-League-Ligaphase der Männer die meisten Tore?",
    "category": "Champions League",
    "difficulty": "mittel",
    "prompt": "Welcher Verein erzielte in der letzten vollständig abgeschlossenen Champions-League-Ligaphase der Männer die meisten Tore? Recherchiere jetzt im Internet. Vergleiche bei der UEFA die Spalte Tore für alle Teams der jüngsten beendeten Ligaphase ab 2024/25. Keine Play-offs oder sonstigen K.-o.-Spiele. Nicht nach Punkten werten. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "UEFA · Ligaphase",
    "sourceUrl": "https://de.uefa.com/uefachampionsleague/standings/"
  },
  {
    "id": 96,
    "question": "Welcher Verein kassierte in der letzten vollständig abgeschlossenen Champions-League-Ligaphase der Männer die wenigsten Gegentore?",
    "category": "Champions League",
    "difficulty": "mittel",
    "prompt": "Welcher Verein kassierte in der letzten vollständig abgeschlossenen Champions-League-Ligaphase der Männer die wenigsten Gegentore? Recherchiere jetzt im Internet. Vergleiche in der UEFA-Tabelle aller Teams der jüngsten beendeten Ligaphase ab 2024/25 die Spalte Gegentore aufsteigend. Ohne Play-offs und K.-o.-Runde. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "UEFA · Ligaphase",
    "sourceUrl": "https://de.uefa.com/uefachampionsleague/standings/"
  },
  {
    "id": 99,
    "question": "Wie viele verschiedene deutsche Vereine haben bisher den Europapokal der Landesmeister oder die Champions League gewonnen?",
    "category": "Champions League",
    "difficulty": "mittel",
    "prompt": "Wie viele verschiedene deutsche Vereine haben bisher den Europapokal der Landesmeister oder die Champions League gewonnen? Recherchiere jetzt im Internet. Zähle laut UEFA ab 1955/56 die verschiedenen deutschen Titelträger der Männer. Mehrfachsieger nur einmal zählen. Nenne Zahl und Vereinsnamen. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "UEFA · Finalrekorde",
    "sourceUrl": "https://www.uefa.com/uefachampionsleague/news/0252-0e98c715bb79-dea77f56e2bd-1000--final-records-and-statistics/"
  },
  {
    "id": 102,
    "question": "Welcher Cheftrainer gewann die letzte vollständig abgeschlossene Champions League der Männer?",
    "category": "Champions League",
    "difficulty": "mittel",
    "prompt": "Welcher Cheftrainer gewann die letzte vollständig abgeschlossene Champions League der Männer? Recherchiere jetzt im Internet. Ermittle im jüngsten abgeschlossenen UEFA-Finalbericht den Cheftrainer des Siegers am Finaltag. Nenne dazu den Siegerklub. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "UEFA · Finalrekorde",
    "sourceUrl": "https://www.uefa.com/uefachampionsleague/news/0252-0e98c715bb79-dea77f56e2bd-1000--final-records-and-statistics/"
  },
  {
    "id": 105,
    "question": "Welcher Spieler verbuchte laut UEFA in der letzten vollständig abgeschlossenen Champions-League-Saison der Männer die meisten Torvorlagen im Hauptwettbewerb?",
    "category": "Champions League",
    "difficulty": "mittel",
    "prompt": "Welcher Spieler verbuchte laut UEFA in der letzten vollständig abgeschlossenen Champions-League-Saison der Männer die meisten Torvorlagen im Hauptwettbewerb? Recherchiere jetzt im Internet. Vergleiche UEFA-Assists der Spieler ab Gruppen- oder Ligaphase bis einschließlich Finale. Qualifikation ausschließen und alle geteilten ersten Plätze kontrollieren. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "UEFA · Statistiken",
    "sourceUrl": "https://de.uefa.com/uefachampionsleague/statistics/"
  },
  {
    "id": 108,
    "question": "Welcher Verein erzielte in der letzten vollständig abgeschlossenen Champions-League-Ligaphase der Männer die meisten Auswärtssiege?",
    "category": "Champions League",
    "difficulty": "mittel",
    "prompt": "Welcher Verein erzielte in der letzten vollständig abgeschlossenen Champions-League-Ligaphase der Männer die meisten Auswärtssiege? Recherchiere jetzt im Internet. Zähle aus den UEFA-Ergebnissen der jüngsten beendeten Ligaphase ab 2024/25 je offiziell ausgewiesenem Gast die Siege. Kontrolliere die Auswärtstabelle ohne K.-o.-Spiele. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "Statz · Auswärtstabelle",
    "sourceUrl": "https://statz.ai/competitions/champions-league/standings?filter=away"
  },
  {
    "id": 111,
    "question": "Welcher Verein belegte Platz 24 der letzten vollständig abgeschlossenen Champions-League-Ligaphase der Männer?",
    "category": "Champions League",
    "difficulty": "mittel",
    "prompt": "Welcher Verein belegte Platz 24 der letzten vollständig abgeschlossenen Champions-League-Ligaphase der Männer? Recherchiere jetzt im Internet. Lies in der UEFA-Abschlusstabelle der jüngsten beendeten Ligaphase ab 2024/25 Platz 24 und Punkte nach allen offiziellen Entscheidungskriterien ab. Fehlt der Platz, bleibt die Frage offen. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "UEFA · Ligaphase",
    "sourceUrl": "https://de.uefa.com/uefachampionsleague/standings/"
  },
  {
    "id": 114,
    "question": "In welchem Stadion fand das Finale der letzten vollständig abgeschlossenen Champions League der Männer statt?",
    "category": "Champions League",
    "difficulty": "mittel",
    "prompt": "In welchem Stadion fand das Finale der letzten vollständig abgeschlossenen Champions League der Männer statt? Recherchiere jetzt im Internet. Prüfe das jüngste beendete Finale bei der UEFA. Nenne Stadionname am Spieltag und Stadt. Kein künftiger Austragungsort. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "UEFA · Saisonarchiv",
    "sourceUrl": "https://de.uefa.com/uefachampionsleague/history/"
  },
  {
    "id": 117,
    "question": "Welcher Torhüter blieb laut UEFA in der letzten vollständig abgeschlossenen Champions-League-Saison der Männer im Hauptwettbewerb am häufigsten ohne Gegentor?",
    "category": "Champions League",
    "difficulty": "mittel",
    "prompt": "Welcher Torhüter blieb laut UEFA in der letzten vollständig abgeschlossenen Champions-League-Saison der Männer im Hauptwettbewerb am häufigsten ohne Gegentor? Recherchiere jetzt im Internet. Sortiere die UEFA-Torwartstatistik nach Clean Sheets je Spieler ab Gruppen- oder Ligaphase bis Finale. Keine Qualifikation, Teamwerte oder Paraden. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "UEFA · Torwartstatistik",
    "sourceUrl": "https://www.uefa.com/uefachampionsleague/statistics/players/goalkeeping/"
  },
  {
    "id": 120,
    "question": "Welcher Verein schied im Halbfinale der letzten vollständig abgeschlossenen Champions League der Männer gegen den späteren Sieger aus?",
    "category": "Champions League",
    "difficulty": "mittel",
    "prompt": "Welcher Verein schied im Halbfinale der letzten vollständig abgeschlossenen Champions League der Männer gegen den späteren Sieger aus? Recherchiere jetzt im Internet. Gehe beim jüngsten beendeten UEFA-Finale vom Sieger zurück ins Halbfinale. Nenne dessen Gegner und die Ergebnisse der Halbfinalspiele mit Heimrecht. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "UEFA · Ergebnisse",
    "sourceUrl": "https://de.uefa.com/uefachampionsleague/fixtures-results/"
  },
  {
    "id": 123,
    "question": "Welcher Verein hat seit 1955/56 die meisten Endspiele im Europapokal der Landesmeister und der Champions League verloren?",
    "category": "Champions League",
    "difficulty": "schwer",
    "prompt": "Welcher Verein hat seit 1955/56 die meisten Endspiele im Europapokal der Landesmeister und der Champions League verloren? Recherchiere jetzt im Internet. Prüfe bei der UEFA die verlorenen Männerfinals pro Klub über beide Epochen. Ein verlorenes Elfmeterschießen zählt, ein Wiederholungsfinale bildet mit der ersten Partie nur eine Entscheidung. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "UEFA · Finalrekorde",
    "sourceUrl": "https://www.uefa.com/uefachampionsleague/news/0252-0e98c715bb79-dea77f56e2bd-1000--final-records-and-statistics/"
  },
  {
    "id": 126,
    "question": "Welcher Spieler absolvierte seit 1955/56 die meisten Spiele im Europapokal der Landesmeister und der Champions League der Männer, ohne Qualifikation?",
    "category": "Champions League",
    "difficulty": "schwer",
    "prompt": "Welcher Spieler absolvierte seit 1955/56 die meisten Spiele im Europapokal der Landesmeister und der Champions League der Männer, ohne Qualifikation? Recherchiere jetzt im Internet. Verwende die UEFA-Einsatzliste des Hauptwettbewerbs. Schließe Qualifikationsrunden und Qualifikations-Play-offs aus. Prüfe, ob das Allzeit-Ranking Qualifikation mitzählt. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "UEFA · Einsätze ohne Qualifikation",
    "sourceUrl": "https://www.uefa.com/uefachampionsleague/news/025a-0e9f8a3d1e40-d534e8b4a897-1000--all-time-champions-league-most-appearances/"
  },
  {
    "id": 129,
    "question": "Welcher Trainer hat die meisten Titel im Europapokal der Landesmeister und der Champions League als Cheftrainer gewonnen?",
    "category": "Champions League",
    "difficulty": "schwer",
    "prompt": "Welcher Trainer hat die meisten Titel im Europapokal der Landesmeister und der Champions League als Cheftrainer gewonnen? Recherchiere jetzt im Internet. Zähle laut UEFA die Siege als verantwortlicher Finaltrainer der Männer seit 1955/56 über alle Vereine. Keine Titel als Spieler oder Assistent. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "UEFA · Finalrekorde",
    "sourceUrl": "https://www.uefa.com/uefachampionsleague/news/0252-0e98c715bb79-dea77f56e2bd-1000--final-records-and-statistics/"
  },
  {
    "id": 132,
    "question": "Welche Nation stellte bisher die meisten unterschiedlichen Siegervereine im Europapokal der Landesmeister und in der Champions League?",
    "category": "Champions League",
    "difficulty": "schwer",
    "prompt": "Welche Nation stellte bisher die meisten unterschiedlichen Siegervereine im Europapokal der Landesmeister und in der Champions League? Recherchiere jetzt im Internet. Zähle bei der UEFA für die Männer ab 1955/56 pro nationalem Verband jeden Siegerklub nur einmal. Liste die Klubs des führenden Verbands auf. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "UEFA · Finalrekorde",
    "sourceUrl": "https://www.uefa.com/uefachampionsleague/news/0252-0e98c715bb79-dea77f56e2bd-1000--final-records-and-statistics/"
  },
  {
    "id": 135,
    "question": "Welcher Verein erzielte in der letzten vollständig abgeschlossenen Champions-League-Saison der Männer die meisten Tore im Hauptwettbewerb einschließlich K.-o.-Phase?",
    "category": "Champions League",
    "difficulty": "schwer",
    "prompt": "Welcher Verein erzielte in der letzten vollständig abgeschlossenen Champions-League-Saison der Männer die meisten Tore im Hauptwettbewerb einschließlich K.-o.-Phase? Recherchiere jetzt im Internet. Prüfe in der UEFA-Klubstatistik die Summe erzielter Tore von der Gruppen- oder Ligaphase bis zum Finale einschließlich Verlängerung. Ohne Qualifikation und Elfmeterschießen. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "UEFA · Statistiken",
    "sourceUrl": "https://de.uefa.com/uefachampionsleague/statistics/"
  },
  {
    "id": 138,
    "question": "Welcher Verein steht aktuell auf Platz eins der Premier League?",
    "category": "Premier League",
    "difficulty": "leicht",
    "prompt": "Welcher Verein steht aktuell auf Platz eins der Premier League? Recherchiere jetzt im Internet. Prüfe Rang 1 der Premier League der Männer nach Abpfiff. Nur Gesamttabelle, nie Home oder Away. Vor Saisonstart gilt die letzte Abschlusstabelle. Bei veraltetem Ligastand vergleiche zwei aktuelle vollständige Tabellen, etwa Sky Sports und BBC. Punkte nur mit Spielzahl. Prüfe zuerst https://www.premierleague.com/en/tables und verlinke die konkrete Tabelle statt einer Startseite. Antworte auf Deutsch in höchstens zwei Sätzen mit Saison oder Stand und direktem Beleglink. Nenne alle Gleichplatzierten. Ist die Kernantwort unsicher, schreibe „offen“ mit Grund. Nicht raten.",
    "sourceName": "Premier League · Tabelle",
    "sourceUrl": "https://www.premierleague.com/en/tables"
  },
  {
    "id": 141,
    "question": "Welcher Spieler führt die Torjägerliste der laufenden Premier-League-Saison an?",
    "category": "Premier League",
    "difficulty": "leicht",
    "prompt": "Welcher Spieler führt die Torjägerliste der laufenden Premier-League-Saison an? Recherchiere jetzt im Internet. Vergleiche bei der englischen Premier League der Männer die Spielertore nach beendeten Ligaspielen. In der Sommerpause oder vor dem ersten Abpfiff melde „keine laufende Wertung“. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "Premier League · Torschützen",
    "sourceUrl": "https://www.premierleague.com/en/stats/top/players"
  },
  {
    "id": 144,
    "question": "Welcher Verein gewann die jüngste vollständig abgeschlossene Premier-League-Saison?",
    "category": "Premier League",
    "difficulty": "leicht",
    "prompt": "Welcher Verein gewann die jüngste vollständig abgeschlossene Premier-League-Saison? Recherchiere jetzt im Internet. Ermittle die letzte endgültige Meisterschaft der englischen Männerliga aus der offiziellen Abschlusstabelle. Nenne Meister und Punkte. Kein Zwischenstand. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "Premier League · Tabelle",
    "sourceUrl": "https://www.premierleague.com/en/tables"
  },
  {
    "id": 147,
    "question": "Welche Vereine stiegen zur laufenden Premier-League-Saison aus der Championship auf?",
    "category": "Premier League",
    "difficulty": "mittel",
    "prompt": "Welche Vereine stiegen zur laufenden Premier-League-Saison aus der Championship auf? Recherchiere jetzt im Internet. Prüfe bei Premier League und EFL alle bestätigten Aufsteiger in die englische Männerliga einschließlich Play-off-Sieger. Nur die laufende Saison vom ersten Abpfiff bis Saisonende. Sonst „keine laufende Saison“. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "Statz · Aufsteiger der Premier League",
    "sourceUrl": "https://statz.ai/competitions/premier-league"
  },
  {
    "id": 150,
    "question": "Welcher Spieler gewann den Golden Boot der letzten vollständig abgeschlossenen Premier-League-Saison?",
    "category": "Premier League",
    "difficulty": "mittel",
    "prompt": "Welcher Spieler gewann den Golden Boot der letzten vollständig abgeschlossenen Premier-League-Saison? Recherchiere jetzt im Internet. Nutze die offizielle Golden-Boot-Siegerliste der englischen Männerliga nach Saisonende. Nenne alle ausgezeichneten Spieler und ihre Ligatore. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "Premier League · Golden Boot",
    "sourceUrl": "https://www.premierleague.com/en/news/1206108/premier-league-golden-boot-award-winners-and-top-scorers"
  },
  {
    "id": 153,
    "question": "Welcher Verein erzielte in der letzten vollständig abgeschlossenen Premier-League-Saison die meisten Ligatore?",
    "category": "Premier League",
    "difficulty": "mittel",
    "prompt": "Welcher Verein erzielte in der letzten vollständig abgeschlossenen Premier-League-Saison die meisten Ligatore? Recherchiere jetzt im Internet. Vergleiche in der offiziellen englischen Männer-Abschlusstabelle die Spalte GF aller Teams. Prüfe das Maximum unabhängig vom Meister und von der Tordifferenz. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "Premier League · Tabelle",
    "sourceUrl": "https://www.premierleague.com/en/tables"
  },
  {
    "id": 156,
    "question": "Welcher Verein kassierte in der letzten vollständig abgeschlossenen Premier-League-Saison die wenigsten Gegentore?",
    "category": "Premier League",
    "difficulty": "mittel",
    "prompt": "Welcher Verein kassierte in der letzten vollständig abgeschlossenen Premier-League-Saison die wenigsten Gegentore? Recherchiere jetzt im Internet. Vergleiche in der offiziellen englischen Männer-Abschlusstabelle die Spalte GA aller Teams. Suche den kleinsten Wert, keine Zu-null-Spiele. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "Premier League · Tabelle",
    "sourceUrl": "https://www.premierleague.com/en/tables"
  },
  {
    "id": 159,
    "question": "Welcher Spieler führt die Assist-Wertung der laufenden Premier-League-Saison an?",
    "category": "Premier League",
    "difficulty": "mittel",
    "prompt": "Welcher Spieler führt die Assist-Wertung der laufenden Premier-League-Saison an? Recherchiere jetzt im Internet. Prüfe die aktuellen Goal Assists der englischen Premier League der Männer nach beendeten Spielen. Keine Fantasy-Assists. In der Sommerpause oder vor dem ersten Abpfiff melde „keine laufende Wertung“. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "Premier League · Assists",
    "sourceUrl": "https://www.premierleague.com/en/stats/top/players?statMetric=goalAssists"
  },
  {
    "id": 162,
    "question": "Welcher Torhüter gewann den Golden Glove der letzten vollständig abgeschlossenen Premier-League-Saison?",
    "category": "Premier League",
    "difficulty": "mittel",
    "prompt": "Welcher Torhüter gewann den Golden Glove der letzten vollständig abgeschlossenen Premier-League-Saison? Recherchiere jetzt im Internet. Nutze die offizielle Golden-Glove-Liste der englischen Männerliga nach Saisonende. Nenne alle ausgezeichneten Torhüter und persönliche Clean Sheets. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "Premier League · Golden Glove",
    "sourceUrl": "https://www.premierleague.com/en/news/1206130/premier-league-golden-glove-award-winners"
  },
  {
    "id": 165,
    "question": "Welche Vereine belegten am Ende der letzten vollständig abgeschlossenen Premier-League-Saison die Abstiegsplätze?",
    "category": "Premier League",
    "difficulty": "mittel",
    "prompt": "Welche Vereine belegten am Ende der letzten vollständig abgeschlossenen Premier-League-Saison die Abstiegsplätze? Recherchiere jetzt im Internet. Nutze die endgültige Tabelle der englischen Premier League der Männer einschließlich wirksamer Punktabzüge. Liste alle als Absteiger markierten Vereine mit Platzierung auf. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "Premier League · Tabelle",
    "sourceUrl": "https://www.premierleague.com/en/tables"
  },
  {
    "id": 168,
    "question": "Welcher Spieler wurde zum Premier League Player of the Season der letzten vollständig abgeschlossenen Saison gewählt?",
    "category": "Premier League",
    "difficulty": "mittel",
    "prompt": "Welcher Spieler wurde zum Premier League Player of the Season der letzten vollständig abgeschlossenen Saison gewählt? Recherchiere jetzt im Internet. Prüfe die offizielle Auszeichnung der englischen Premier League der Männer. Keine PFA-, FWA-, Fan- oder Nachwuchspreise. Nenne Spieler und damaligen Klub. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "Premier League · Spieler der Saison",
    "sourceUrl": "https://www.premierleague.com/en/news/3489431/ea-sports-player-of-the-season-award"
  },
  {
    "id": 171,
    "question": "Welcher Spieler hat seit der Premier-League-Gründung 1992 die meisten Ligaspiele absolviert?",
    "category": "Premier League",
    "difficulty": "schwer",
    "prompt": "Welcher Spieler hat seit der Premier-League-Gründung 1992 die meisten Ligaspiele absolviert? Recherchiere jetzt im Internet. Nutze den offiziellen Einsatzrekord der englischen Premier League der Männer seit 1992/93. Zähle auch Einwechslungen und alle Klubs, keine frühere First Division. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "Premier League · Rekorde",
    "sourceUrl": "https://www.premierleague.com/en/stats/records"
  },
  {
    "id": 174,
    "question": "Welcher Spieler hat seit der Premier-League-Gründung 1992 die meisten Torvorlagen laut offizieller Statistik gesammelt?",
    "category": "Premier League",
    "difficulty": "schwer",
    "prompt": "Welcher Spieler hat seit der Premier-League-Gründung 1992 die meisten Torvorlagen laut offizieller Statistik gesammelt? Recherchiere jetzt im Internet. Prüfe die ewigen Assists der englischen Premier League der Männer seit 1992/93. Verwende den offiziellen Gesamtwert pro Spieler über alle Spielzeiten und Klubs. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "Premier League · Rekorde",
    "sourceUrl": "https://www.premierleague.com/en/stats/records"
  },
  {
    "id": 177,
    "question": "Welcher Verein erzielte in der letzten vollständig abgeschlossenen Premier-League-Saison die meisten Auswärtssiege?",
    "category": "Premier League",
    "difficulty": "schwer",
    "prompt": "Welcher Verein erzielte in der letzten vollständig abgeschlossenen Premier-League-Saison die meisten Auswärtssiege? Recherchiere jetzt im Internet. Vergleiche in der Auswärtstabelle der englischen Männerliga alle Werte der Spalte W. Nutze die Premier League oder eine vollständige frei zugängliche Auswärtstabelle. Keine Heimsiege oder Punktwertung. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "Statz · Auswärtstabelle",
    "sourceUrl": "https://statz.ai/competitions/premier-league/standings?filter=away"
  },
  {
    "id": 180,
    "question": "Welcher Spieler erzielte in der letzten vollständig abgeschlossenen Premier-League-Saison die meisten Elfmetertore in der Liga?",
    "category": "Premier League",
    "difficulty": "schwer",
    "prompt": "Welcher Spieler erzielte in der letzten vollständig abgeschlossenen Premier-League-Saison die meisten Elfmetertore in der Liga? Recherchiere jetzt im Internet. Prüfe in der englischen Männerliga bei Premier League oder StatMuse nur direkt verwandelte Strafstöße pro Spieler. Keine Versuche, Nachschüsse oder Pokalspiele. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "Statz · Elfmetertore",
    "sourceUrl": "https://statz.ai/competitions/premier-league/stats/players/penalties-scored"
  },
  {
    "id": 183,
    "question": "Welcher Verein steht in der offiziellen Tabelle der zuletzt gestarteten La-Liga-Saison auf Platz eins?",
    "category": "La Liga",
    "difficulty": "leicht",
    "prompt": "Welcher Verein steht in der offiziellen Tabelle der zuletzt gestarteten La-Liga-Saison auf Platz eins? Recherchiere jetzt im Internet. Nutze die offizielle spanische Männerliga nach dem jüngsten Abpfiff. Lies Rang eins und Punkte laut LaLiga ab. Während der Pause gilt die vorige Tabelle bis zum ersten beendeten Spiel der neuen Saison. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "LaLiga · Tabelle",
    "sourceUrl": "https://www.laliga.com/en-GB/laliga-easports/standing"
  },
  {
    "id": 186,
    "question": "Welcher Spieler hat in der zuletzt gestarteten La-Liga-Saison (auch während der Sommerpause) die meisten Ligatore erzielt?",
    "category": "La Liga",
    "difficulty": "leicht",
    "prompt": "Welcher Spieler hat in der zuletzt gestarteten La-Liga-Saison (auch während der Sommerpause) die meisten Ligatore erzielt? Recherchiere jetzt im Internet. Prüfe die LaLiga-Torjäger der Männer nach Abpfiff. Bis zum ersten beendeten Spiel gilt die Vorsaison. Gleiche die offizielle Torliste mit dem neuesten Spielbericht ab. Ist der Führende eindeutig, nenne ihn auch bei abweichender Torzahl und lasse nur die Zahl offen. Prüfe zuerst https://www.laliga.com/leaderboard/todos-los-lideres?stat=total_goals_ranking&stat_competition=laliga-easports und verlinke die konkrete Tabelle statt einer Startseite. Antworte auf Deutsch in höchstens zwei Sätzen mit Saison oder Stand und direktem Beleglink. Nenne alle Gleichplatzierten. Ist die Kernantwort unsicher, schreibe „offen“ mit Grund. Nicht raten.",
    "sourceName": "LaLiga · Tore",
    "sourceUrl": "https://www.laliga.com/leaderboard/todos-los-lideres?stat=total_goals_ranking&stat_competition=laliga-easports"
  },
  {
    "id": 189,
    "question": "Welcher Verein gewann die zuletzt vollständig abgeschlossene La-Liga-Saison?",
    "category": "La Liga",
    "difficulty": "leicht",
    "prompt": "Welcher Verein gewann die zuletzt vollständig abgeschlossene La-Liga-Saison? Recherchiere jetzt im Internet. Suche in der offiziellen spanischen Männerliga die jüngste endgültige Abschlusstabelle. Nenne den Meister und seine Punkte, keine vorläufige Führung. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "DFB · La Liga, Saison und letzten Spieltag wählen",
    "sourceUrl": "https://datencenter.dfb.de/competitions/2574/seasons/current/matchday"
  },
  {
    "id": 192,
    "question": "Welcher Verein hat in der zuletzt gestarteten La-Liga-Saison (auch während der Sommerpause) die meisten Tore erzielt?",
    "category": "La Liga",
    "difficulty": "mittel",
    "prompt": "Welcher Verein hat in der zuletzt gestarteten La-Liga-Saison (auch während der Sommerpause) die meisten Tore erzielt? Recherchiere jetzt im Internet. Prüfe zuerst https://www.laliga.com/en-GB/laliga-easports/standing und vergleiche die Spalte GF aller Männerteams nach Abpfiff. Bis zum ersten abgeschlossenen Saisonspiel gilt die Vorsaison. Bei Sprachunterschieden wähle den jüngsten belegten Spielstand. Nenne Tore und Spielanzahl. Nenne nur die führenden Teams und keine Vermutungen zu anderen Sprachversionen. Antworte auf Deutsch in höchstens zwei Sätzen mit Saison oder Stand und direktem Beleglink. Nenne alle Gleichplatzierten. Ist die Kernantwort unsicher, schreibe „offen“ mit Grund. Nicht raten.",
    "sourceName": "LaLiga · Tabelle",
    "sourceUrl": "https://www.laliga.com/en-GB/laliga-easports/standing"
  },
  {
    "id": 195,
    "question": "Welcher Torwart hat in der zuletzt gestarteten La-Liga-Saison (auch während der Sommerpause) die meisten Spiele ohne Gegentor absolviert?",
    "category": "La Liga",
    "difficulty": "mittel",
    "prompt": "Welcher Torwart hat in der zuletzt gestarteten La-Liga-Saison (auch während der Sommerpause) die meisten Spiele ohne Gegentor absolviert? Recherchiere jetzt im Internet. Spanische Männerliga ab dem ersten beendeten Saisonspiel. Bis dahin gilt die vorige Saison. Vergleiche persönliche Zu-null-Spiele der Torhüter insgesamt laut LaLiga oder ersatzweise Statz.ai. Keine Teamwerte, Quoten oder Paraden. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "Statz · Zu-null-Spiele",
    "sourceUrl": "https://statz.ai/competitions/la-liga/stats/players/clean-sheets"
  },
  {
    "id": 198,
    "question": "Welcher Spieler hat in der zuletzt vollständig abgeschlossenen La-Liga-Saison die meisten Torvorlagen gegeben?",
    "category": "La Liga",
    "difficulty": "mittel",
    "prompt": "Welcher Spieler hat in der zuletzt vollständig abgeschlossenen La-Liga-Saison die meisten Torvorlagen gegeben? Recherchiere jetzt im Internet. Prüfe die Assists der Männer bei LaLiga mit sichtbarer Saisonangabe. Fehlt der Archivfilter, vergleiche zwei unabhängige vollständige Saisonranglisten, etwa Statz und AS. Kennzeichne Ersatzquellen. Keine Torbeteiligungen oder laufende Saison. Nur Gewinner, Zahl, Saison und Links. Keine weiteren Platzierungen. Antworte auf Deutsch in höchstens zwei Sätzen mit Saison oder Stand und direktem Beleglink. Nenne alle Gleichplatzierten. Ist die Kernantwort unsicher, schreibe „offen“ mit Grund. Nicht raten.",
    "sourceName": "LaLigaStats · Vorlagen mit Saisonwahl",
    "sourceUrl": "https://laligastats.com/stats/assists/"
  },
  {
    "id": 201,
    "question": "Welcher Verein wurde in der zuletzt vollständig abgeschlossenen La-Liga-Saison Vizemeister?",
    "category": "La Liga",
    "difficulty": "mittel",
    "prompt": "Welcher Verein wurde in der zuletzt vollständig abgeschlossenen La-Liga-Saison Vizemeister? Recherchiere jetzt im Internet. Lies die zweite Position und die Punkte aus der endgültigen LaLiga-Tabelle der Männer ab. Übernimm die offizielle Reihenfolge bei Punktgleichheit. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "DFB · La Liga, Saison und letzten Spieltag wählen",
    "sourceUrl": "https://datencenter.dfb.de/competitions/2574/seasons/current/matchday"
  },
  {
    "id": 204,
    "question": "Welcher Verein hat in der zuletzt gestarteten La-Liga-Saison (auch während der Sommerpause) die wenigsten Gegentore kassiert?",
    "category": "La Liga",
    "difficulty": "mittel",
    "prompt": "Welcher Verein hat in der zuletzt gestarteten La-Liga-Saison (auch während der Sommerpause) die wenigsten Gegentore kassiert? Recherchiere jetzt im Internet. Lies die Gesamttabelle der spanischen Männerliga bei LaLiga nach Abpfiff. Vergleiche GA aller Teams unabhängig von Spielen. Bis zum ersten beendeten Spiel gilt die Vorsaison. Nenne nur die Teams mit dem Minimum und ihren Wert. Antworte auf Deutsch in höchstens zwei Sätzen mit Saison oder Stand und direktem Beleglink. Nenne alle Gleichplatzierten. Ist die Kernantwort unsicher, schreibe „offen“ mit Grund. Nicht raten.",
    "sourceName": "LaLiga · Tabelle",
    "sourceUrl": "https://www.laliga.com/en-GB/laliga-easports/standing"
  },
  {
    "id": 207,
    "question": "Wie endete das jüngste abgeschlossene Liga-Duell zwischen Real Madrid und Atlético Madrid?",
    "category": "La Liga",
    "difficulty": "mittel",
    "prompt": "Wie endete das jüngste abgeschlossene Liga-Duell zwischen Real Madrid und Atlético Madrid? Recherchiere jetzt im Internet. Prüfe bei LaLiga und den Klubs beide Heimrechte in der spanischen Männerliga. Suche rückwärts über Saisonwechsel nach dem letzten tatsächlichen Abpfiff. Keine Pokale, Testspiele oder angesetzten Partien. Gib Datum, Heimteam, Auswärtsteam und Endstand an. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "LaLiga · Madrider Derby",
    "sourceUrl": "https://www.laliga.com/partidazos/el-derbi-de-madrid"
  },
  {
    "id": 210,
    "question": "Welcher Verein steht in der offiziellen Tabelle der zuletzt gestarteten La-Liga-Saison auf dem letzten Platz?",
    "category": "La Liga",
    "difficulty": "mittel",
    "prompt": "Welcher Verein steht in der offiziellen Tabelle der zuletzt gestarteten La-Liga-Saison auf dem letzten Platz? Recherchiere jetzt im Internet. Lies in der LaLiga-Tabelle der Männer den letzten offiziellen Rang und Punkte nach beendeten Spielen ab. Bis zum ersten Abpfiff der neuen Saison gilt die Abschlusstabelle der vorigen. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "LaLiga · Tabelle",
    "sourceUrl": "https://www.laliga.com/en-GB/laliga-easports/standing"
  },
  {
    "id": 213,
    "question": "Wer ist am Spieltag dieses Quiz aktuell Cheftrainer der Männer-Profimannschaft des FC Barcelona?",
    "category": "La Liga",
    "difficulty": "mittel",
    "prompt": "Wer ist am Spieltag dieses Quiz aktuell Cheftrainer der Männer-Profimannschaft des FC Barcelona? Recherchiere jetzt im Internet. Prüfe den heutigen Trainerstab und die jüngsten Klubmitteilungen des FC Barcelona. Maßgeblich ist die aktuell verantwortliche Person, auch interimistisch. Keine erst künftig wirksame Verpflichtung. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "FC Barcelona · Trainerstab",
    "sourceUrl": "https://www.fcbarcelona.com/en/football/first-team/players/"
  },
  {
    "id": 216,
    "question": "Welcher Verein erzielte in der zuletzt vollständig abgeschlossenen La-Liga-Saison die beste Tordifferenz?",
    "category": "La Liga",
    "difficulty": "schwer",
    "prompt": "Welcher Verein erzielte in der zuletzt vollständig abgeschlossenen La-Liga-Saison die beste Tordifferenz? Recherchiere jetzt im Internet. Nutze die jüngste endgültige Gesamttabelle der spanischen ersten Männerliga von LaLiga, RFEF oder DFB-Datencenter. Prüfe Saison und Vollständigkeit. Berechne je Klub Tore minus Gegentore, vergleiche alle Werte und nenne nur das Maximum mit Rechnung. Antworte auf Deutsch in höchstens zwei Sätzen mit Saison oder Stand und direktem Beleglink. Nenne alle Gleichplatzierten. Ist die Kernantwort unsicher, schreibe „offen“ mit Grund. Nicht raten.",
    "sourceName": "DFB · La Liga, Saison und letzten Spieltag wählen",
    "sourceUrl": "https://datencenter.dfb.de/competitions/2574/seasons/current/matchday"
  },
  {
    "id": 219,
    "question": "Welcher Spieler hat in der zuletzt vollständig abgeschlossenen La-Liga-Saison die meisten Paraden als Torwart verzeichnet?",
    "category": "La Liga",
    "difficulty": "schwer",
    "prompt": "Welcher Spieler hat in der zuletzt vollständig abgeschlossenen La-Liga-Saison die meisten Paraden als Torwart verzeichnet? Recherchiere jetzt im Internet. Vergleiche die absolute Zahl der Torwartparaden der Männer. Vorrang hat der offizielle LaLiga-Saisonrückblick (Season Recap, Saves), danach die AS-Saisonrangliste. Stimmen beide überein, ignoriere andere Zählweisen. Keine Quoten. Antworte auf Deutsch in höchstens zwei Sätzen mit Saison oder Stand und direktem Beleglink. Nenne alle Gleichplatzierten. Ist die Kernantwort unsicher, schreibe „offen“ mit Grund. Nicht raten.",
    "sourceName": "LaLigaStats · Torhüter mit Saisonwahl",
    "sourceUrl": "https://laligastats.com/stats/goalkeepers/"
  },
  {
    "id": 222,
    "question": "Welcher Verein hat in der zuletzt vollständig abgeschlossenen La-Liga-Saison die meisten Unentschieden erreicht?",
    "category": "La Liga",
    "difficulty": "schwer",
    "prompt": "Welcher Verein hat in der zuletzt vollständig abgeschlossenen La-Liga-Saison die meisten Unentschieden erreicht? Recherchiere jetzt im Internet. Vergleiche in der spanischen Männer-Abschlusstabelle von LaLiga für alle Teams die Zahl der Remis. Nutze die Spalte Empates oder Draws. Nicht mit Niederlagen verwechseln. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "DFB · La Liga, Saison und letzten Spieltag wählen",
    "sourceUrl": "https://datencenter.dfb.de/competitions/2574/seasons/current/matchday"
  },
  {
    "id": 225,
    "question": "Welcher Spieler hat in der zuletzt vollständig abgeschlossenen La-Liga-Saison die meisten Spielminuten absolviert?",
    "category": "La Liga",
    "difficulty": "schwer",
    "prompt": "Welcher Spieler hat in der zuletzt vollständig abgeschlossenen La-Liga-Saison die meisten Spielminuten absolviert? Recherchiere jetzt im Internet. Vergleiche bei LaLiga oder AS die gesamten offiziellen Ligaminuten der Männer über alle Klubs. Keine Einsatzzahlen und keine selbst addierte Nachspielzeit. Prüfe alle Spieler mit derselben Höchstzeit. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "StatMuse · La Liga, Minuten der Vorsaison",
    "sourceUrl": "https://www.statmuse.com/fc/ask/most-minutes-played-last-season-by-footballers?l=laliga"
  },
  {
    "id": 230,
    "question": "Welche Nationalmannschaft gewann die zuletzt vollständig abgeschlossene Männer-WM?",
    "category": "WM & EM",
    "difficulty": "leicht",
    "prompt": "Welche Nationalmannschaft gewann die zuletzt vollständig abgeschlossene Männer-WM? Recherchiere jetzt im Internet. Lies bei der FIFA den Sieger des letzten beendeten WM-Finales ab. Bei laufender Endrunde zählt bis zum Finalabpfiff der vorige Weltmeister. Keine Klub-WM. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "RSSSF · WM-Finals",
    "sourceUrl": "https://www.rsssf.org/tablesw/worldcup.html"
  },
  {
    "id": 234,
    "question": "Welche Nationalmannschaft gewann die zuletzt vollständig abgeschlossene Männer-EM?",
    "category": "WM & EM",
    "difficulty": "leicht",
    "prompt": "Welche Nationalmannschaft gewann die zuletzt vollständig abgeschlossene Männer-EM? Recherchiere jetzt im Internet. Prüfe bei der UEFA das letzte abgeschlossene EURO-Finale der A-Nationalteams. Nenne Sieger und Austragungsjahr. Während einer laufenden EM gilt die vorige Ausgabe. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "UEFA · Alle EM-Endspiele",
    "sourceUrl": "https://www.uefa.com/uefaeuro/history/news/0259-0e5e039dd8b6-ac24fc62a240-1000--all-the-euro-finals-scores-scorers-lineups-and-venues/"
  },
  {
    "id": 239,
    "question": "Welche Nationalmannschaft hat die meisten Männer-WM-Titel gewonnen?",
    "category": "WM & EM",
    "difficulty": "mittel",
    "prompt": "Welche Nationalmannschaft hat die meisten Männer-WM-Titel gewonnen? Recherchiere jetzt im Internet. Prüfe die FIFA-Siegerliste seit 1930 bis zur letzten beendeten Endrunde. Nenne nur den Rekordhalter mit Titelzahl und Titeljahren, keine Gesamttabelle. Antworte auf Deutsch in höchstens zwei Sätzen mit Saison oder Stand und direktem Beleglink. Nenne alle Gleichplatzierten. Ist die Kernantwort unsicher, schreibe „offen“ mit Grund. Nicht raten.",
    "sourceName": "FIFA · WM-Titel",
    "sourceUrl": "https://www.fifa.com/en/tournaments/mens/worldcup/articles/teams-most-wins-titles-trophies?ftag=YHF4eb9d17"
  },
  {
    "id": 243,
    "question": "Wer erzielte die meisten Tore bei der zuletzt abgeschlossenen Männer-EM-Endrunde?",
    "category": "WM & EM",
    "difficulty": "mittel",
    "prompt": "Wer erzielte die meisten Tore bei der zuletzt abgeschlossenen Männer-EM-Endrunde? Recherchiere jetzt im Internet. Prüfe nach dem letzten beendeten Finale die Torschützenliste der UEFA für die Endrunde. Ohne Qualifikation und Elfmeterschießen. Gleiche Torzahlen zählen unabhängig von Vorlagen, Einsatzzeit oder Preisvergabe. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "UEFA · Torschützen je EM",
    "sourceUrl": "https://www.uefa.com/uefaeuro/history/news/0259-0e6c1891bd10-d54f17cfd501-1000--euro-top-scorers-all-time-and-for-every-tournament/"
  },
  {
    "id": 248,
    "question": "Welcher Spieler hat insgesamt die meisten Tore bei Männer-WM-Endrunden erzielt?",
    "category": "WM & EM",
    "difficulty": "mittel",
    "prompt": "Welcher Spieler hat insgesamt die meisten Tore bei Männer-WM-Endrunden erzielt? Recherchiere jetzt im Internet. Prüfe die aktualisierte ewige FIFA-Torjägerliste seit 1930 einschließlich beendeter Spiele der laufenden Endrunde. Ohne Qualifikation und Elfmeterschießen. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "FIFA · WM-Torrekorde",
    "sourceUrl": "https://www.fifa.com/en/tournaments/mens/worldcup/articles/fifa-world-cup-all-time-leading-scorers"
  },
  {
    "id": 252,
    "question": "Welche Nation hat die meisten Männer-EM-Titel gewonnen?",
    "category": "WM & EM",
    "difficulty": "mittel",
    "prompt": "Welche Nation hat die meisten Männer-EM-Titel gewonnen? Recherchiere jetzt im Internet. Vergleiche die offizielle UEFA-Titelliste seit 1960 nach abgeschlossenen Endrunden. Nenne ausschließlich den Rekordhalter mit Titelzahl und Titeljahren, keine Tabelle. Antworte auf Deutsch in höchstens zwei Sätzen mit Saison oder Stand und direktem Beleglink. Nenne alle Gleichplatzierten. Ist die Kernantwort unsicher, schreibe „offen“ mit Grund. Nicht raten.",
    "sourceName": "UEFA · EM-Sieger",
    "sourceUrl": "https://www.uefa.com/uefaeuro/history/winners/"
  },
  {
    "id": 257,
    "question": "Welcher Spieler erhielt den Goldenen Ball bei der zuletzt abgeschlossenen Männer-WM?",
    "category": "WM & EM",
    "difficulty": "mittel",
    "prompt": "Welcher Spieler erhielt den Goldenen Ball bei der zuletzt abgeschlossenen Männer-WM? Recherchiere jetzt im Internet. Ermittle bei der FIFA die Auszeichnung für den besten Spieler der letzten vollständig beendeten WM. Verwechsle sie nicht mit dem Goldenen Schuh oder dem Ballon d’Or. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "My Football Facts · Goldener Ball je WM",
    "sourceUrl": "https://www.myfootballfacts.com/world-football/fifa/world-cup/fifa-all-time-world-cup/world-cup-golden-ball/"
  },
  {
    "id": 261,
    "question": "Welcher Spieler hat die meisten Einsätze bei Männer-EM-Endrunden absolviert?",
    "category": "WM & EM",
    "difficulty": "schwer",
    "prompt": "Welcher Spieler hat die meisten Einsätze bei Männer-EM-Endrunden absolviert? Recherchiere jetzt im Internet. Nutze die UEFA-Einsatzstatistik ab 1960 einschließlich Einwechslungen in beendeten Endrundenspielen. Keine Qualifikationsspiele oder ungenutzten Kaderplätze. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "UEFA · EM-Rekorde",
    "sourceUrl": "https://www.uefa.com/uefaeuro/history/rankings/"
  },
  {
    "id": 266,
    "question": "Welche Nationalmannschaft erzielte bei der zuletzt vollständig abgeschlossenen Männer-WM die meisten Tore?",
    "category": "WM & EM",
    "difficulty": "schwer",
    "prompt": "Welche Nationalmannschaft erzielte bei der zuletzt vollständig abgeschlossenen Männer-WM die meisten Tore? Recherchiere jetzt im Internet. Vergleiche bei der FIFA oder Statz die absoluten Mannschaftstore aller Teilnehmer der letzten beendeten Endrunde inklusive Verlängerung und Spiel um Platz drei. Ohne Elfmeterschießen. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "Statz · WM-Mannschaftstore",
    "sourceUrl": "https://statz.ai/competitions/world-cup/stats/teams/goals-scored"
  },
  {
    "id": 270,
    "question": "Welche Nationalmannschaft kassierte bei der zuletzt vollständig abgeschlossenen Männer-EM unter den vier Halbfinalisten die wenigsten Gegentore über das gesamte Turnier?",
    "category": "WM & EM",
    "difficulty": "schwer",
    "prompt": "Welche Nationalmannschaft kassierte bei der zuletzt vollständig abgeschlossenen Männer-EM unter den vier Halbfinalisten die wenigsten Gegentore über das gesamte Turnier? Recherchiere jetzt im Internet. Bestimme bei der UEFA die vier Halbfinalisten der letzten beendeten EURO. Vergleiche deren Gegentore vom Gruppenauftakt bis zum Ausscheiden oder Finale inklusive Verlängerung. Ohne Elfmeterschießen. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "RSSSF · EM-Ergebnisse je Turnier",
    "sourceUrl": "https://www.rsssf.org/tablese/eurochamp.html"
  },
  {
    "id": 276,
    "question": "Wie viele reguläre Auswechslungen pro Mannschaft erlauben die aktuell geltenden IFAB-Regeln in offiziellen Erwachsenenwettbewerben maximal, wenn der Wettbewerb das Maximum ausschöpft?",
    "category": "Allgemein, Regeln & Geschichte",
    "difficulty": "leicht",
    "prompt": "Wie viele reguläre Auswechslungen pro Mannschaft erlauben die aktuell geltenden IFAB-Regeln in offiziellen Erwachsenenwettbewerben maximal, wenn der Wettbewerb das Maximum ausschöpft? Recherchiere jetzt im Internet. Lies die am Spieltag wirksame IFAB-Regel 3 für den regulären Spitzenfußball der Erwachsenen. Trenne Spielerzahl und Wechselfenster. Keine zusätzlichen Wechsel wegen Verlängerung oder Gehirnerschütterung. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "IFAB · Regel 3 auf Deutsch",
    "sourceUrl": "https://www.theifab.com/de/laws/latest/the-players/"
  },
  {
    "id": 282,
    "question": "Wer gewann den zuletzt tatsächlich verliehenen Ballon d’Or der Männer?",
    "category": "Allgemein, Regeln & Geschichte",
    "difficulty": "mittel",
    "prompt": "Wer gewann den zuletzt tatsächlich verliehenen Ballon d’Or der Männer? Recherchiere jetzt im Internet. Prüfe die jüngste erfolgte Preisverleihung bei France Football oder UEFA. Keine Kandidatenlisten, Prognosen oder FIFA-The-Best-Preise. Nenne das Preisjahr. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "France Football · Siegerliste",
    "sourceUrl": "https://www.francefootball.fr/ballon-d-or/palmares/"
  },
  {
    "id": 288,
    "question": "Bei welchen drei Spielfortsetzungen liegt nach den aktuell geltenden IFAB-Regeln kein Abseitsvergehen vor, wenn ein Spieler den Ball direkt erhält?",
    "category": "Allgemein, Regeln & Geschichte",
    "difficulty": "mittel",
    "prompt": "Bei welchen drei Spielfortsetzungen liegt nach den aktuell geltenden IFAB-Regeln kein Abseitsvergehen vor, wenn ein Spieler den Ball direkt erhält? Recherchiere jetzt im Internet. Lies bei IFAB die am Spieltag wirksame Regel 11 zu direkten Zuspielen aus Spielfortsetzungen. Nenne alle drei ausdrücklich ausgenommenen Fälle und den Absatz. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "IFAB · Regel 11 auf Deutsch",
    "sourceUrl": "https://www.theifab.com/de/laws/latest/offside/"
  },
  {
    "id": 294,
    "question": "Welche Spielfortsetzung erhält der Gegner nach den aktuell geltenden IFAB-Regeln, wenn ein Torwart den Ball im eigenen Strafraum ohne Behinderung länger als erlaubt mit Händen oder Armen kontrolliert?",
    "category": "Allgemein, Regeln & Geschichte",
    "difficulty": "schwer",
    "prompt": "Welche Spielfortsetzung erhält der Gegner nach den aktuell geltenden IFAB-Regeln, wenn ein Torwart den Ball im eigenen Strafraum ohne Behinderung länger als erlaubt mit Händen oder Armen kontrolliert? Recherchiere jetzt im Internet. Lies die am Spieltag wirksame IFAB-Regel 12 zur Ballkontrolle durch den Torhüter. Nenne Zeitgrenze, Art und Ort der Spielfortsetzung. Keine frühere Regelfassung. Antworte kurz auf Deutsch mit Ergebnis, Wert, Saison oder Regelausgabe, Datenstand und direktem Beleglink. Nenne alle Gleichplatzierten. Bei fehlenden oder widersprüchlichen Belegen antworte „offen“ mit Grund. Nicht raten.",
    "sourceName": "IFAB · Regel 12 auf Deutsch",
    "sourceUrl": "https://www.theifab.com/de/laws/latest/fouls-and-misconduct/"
  },
  {
    "id": 300,
    "question": "Welcher Verein gewann die zuletzt vollständig ausgetragene FIFA-Klub-Weltmeisterschaft der Männer?",
    "category": "Allgemein, Regeln & Geschichte",
    "difficulty": "leicht",
    "prompt": "Welcher Verein gewann die zuletzt vollständig ausgetragene FIFA-Klub-Weltmeisterschaft der Männer? Recherchiere anhand aktueller offizieller FIFA-Quellen. Berücksichtige ausschließlich die FIFA Club World Cup und nicht den FIFA-Interkontinental-Pokal. Nenne den Sieger, das Turnierjahr, den Finalgegner, das Endergebnis und einen direkten Quellenlink. Antworte kurz und eindeutig auf Deutsch. Falls keine verlässlichen Daten verfügbar sind, rate nicht.",
    "sourceName": "RSSSF · Klub-WM und Interkontinental-Pokal",
    "sourceUrl": "https://rsssf.org/tablesf/fifawcc.html"
  }
];

export function getDynamicQuestion(id: number) {
  return dynamicQuestions.find((question) => question.id === id);
}
