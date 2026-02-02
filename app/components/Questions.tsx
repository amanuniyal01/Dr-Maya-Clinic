"use client";

import React from "react";
import Accordion from "./Accordian";
import useScrollReveal from "../Hooks/useScrollReveal";

function Questions() {
  const { ref: imageRef, visible: imageVisible } = useScrollReveal(200);
  const { ref: textRef, visible: textVisible } = useScrollReveal(400);

  return (
    <section className="w-full px-4 sm:px-6 md:px-16 py-20 bg-blue-900/50">
      <main className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
       
        <div
          ref={imageRef}
          className={`flex items-center justify-center transition-all duration-700 ease-out transform ${
            imageVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          <img
            src="https://t4.ftcdn.net/jpg/05/27/09/95/240_F_527099543_k8PMr68pAnJ270dh5r3xNbPkwZ3tStlS.jpg"
            alt="FAQ illustration"
            className="h-82 sm:h-80 md:h-[420px] w-auto max-w-[340px] md:max-w-md rounded-full object-cover md:object-contain shadow-[0_20px_60px_rgba(0,0,0,0.15)] ring-4 ring-white/30"
          />
        </div>

     
        <div
          ref={textRef}
          className={`w-full transition-all duration-700 ease-out transform ${
            textVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          <h1 className="mb-10 font-bold text-6xl text-white/70">FAQ</h1>

          
          <Accordion />
        </div>
      </main>
    </section>
  );
}

export default Questions;
