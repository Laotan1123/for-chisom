"use client";
import { useState, useEffect } from "react";

export default function Page() {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);
  const yesButtonSize = noCount * 20 + 16;

  // Theme state: read from localStorage or system preference
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem("theme");
      if (saved) return saved === "dark";
    } catch (e) {
      /* ignore */
    }
    return typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    try {
      document.documentElement.classList.toggle("dark", isDark);
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch (e) {
      // ignore
    }
  }, [isDark]);

  const handleNoClick = () => {
    setNoCount(noCount + 1);
  };

  const getNoButtonText = () => {
    const phrases = [
      "No",
      "Are you sure?",
      "Why nauuuu?",
      "What if I asked really nicely?",
      "Pretty please",
      "With a chocolate rice cake on top",
      "How about a forehead kiss?",
      "Mamaaaaaaa",
      "Snookums",
      "Chai so you're doing me like this?",
      "PLEASE POOKIE",
      "But :*(",
      "I am going to die",
      "Yup im dead",
      "ok you're talking to Laotan's ghost",
      "please babe",
      ":((((",
      "PRETTY PLEASE",
      "Estoy muerto",
      "abi you want Igbo?",
      "biko nwa",
      "No :(",
    ];

    return phrases[Math.min(noCount, phrases.length - 1)];
  };

  return (
    <div className="relative -mt-16 flex h-screen flex-col items-center justify-center">
      {/* Theme toggle (small, non-intrusive) */}
      <button
        aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
        title={isDark ? "Light" : "Dark"}
        onClick={() => setIsDark(!isDark)}
        className="absolute top-4 right-4 z-20 rounded-full p-2 text-sm shadow-md bg-white text-slate-800 dark:bg-gray-800 dark:text-slate-100"
      >
        {isDark ? "🌙" : "☀️"}
      </button>
      {yesPressed ? (
        <>
          <img src="https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif" />
          <div className="my-4 text-4xl font-bold">YAYYYYY!!! I knew you'd say yes, mama!! muaaaah;))</div>
        </>
      ) : (
        <>
          <img
            className="h-[200px]"
            src="https://gifdb.com/images/high/cute-love-bear-roses-ou7zho5oosxnpo6k.gif"
          />
          <h1 className="my-4 text-4xl">Chisom, would you be my Valentine?❤️</h1>
          <div className="flex items-center">
            <button
              className={`mr-4 rounded bg-green-500 px-4 py-2 font-bold text-white hover:bg-green-700`}
              style={{ fontSize: yesButtonSize }}
              onClick={() => setYesPressed(true)}
            >
              Yes
            </button>
            <button
              onClick={handleNoClick}
              className=" rounded bg-red-500 px-4 py-2 font-bold text-white hover:bg-red-700"
            >
              {noCount === 0 ? "No" : getNoButtonText()}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
