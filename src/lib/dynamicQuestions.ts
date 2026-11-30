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
    id: 4,
    question:
      "Wer ist aktuell Tabellenführer der 1. Fußball-Bundesliga der Männer?",
    category: "Bundesliga",
    difficulty: "leicht",
    prompt:
      "Wer ist aktuell Tabellenführer der 1. Fußball-Bundesliga der Männer? Recherchiere im Internet anhand der aktuellen offiziellen Tabelle. Nenne den Verein, die Punktzahl, den Datenstand und die Quelle. Antworte kurz und eindeutig auf Deutsch.",
    sourceName: "Offizielle Bundesliga-Tabelle",
    sourceUrl:
      "https://www.bundesliga.com/de/bundesliga/tabelle",
  },
];

export function getDynamicQuestion(id: number) {
  return dynamicQuestions.find(
    (question) => question.id === id
  );
}