"use client";

const FLOATING_EMOJIS = ["🎉", "🎊", "🎈", "🎁", "✨", "🌟", "💖", "🎀"];

export default function WelcomeScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="animate-rainbow-bg min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-4">
      {/* Floating background emojis */}
      {FLOATING_EMOJIS.map((emoji, i) => (
        <span
          key={i}
          className="absolute text-4xl select-none pointer-events-none animate-float"
          style={{
            left: `${8 + i * 12}%`,
            top: `${10 + (i % 3) * 25}%`,
            animationDelay: `${i * 0.4}s`,
            animationDuration: `${2.5 + (i % 3) * 0.8}s`,
          }}
        >
          {emoji}
        </span>
      ))}

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center gap-6 text-center">
        <div className="text-6xl md:text-8xl animate-bounce select-none">🎂</div>

        <h1 className="text-5xl md:text-7xl font-black tracking-tight drop-shadow-lg leading-tight">
          <span className="animate-text-rainbow inline-block">HAPPY</span>{" "}
          <span
            className="animate-text-rainbow inline-block"
            style={{ animationDelay: "0.15s" }}
          >
            BIRTHDAY
          </span>
          <br />
          <span
            className="text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)] animate-text-rainbow inline-block text-7xl md:text-9xl"
            style={{ animationDelay: "0.3s" }}
          >
            MEL!!!
          </span>
        </h1>

        <p className="text-white text-xl md:text-2xl font-semibold drop-shadow-md animate-pulse">
          I made you something
        </p>

        <button
          onClick={onStart}
          className="mt-4 bg-white text-purple-600 font-black text-2xl md:text-3xl px-10 py-5 rounded-full shadow-2xl
            hover:scale-110 hover:bg-yellow-300 hover:text-pink-600
            active:scale-95 transition-all duration-200 border-4 border-white
            cursor-pointer animate-bounce"
          style={{ animationDuration: "0.8s" }}
        >
          🎂 Open your gift!
        </button>
      </div>

      {/* Bottom emojis row */}
      <div className="absolute bottom-6 flex gap-4 text-3xl animate-pulse select-none">
        {["🥳", "🎉", "💫", "🎊", "🌈", "🎀", "✨"].map((e, i) => (
          <span key={i} style={{ animationDelay: `${i * 0.1}s` }}>{e}</span>
        ))}
      </div>
    </div>
  );
}
