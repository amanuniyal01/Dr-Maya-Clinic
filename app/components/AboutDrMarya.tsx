"use client";

import React from "react";
import useScrollReveal from "../Hooks/useScrollReveal";

export default function SupportPage() {
  const { ref: imageRef, visible: imageVisible } = useScrollReveal(200);
  const { ref: textRef, visible: textVisible } = useScrollReveal(400);

  return (
    <main className="bg-blue-100 px-4 sm:px-8 md:px-20 py-12 md:py-20">
      <section className="flex flex-col md:flex-row items-center gap-10 md:gap-16">


        <div
          ref={imageRef}
          className={`w-full md:w-1/2 flex justify-center transition-all duration-700 ease-out transform ${
            imageVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          <img
            src="https://plus.unsplash.com/premium_photo-1664644300813-cce9b5603706?w=600&auto=format&fit=crop&q=60"
            alt="Supportive Guidance"
            className="w-full max-w-md md:max-w-full h-auto rounded-2xl shadow-lg object-cover"
          />
        </div>

        <div
          ref={textRef}
          className={`w-full md:w-1/2 flex flex-col gap-6 sm:gap-8 p-6 sm:p-8 md:p-10 bg-purple-950/60 rounded-2xl transition-all duration-700 ease-out transform ${
            textVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
            You don’t have to face this alone
          </h1>

          <p className="text-white font-semibold text-base sm:text-lg">
            If you are struggling with any of these, there’s hope:
          </p>

          <ul className="list-disc list-inside text-white font-semibold text-base sm:text-lg space-y-2">
            <li>You are not defined by your past struggles.</li>
            <li>It’s okay to ask for support and guidance.</li>
            <li>Small steps toward healing are still progress.</li>
            <li>With the right support, you can feel balanced again.</li>
          </ul>

          <p className="text-white font-semibold text-base sm:text-lg">
            Together, we can navigate challenges, build resilience, and help you reconnect with yourself.
          </p>

          <a
            href="#contact"
            className="self-start px-6 py-3 bg-purple-700 hover:bg-purple-800 text-white font-bold rounded-lg shadow-md transition-colors duration-300"
          >
            Let’s Work Together
          </a>
        </div>

      </section>
    </main>
  );
}
