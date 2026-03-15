"use client";

import { useState } from "react";
import WelcomeScreen from "@/components/WelcomeScreen";
import CakeScreen from "@/components/CakeScreen";
import CelebrationScreen from "@/components/CelebrationScreen";
import SonnyAngelScreen from "@/components/SonnyAngelScreen";

type Screen = "welcome" | "cake" | "celebrate" | "sonny";

export default function Home() {
  const [screen, setScreen] = useState<Screen>("welcome");

  return (
    <main className="min-h-screen w-full">
      {screen === "welcome" && (
        <WelcomeScreen onStart={() => setScreen("cake")} />
      )}
      {screen === "cake" && (
        <CakeScreen onComplete={() => setScreen("celebrate")} />
      )}
      {screen === "celebrate" && (
        <CelebrationScreen onNext={() => setScreen("sonny")} />
      )}
      {screen === "sonny" && <SonnyAngelScreen />}
    </main>
  );
}
