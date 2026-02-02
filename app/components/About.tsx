"use client";

import React from "react";
import useScrollReveal from "../Hooks/useScrollReveal";

function About() {
  const { ref, visible } = useScrollReveal(300);

  return (
    <div
      ref={ref}
      className={`h-full bg-indigo-950/60 transition-all duration-700 ease-out
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}
      `}
    >
      <section className="flex flex-col md:flex-row items-center justify-between px-4 sm:px-6 md:px-16 py-35 md:py-42 gap-8">

        <div className="w-full md:w-1/2 flex flex-col justify-center items-center md:items-start text-center md:text-left space-y-4 md:space-y-6 max-w-full md:max-w-lg">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white/80">
            Dr. Maya Reynolds, PsyD
          </h2>

          <p className="text-lime-300 text-lg sm:text-xl md:text-3xl font-semibold">
            Licensed Clinical Psychologist
          </p>

          <p className="text-slate-200 text-base sm:text-lg md:text-xl max-w-full md:max-w-lg">
            I’m a licensed clinical psychologist based in Santa Monica, California,
            offering therapy for adults who feel overwhelmed by anxiety or the
            lingering effects of past experiences.
          </p>

          <button className="mt-4 px-6 sm:px-10 md:px-12 py-3 sm:py-4 bg-transparent text-white border-2 border-white/25 hover:bg-green-700 transition rounded-md w-auto md:w-auto">
            Get in Touch →
          </button>
        </div>

        <div className="w-full md:w-1/2 flex justify-center items-stretch">
          <img
            src="./images/Doctor.png"
            alt="Dr. Maya Reynolds Office"
            className="rounded-lg shadow-lg w-50 h-70 md:w-85 md:h-100"
          />
        </div>

      </section>
    </div>
  );
}

export default About;
