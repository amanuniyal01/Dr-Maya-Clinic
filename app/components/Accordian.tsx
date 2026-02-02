"use client";

import React, { useState } from "react";
import { data } from "./constants";

function Accordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="w-full space-y-6">
      {data.map((item, index) => {
        const isOpen = openIndex === index;

        return (
          <div
            key={index}
            className="border-t-2 border-b-2 border-[#d6d1c8]"
          >
            <div
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="p-6 cursor-pointer flex justify-between items-center"
            >
              <h2 className="text-xl md:text-2xl font-semibold text-white">
                {item.title}
              </h2>

              <span className="text-3xl text-white select-none">
                {isOpen ? "−" : "+"}
              </span>
            </div>

            {isOpen && (
              <div className="px-10 pb-6">
                <p className="text-base md:text-lg font-medium text-white/40 leading-relaxed">
                  {item.content}
                </p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default Accordion;
