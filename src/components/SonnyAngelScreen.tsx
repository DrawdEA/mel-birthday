"use client";

import { useState } from "react";
import confetti from "canvas-confetti";

interface Angel {
  name: string;
  emoji: string;
  hat: string;
  color: string;
  message: string;
}

const ANGELS: Angel[] = [
  {
    name: "Bunny",
    emoji: "🐰",
    hat: "🎀",
    color: "#ffeef8",
    message: "soft, sweet, and full of love — just like you!",
  },
  {
    name: "Strawberry",
    emoji: "🍓",
    hat: "🍃",
    color: "#fff0f0",
    message: "cute, bright, and a little bit sweet — yep, that's you.",
  },
  {
    name: "Frog",
    emoji: "🐸",
    hat: "🌿",
    color: "#f0fff4",
    message: "chaotic and adorable. an icon, honestly.",
  },
  {
    name: "Bear",
    emoji: "🐻",
    hat: "🍯",
    color: "#fff8ee",
    message: "warm, cozy, and someone you always wanna hug.",
  },
  {
    name: "Angel",
    emoji: "👼",
    hat: "✨",
    color: "#f8f8ff",
    message: "radiant, precious, literally a heavenly being.",
  },
  {
    name: "Dinosaur",
    emoji: "🦕",
    hat: "🌿",
    color: "#f0fff0",
    message: "rare, one of a kind, and a total legend.",
  },
  {
    name: "Flower",
    emoji: "🌸",
    hat: "🌼",
    color: "#fff5fb",
    message: "in full bloom — gorgeous and glowing, always.",
  },
  {
    name: "Star",
    emoji: "⭐",
    hat: "💫",
    color: "#fffdf0",
    message: "bright enough to light up any room you walk into.",
  },
];

export default function SonnyAngelScreen() {
  const [phase, setPhase] = useState<"intro" | "box" | "shaking" | "open" | "revealed">("intro");
  const [angel, setAngel] = useState<Angel | null>(null);

  const handleOpenBox = () => {
    setPhase("shaking");
    setTimeout(() => {
      const picked = ANGELS[Math.floor(Math.random() * ANGELS.length)];
      setAngel(picked);
      setPhase("open");
      setTimeout(() => {
        setPhase("revealed");
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.5 },
          colors: ["#ff9ff3", "#ffeaa7", "#a29bfe", "#fd79a8", "#74b9ff"],
        });
      }, 350);
    }, 600);
  };

  const handleReroll = () => {
    setPhase("shaking");
    setTimeout(() => {
      const picked = ANGELS[Math.floor(Math.random() * ANGELS.length)];
      setAngel(picked);
      setPhase("open");
      setTimeout(() => {
        setPhase("revealed");
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.5 },
          colors: ["#ff9ff3", "#ffeaa7", "#a29bfe"],
        });
      }, 350);
    }, 600);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-yellow-100 via-pink-100 to-purple-100 px-4 relative overflow-hidden">
      {/* Soft background dots */}
      {["💛", "🩷", "🩵", "🌸", "✨", "💜"].map((e, i) => (
        <span
          key={i}
          className="absolute text-3xl select-none pointer-events-none opacity-30 animate-float"
          style={{
            left: `${8 + i * 15}%`,
            top: `${8 + (i % 3) * 28}%`,
            animationDelay: `${i * 0.5}s`,
          }}
        >
          {e}
        </span>
      ))}

      <div className="relative z-10 flex flex-col items-center gap-6 text-center max-w-sm w-full">

        {/* Intro */}
        {phase === "intro" && (
          <>
            <div className="text-5xl animate-bounce">🎁</div>
            <h2 className="text-3xl md:text-4xl font-black text-purple-700">
              one more thing...
            </h2>
            <div className="bg-white/80 rounded-3xl p-5 shadow-xl border-2 border-pink-200">
              <p className="text-gray-600 text-lg font-semibold leading-relaxed">
                diba request mo sakin is a {" "}
                <span className="text-pink-500 font-black">Sonny Angel</span>
                ... pero y'know, malayo
                <br />
                <br />
                So here&apos;s a virtual one instead lol
              </p>
            </div>
            <button
              onClick={() => setPhase("box")}
              className="bg-pink-400 text-white font-black text-xl px-8 py-4 rounded-full shadow-xl
                hover:scale-110 hover:bg-pink-500 active:scale-95 transition-all duration-200
                border-4 border-pink-300 cursor-pointer"
            >
              Open it! 🎀
            </button>
          </>
        )}

        {/* Box ready to open */}
        {(phase === "box" || phase === "shaking" || phase === "open") && (
          <div className="flex flex-col items-center gap-6">
            <h2 className="text-2xl md:text-3xl font-black text-purple-700">
              {phase === "shaking" ? "shaking... 🌀" : "tap to open your Sonny Angel!"}
            </h2>

            <button
              onClick={phase === "box" ? handleOpenBox : undefined}
              disabled={phase === "shaking" || phase === "open"}
              className={`relative transition-all duration-200 cursor-pointer disabled:cursor-default
                ${phase === "box" ? "hover:scale-110 active:scale-95" : ""}`}
            >
              {/* Box lid */}
              <div
                className={`w-40 h-10 rounded-t-xl flex items-center justify-center font-black text-2xl shadow-lg
                  ${phase === "open" ? "animate-box-open" : ""}
                  ${phase === "shaking" ? "animate-shake" : ""}
                `}
                style={{ background: "#FFD700", border: "3px solid #e6b800" }}
              >
                🎀
              </div>
              {/* Box body */}
              <div
                className={`w-40 h-44 rounded-b-xl flex flex-col items-center justify-center gap-2 shadow-xl
                  ${phase === "shaking" ? "animate-shake" : ""}
                `}
                style={{
                  background: "linear-gradient(135deg, #FFE066, #FFD700)",
                  border: "3px solid #e6b800",
                }}
              >
                <span className="text-5xl">?</span>
                <span className="text-yellow-800 font-bold text-sm">Sonny Angel</span>
                <span className="text-yellow-700 text-xs opacity-70">blind box</span>
              </div>
            </button>

            {phase === "box" && (
              <p className="text-pink-500 font-semibold animate-pulse text-sm">
                tap the box 👆
              </p>
            )}
          </div>
        )}

        {/* Revealed */}
        {phase === "revealed" && angel && (
          <div className="flex flex-col items-center gap-5 animate-pop-in">
            <h2 className="text-2xl md:text-3xl font-black text-purple-700">
              ✨ You got... ✨
            </h2>

            {/* Angel card */}
            <div
              className="w-52 rounded-3xl p-6 shadow-2xl border-4 border-pink-200 flex flex-col items-center gap-3"
              style={{ backgroundColor: angel.color }}
            >
              {/* Angel figure */}
              <div className="relative flex flex-col items-center">
                {/* Hat */}
                <span className="text-3xl -mb-1">{angel.hat}</span>
                {/* Head / face */}
                <div className="w-16 h-16 rounded-full bg-[#FDDBB4] border-4 border-[#f5c68a] flex items-center justify-center text-2xl shadow-md">
                  {angel.emoji}
                </div>
                {/* Body */}
                <div
                  className="w-14 h-16 rounded-b-3xl border-4 border-t-0 mt-0 shadow-sm flex items-end justify-center pb-2"
                  style={{
                    borderColor: "#f5c68a",
                    backgroundColor: "#FDDBB4",
                  }}
                >
                  <span className="text-xs opacity-50">✿</span>
                </div>
              </div>

              <div className="text-center">
                <p className="font-black text-gray-700 text-xl">{angel.name} Angel</p>
                <p className="text-gray-500 text-sm font-medium leading-snug mt-1 italic">
                  &ldquo;{angel.message}&rdquo;
                </p>
              </div>
            </div>

            <div className="flex gap-3 flex-wrap justify-center">
              <button
                onClick={handleReroll}
                className="bg-yellow-400 text-purple-700 font-black text-base px-5 py-3 rounded-full shadow-lg
                  hover:scale-110 hover:bg-yellow-300 active:scale-95 transition-all duration-200
                  border-4 border-yellow-500 cursor-pointer"
              >
                🎲 Open another one!
              </button>
            </div>

            <p className="text-pink-400 font-semibold text-sm">
              happy birthday mel
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
