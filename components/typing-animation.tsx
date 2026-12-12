"use client";

import { useEffect, useState } from "react";

// const greetings = [
//   "Hello, world!",
//   "Bonjour le monde !",
//   "Hallo, Welt!",
//   "Hola, mundo!",
//   "Ciao, mondo!",
//   "こんにちは世界！",
//   "你好，世界！",
//   "Привет, мир!",
// ];

const greetings = [
  // "Hello, world!",
  "Bonjour le monde !",
  "Hallo, Welt!",
  // "Привет, мир!",
];

export default function TypingAnimation() {
  const [greetingIndex, setGreetingIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentGreeting = greetings[greetingIndex];

    let delay = deleting ? 45 : 100;

    // Pause when a greeting has been fully typed
    if (!deleting && displayedText === currentGreeting) {
      delay = 1600;
    }

    // Pause before typing the next greeting
    if (deleting && displayedText === "") {
      delay = 400;
    }

    const timeout = setTimeout(() => {
      if (!deleting) {
        if (displayedText === currentGreeting) {
          setDeleting(true);
        } else {
          setDisplayedText(currentGreeting.slice(0, displayedText.length + 1));
        }
      } else {
        if (displayedText === "") {
          setDeleting(false);
          setGreetingIndex((prev) => (prev + 1) % greetings.length);
        } else {
          setDisplayedText(displayedText.slice(0, -1));
        }
      }
    }, delay);

    return () => clearTimeout(timeout);
  }, [displayedText, deleting, greetingIndex]);

  return (
    <span className="inline-flex items-center text-nowrap overflow-clip">
      <span>{displayedText}</span>

      <span
        className="ml-1 inline-block h-[1em] w-0.5 animate-pulse bg-current"
        aria-hidden="true"
      />
    </span>
  );
}
