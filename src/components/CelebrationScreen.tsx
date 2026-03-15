"use client";

import { useEffect } from "react";
import confetti from "canvas-confetti";

interface CelebrationScreenProps {
  onNext: () => void;
}

function fireConfetti() {
  const colors = ["#ff0080", "#ff8800", "#ffd700", "#00cc44", "#0088ff", "#9900ff", "#ffffff"];
  confetti({
    particleCount: 180,
    spread: 100,
    origin: { y: 0.5 },
    colors,
    ticks: 200,
  });
  setTimeout(() => {
    confetti({
      particleCount: 80,
      angle: 60,
      spread: 70,
      origin: { x: 0, y: 0.6 },
      colors,
    });
    confetti({
      particleCount: 80,
      angle: 120,
      spread: 70,
      origin: { x: 1, y: 0.6 },
      colors,
    });
  }, 200);
}

export default function CelebrationScreen({ onNext }: CelebrationScreenProps) {
  useEffect(() => {
    fireConfetti();
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-pink-400 via-yellow-300 to-purple-400 px-4 relative overflow-hidden">
      {/* Background chaos emojis */}
      {["🎉", "🎊", "💖", "✨", "🌟", "🎈", "🥳", "💫"].map((e, i) => (
        <span
          key={i}
          className="absolute text-5xl select-none pointer-events-none animate-float"
          style={{
            left: `${5 + i * 12}%`,
            top: `${5 + (i % 4) * 20}%`,
            animationDelay: `${i * 0.35}s`,
            animationDuration: `${2 + (i % 3) * 0.7}s`,
          }}
        >
          {e}
        </span>
      ))}

      <div className="relative z-10 flex flex-col items-center gap-6 text-center max-w-md">
        <div className="text-6xl md:text-8xl animate-bounce">🎉</div>

        <h1 className="text-5xl md:text-6xl font-black leading-tight drop-shadow-lg">
          <span className="animate-text-rainbow inline-block">YAY</span>{" "}
          <span className="animate-text-rainbow inline-block" style={{ animationDelay: "0.1s" }}>
            MEL!!!
          </span>
        </h1>

        {/* Message card */}
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-2xl border-4 border-pink-300 w-full">
          <p className="text-gray-700 text-lg md:text-xl font-semibold leading-relaxed">
            Hi Mel!
            <br />
            <br />
            Thanks for being my bestie these past 3 months so here&apos;s a quick lil gift I made for you
            <br />
            <br />
            Sorry ito lang yung kaya ng skills ko eh HAHAHAHAH I HOPE U APPRECIATE IT THOOOO ALSO MAHIRAP MAGREGALO NG MALAYUAN
            <br />
            <br />
            ANYWAYS TO MORE SPONTANEITY, DEEP TALKS, LIGALIG AND Y&apos;KNOW THE REST!! 🥂
          </p>
          <p className="mt-4 text-right text-pink-500 font-black text-lg">
            — Eddy
          </p>
        </div>

        <div className="flex gap-3 flex-wrap justify-center">
          <button
            onClick={fireConfetti}
            className="bg-white text-pink-600 font-black text-lg px-6 py-3 rounded-full shadow-xl
              hover:scale-110 hover:bg-pink-100 active:scale-95 transition-all duration-200
              border-4 border-pink-300 cursor-pointer"
          >
            🎊 More confetti!
          </button>

          <button
            onClick={onNext}
            className="bg-yellow-400 text-purple-700 font-black text-lg px-6 py-3 rounded-full shadow-xl
              hover:scale-110 hover:bg-yellow-300 active:scale-95 transition-all duration-200
              border-4 border-yellow-500 cursor-pointer animate-pulse"
          >
            but wait... 👀
          </button>
        </div>
      </div>
    </div>
  );
}
