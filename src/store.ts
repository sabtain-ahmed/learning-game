import { create } from "zustand";
import { questionsByLevel, livesByLevel } from "./questions";
import type { Question, Level } from "./questions";
import { playCorrect, playWrong, playWin, playLose } from "./sound";
import { playerCommands } from "./playerState";

type Status = "menu" | "playing" | "won" | "lost";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

type GameState = {
  level: Level;
  list: Question[];
  index: number;
  score: number;
  lives: number;
  status: Status;
  feedback: "correct" | "wrong" | null;
  start: (level: Level) => void;
  answer: (choice: number) => void;
  restart: () => void;
  goMenu: () => void;
};

export const useGame = create<GameState>((set, get) => ({
  level: "easy",
  list: questionsByLevel.easy,
  index: 0,
  score: 0,
  lives: livesByLevel.easy,
  status: "menu",
  feedback: null,

  start: (level) => {
    playerCommands.reset = true;
    set({
      level,
      list: shuffle(questionsByLevel[level]),
      index: 0,
      score: 0,
      lives: livesByLevel[level],
      status: "playing",
      feedback: null,
    });
  },

  answer: (choice) => {
    const { index, score, lives, status, list } = get();
    if (status !== "playing") return;

    if (choice === list[index].correct) {
      const next = index + 1;
      const won = next >= list.length;
      set({
        score: score + 10,
        index: won ? index : next,
        status: won ? "won" : "playing",
        feedback: "correct",
      });
      if (won) playWin();
      else playCorrect();
    } else {
      const newLives = lives - 1;
      const lost = newLives <= 0;
      set({
        lives: newLives,
        status: lost ? "lost" : "playing",
        feedback: "wrong",
      });
      if (lost) playLose();
      else playWrong();
    }

    setTimeout(() => set({ feedback: null }), 1000);
  },

  restart: () => get().start(get().level),

  goMenu: () => set({ status: "menu", feedback: null }),
}));