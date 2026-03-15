"use client";

import { useState, useEffect } from "react";

interface CandleProps {
  isBlown: boolean;
  onBlow: () => void;
  color: string;
}

export default function Candle({ isBlown, onBlow, color }: CandleProps) {
  const [showSmoke, setShowSmoke] = useState(false);

  useEffect(() => {
    if (isBlown) {
      setShowSmoke(true);
      const t = setTimeout(() => setShowSmoke(false), 900);
      return () => clearTimeout(t);
    }
  }, [isBlown]);

  return (
    <button
      onClick={!isBlown ? onBlow : undefined}
      disabled={isBlown}
      className="relative flex flex-col items-center cursor-pointer group disabled:cursor-default select-none"
      aria-label="Blow out candle"
    >
      {/* Smoke */}
      {showSmoke && (
        <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-gray-300 opacity-60 animate-float-up pointer-events-none" />
      )}

      {/* Flame */}
      {!isBlown && (
        <div className="relative mb-0.5">
          {/* Outer flame */}
          <div
            className="w-4 h-6 rounded-full animate-flicker"
            style={{
              background: "linear-gradient(to top, #ff6600, #ffcc00, #fff9c4)",
              filter: "drop-shadow(0 0 6px #ff8800)",
            }}
          />
          {/* Inner flame core */}
          <div
            className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-3 rounded-full animate-flicker"
            style={{
              background: "linear-gradient(to top, #fff, #ffffaa)",
              animationDelay: "0.05s",
            }}
          />
        </div>
      )}

      {/* Blown indicator */}
      {isBlown && <div className="h-6 mb-0.5" />}

      {/* Candle body */}
      <div
        className="w-5 h-14 rounded-sm shadow-md transition-opacity duration-300"
        style={{ backgroundColor: color, opacity: isBlown ? 0.5 : 1 }}
      />

      {/* Wick */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0.5 rounded-full"
        style={{
          height: "6px",
          backgroundColor: "#333",
          bottom: "calc(100% - 6px - 3.5rem)",
        }}
      />

      {/* Hover glow when not blown */}
      {!isBlown && (
        <div className="absolute inset-0 rounded opacity-0 group-hover:opacity-30 transition-opacity duration-200 bg-yellow-200 pointer-events-none" />
      )}
    </button>
  );
}
