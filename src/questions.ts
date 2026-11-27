export type Question = {
  text: string;
  options: string[];
  correct: number; // sahi option ka index (0 se shuru)
};

export type Level = "easy" | "medium" | "hard";

export const questionsByLevel: Record<Level, Question[]> = {
  easy: [
    { text: "5 + 3 = ?", options: ["6", "7", "8", "9"], correct: 2 },
    { text: "10 - 4 = ?", options: ["5", "6", "7", "4"], correct: 1 },
    { text: "3 x 4 = ?", options: ["12", "7", "14", "10"], correct: 0 },
    { text: "20 / 5 = ?", options: ["5", "3", "4", "6"], correct: 2 },
    { text: "9 + 6 = ?", options: ["14", "15", "16", "13"], correct: 1 },
    { text: "7 x 2 = ?", options: ["12", "16", "14", "21"], correct: 2 },
    { text: "18 - 9 = ?", options: ["9", "8", "10", "7"], correct: 0 },
    { text: "6 x 6 = ?", options: ["30", "36", "42", "32"], correct: 1 },
  ],
  medium: [
    { text: "12 x 7 = ?", options: ["74", "84", "82", "96"], correct: 1 },
    { text: "56 / 8 = ?", options: ["6", "7", "8", "9"], correct: 1 },
    { text: "45 + 38 = ?", options: ["83", "73", "93", "81"], correct: 0 },
    { text: "100 - 37 = ?", options: ["63", "67", "73", "53"], correct: 0 },
    { text: "9 x 8 = ?", options: ["63", "72", "81", "64"], correct: 1 },
    { text: "144 / 12 = ?", options: ["10", "11", "12", "14"], correct: 2 },
    { text: "250 + 175 = ?", options: ["415", "425", "435", "325"], correct: 1 },
    { text: "15 x 4 = ?", options: ["45", "50", "60", "65"], correct: 2 },
  ],
  hard: [
    { text: "17 x 6 = ?", options: ["92", "102", "112", "96"], correct: 1 },
    { text: "13 x 13 = ?", options: ["159", "169", "179", "163"], correct: 1 },
    { text: "225 / 15 = ?", options: ["15", "14", "16", "25"], correct: 0 },
    { text: "7² + 3² = ?", options: ["52", "58", "49", "62"], correct: 1 },
    { text: "√144 = ?", options: ["11", "12", "14", "13"], correct: 1 },
    { text: "2³ x 5 = ?", options: ["30", "40", "80", "25"], correct: 1 },
    { text: "345 - 178 = ?", options: ["167", "177", "157", "267"], correct: 0 },
    { text: "48 x 5 = ?", options: ["220", "230", "240", "250"], correct: 2 },
  ],
};

// har level mein kitni lives milti hain
export const livesByLevel: Record<Level, number> = {
  easy: 5,
  medium: 3,
  hard: 2,
};