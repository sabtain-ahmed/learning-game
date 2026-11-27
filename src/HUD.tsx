import { useGame } from "./store";
import type { Level } from "./questions";

const LEVELS: { id: Level; label: string; info: string; color: string }[] = [
  { id: "easy", label: "Easy", info: "Simple questions, 5 lives", color: "#22c55e" },
  { id: "medium", label: "Medium", info: "Harder questions, 3 lives", color: "#f59e0b" },
  { id: "hard", label: "Hard", info: "Tough questions, 2 lives", color: "#ef4444" },
];

const overlay: React.CSSProperties = {
  position: "absolute",
  inset: 0,
  background: "rgba(0,0,0,0.75)",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: 16,
  pointerEvents: "auto",
};

const btn: React.CSSProperties = {
  padding: "12px 32px",
  fontSize: 22,
  borderRadius: 10,
  border: "none",
  cursor: "pointer",
};

export default function HUD() {
  const { list, index, score, lives, level, status, feedback, start, restart, goMenu } =
    useGame();
  const q = list[index];

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        fontFamily: "system-ui, sans-serif",
        color: "white",
      }}
    >
      {/* Upar: score, level aur lives */}
      {status !== "menu" && (
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: 16,
            fontSize: 22,
            fontWeight: 700,
            textShadow: "0 2px 4px rgba(0,0,0,0.6)",
          }}
        >
          <div>Score: {score}</div>
          <div style={{ textTransform: "capitalize" }}>{level}</div>
          <div>Lives: {"❤️".repeat(Math.max(lives, 0))}</div>
        </div>
      )}

      {/* Question */}
      {status === "playing" && (
        <div style={{ textAlign: "center", marginTop: 10 }}>
          <div
            style={{
              display: "inline-block",
              background: "rgba(0,0,0,0.6)",
              padding: "12px 32px",
              borderRadius: 12,
              fontSize: 32,
              fontWeight: 700,
            }}
          >
            {q.text}
          </div>
          <div style={{ marginTop: 6, opacity: 0.8 }}>
            Question {index + 1} / {list.length}
          </div>
        </div>
      )}

      {/* Sahi / Galat feedback */}
      {feedback && (
        <div
          style={{
            position: "absolute",
            top: "35%",
            width: "100%",
            textAlign: "center",
            fontSize: 56,
            fontWeight: 800,
            color: feedback === "correct" ? "#22c55e" : "#ef4444",
            textShadow: "0 3px 6px rgba(0,0,0,0.6)",
          }}
        >
          {feedback === "correct" ? "Correct! ✔" : "Wrong ✖"}
        </div>
      )}

      {/* Neeche hint */}
      {status === "playing" && (
        <div
          style={{
            position: "absolute",
            bottom: 20,
            width: "100%",
            textAlign: "center",
            fontSize: 20,
            textShadow: "0 2px 4px rgba(0,0,0,0.7)",
          }}
        >

        </div>
      )}

      {/* START MENU */}
      {status === "menu" && (
        <div style={overlay}>
          <div style={{ fontSize: 56, fontWeight: 800 }}>Math Explorer 3D</div>
          <div style={{ fontSize: 22, opacity: 0.85, marginBottom: 8 }}>
            Choose your level
          </div>
          {LEVELS.map((l) => (
            <button
              key={l.id}
              onClick={() => start(l.id)}
              style={{
                ...btn,
                width: 300,
                background: l.color,
                color: "white",
                fontWeight: 700,
              }}
            >
              {l.label}
              <div style={{ fontSize: 14, fontWeight: 400 }}>{l.info}</div>
            </button>
          ))}
        </div>
      )}

      {/* Game khatam */}
      {(status === "won" || status === "lost") && (
        <div style={overlay}>
          <div style={{ fontSize: 48, fontWeight: 800 }}>
            {status === "won" ? "You Win! 🎉" : "Game Over 😢"}
          </div>
          <div style={{ fontSize: 28 }}>Final Score: {score}</div>
          <button onClick={restart} style={btn}>
           Play Again
          </button>
          <button onClick={goMenu} style={btn}>
            Menu
          </button>
        </div>
      )}
    </div>
  );
}