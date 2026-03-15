"use client";

import { useState, useEffect, useRef } from "react";
import Candle from "./Candle";

const CANDLE_COLORS = ["#ff6b6b", "#ff9f43", "#ffd32a", "#0be881", "#48dbfb", "#ff9ff3"];

interface CakeScreenProps {
  onComplete: () => void;
}

export default function CakeScreen({ onComplete }: CakeScreenProps) {
  const [blown, setBlown] = useState<boolean[]>(Array(6).fill(false));
  const firedRef = useRef(false);

  const blowCandle = (index: number) => {
    setBlown((prev) => {
      const next = [...prev];
      next[index] = true;
      return next;
    });
  };

  useEffect(() => {
    if (blown.every(Boolean) && !firedRef.current) {
      firedRef.current = true;
      const t = setTimeout(() => onComplete(), 900);
      return () => clearTimeout(t);
    }
  }, [blown, onComplete]);

  const allBlown = blown.every(Boolean);
  const remaining = blown.filter((b) => !b).length;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-purple-950 via-indigo-900 to-blue-900 px-4 relative overflow-hidden">
      {/* Stars bg */}
      {Array.from({ length: 20 }).map((_, i) => (
        <span
          key={i}
          className="absolute text-white opacity-40 animate-pulse select-none pointer-events-none"
          style={{
            fontSize: `${8 + (i % 4) * 4}px`,
            left: `${(i * 17 + 5) % 95}%`,
            top: `${(i * 13 + 3) % 40}%`,
            animationDelay: `${(i * 0.3) % 2}s`,
          }}
        >
          ✦
        </span>
      ))}

      <div className="relative z-10 flex flex-col items-center gap-6 w-full max-w-sm">
        {/* Counter */}
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white drop-shadow-md">
            {allBlown ? (
              <span className="animate-text-rainbow">✨ All blown! ✨</span>
            ) : (
              <>
                <span className="animate-text-rainbow">{remaining}</span>
                <span className="text-white/80"> candle{remaining !== 1 ? "s" : ""} left!</span>
              </>
            )}
          </h2>
          {!allBlown && (
            <p className="text-purple-300 text-lg mt-1 font-medium">
              Click each candle to blow it out 🌬️
            </p>
          )}
        </div>

        {/* Cake */}
        <div className="flex flex-col items-center w-full">
          {/* Candles row */}
          <div className="flex gap-4 justify-center mb-0">
            {CANDLE_COLORS.map((color, i) => (
              <Candle
                key={i}
                isBlown={blown[i]}
                onBlow={() => blowCandle(i)}
                color={color}
              />
            ))}
          </div>

          {/* Cake top tier */}
          <div
            className="w-64 h-12 rounded-t-lg shadow-lg relative overflow-hidden"
            style={{ background: "linear-gradient(135deg, #ff9ff3, #ffeaa7)" }}
          >
            <div className="absolute inset-0 flex items-center justify-center text-pink-700 font-black text-lg tracking-wide">
              Happy Birthday!
            </div>
            {/* Frosting drips */}
            {[10, 22, 36, 50, 64, 78, 90].map((left, i) => (
              <div
                key={i}
                className="absolute top-0 w-3 rounded-b-full bg-white/70"
                style={{ left: `${left}%`, height: `${8 + (i % 3) * 4}px` }}
              />
            ))}
          </div>

          {/* Cake middle tier */}
          <div
            className="w-72 h-16 shadow-md relative overflow-hidden"
            style={{ background: "linear-gradient(135deg, #a29bfe, #fd79a8)" }}
          >
            {/* Dots decoration */}
            {[8, 20, 32, 44, 56, 68, 80, 92].map((left, i) => (
              <div
                key={i}
                className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white/40"
                style={{ left: `${left}%` }}
              />
            ))}
          </div>

          {/* Cake bottom tier / base */}
          <div
            className="w-80 h-20 rounded-b-2xl shadow-xl relative overflow-hidden"
            style={{ background: "linear-gradient(135deg, #74b9ff, #0984e3)" }}
          >
            <div className="absolute inset-0 flex items-center justify-center text-white font-black text-2xl tracking-widest opacity-30">
              🎂🎂🎂
            </div>
            {/* Frosting drips on top edge */}
            {[6, 18, 30, 42, 54, 66, 78, 90].map((left, i) => (
              <div
                key={i}
                className="absolute top-0 w-4 rounded-b-full bg-white/50"
                style={{ left: `${left}%`, height: `${10 + (i % 4) * 3}px` }}
              />
            ))}
          </div>

          {/* Cake plate */}
          <div className="w-96 h-5 rounded-full shadow-lg bg-gradient-to-r from-yellow-200 via-white to-yellow-200" />
        </div>

        {/* Hint */}
        {!allBlown && (
          <p className="text-purple-400/70 text-sm font-medium animate-pulse">
            tap a candle 👆
          </p>
        )}
      </div>
    </div>
  );
}
