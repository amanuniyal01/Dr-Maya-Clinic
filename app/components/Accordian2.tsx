"use client";

import React, { useState } from "react";
import { backgroundDetails } from "./constants";

function Accordian2() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <main className="px-4 sm:px-8 md:px-16 py-16 md:py-20 w-full">
      
      {/* Heading */}
      <div className="max-w-5xl mx-auto mb-12 md:mb-16 text-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
          My Professional Background
        </h1>
      </div>

   
      <div className="w-full max-w-5xl mx-auto space-y-6">
        {backgroundDetails.map((item, index) => (
          <div
            key={index}
            className="w-full border border-white/60 rounded-xl overflow-hidden bg-white/10"
          >
          
            <button
              onClick={() => toggleAccordion(index)}
              className="w-full flex items-center justify-between px-5 sm:px-6 md:px-8 py-5 sm:py-6
                         text-left text-white text-lg sm:text-xl md:text-2xl font-semibold
                         hover:bg-white/15 transition-colors duration-300"
            >
              <span className="pr-4">{item.title}</span>
              <span className="text-2xl sm:text-3xl font-bold">
                {openIndex === index ? "−" : "+"}
              </span>
            </button>

            {openIndex === index && (
              <div className="w-full px-5 sm:px-6 md:px-8 pb-6 sm:pb-8 text-gray-200 text-base sm:text-lg leading-relaxed">
                {item.content}
              </div>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}

export default Accordian2;
