"use client";

import React from "react";
import useScrollReveal from "../Hooks/useScrollReveal";

function Specialist() {
  const { ref: card1Ref, visible: card1Visible } = useScrollReveal(200);
  const { ref: card2Ref, visible: card2Visible } = useScrollReveal(400);
  const { ref: card3Ref, visible: card3Visible } = useScrollReveal(600);

  return (
    <section className="px-4 sm:px-8 md:px-16 py-16 md:py-24">
      <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold text-center text-white/80 mb-12 md:mb-20">
        Areas of Focus
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">

        <div
          ref={card1Ref}
          className={`flex flex-col contain-content items-center text-center p-6 sm:p-8 bg-white/70 border border-[#d6d1c8] rounded-2xl shadow-md transition-all duration-700 ease-out transform ${
            card1Visible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          <h3 className="font-semibold text-xl sm:text-2xl md:text-3xl text-[#2f3e2f]">
            Anxiety & Panic
          </h3>

          <p className="mt-4 text-sm sm:text-base md:text-lg font-semibold text-[#4b5a4b] max-w-xs">
            Support for chronic worry, panic attacks, overthinking, and feeling
            constantly on edge.
          </p>

          <img
            src="https://img.freepik.com/free-photo/pensive-woman-with-hands-clasped-sitting-bed-thinking-something_637285-1505.jpg"
            alt="Anxiety Therapy"
            className="mt-8 w-32 h-32 sm:w-40 sm:h-40 md:w-44 md:h-44 rounded-full object-cover ring-4 ring-white"
          />
        </div>

      
        <div
          ref={card2Ref}
          className={`flex flex-col items-center text-center p-6 sm:p-8 bg-white/70 border border-[#d6d1c8] rounded-2xl shadow-md transition-all duration-700 ease-out transform ${
            card2Visible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          <h3 className="font-semibold text-xl sm:text-2xl md:text-3xl text-[#2f3e2f]">
            Trauma & EMDR
          </h3>

          <p className="mt-4 text-sm sm:text-base md:text-lg font-semibold text-[#4b5a4b] max-w-xs">
            Trauma-informed therapy for single-incident and complex trauma,
            focused on safety and emotional regulation.
          </p>

          <img
            src="https://mentalhealthhope.com/wp-content/uploads/2021/12/how-to-recover-from-emotional-trauma-1030x687.jpg"
            alt="Trauma Therapy"
            className="mt-8 w-32 h-32 sm:w-40 sm:h-40 md:w-44 md:h-44 rounded-full object-cover ring-4 ring-white"
          />
        </div>

        <div
          ref={card3Ref}
          className={`flex contain-content flex-col items-center text-center p-6 sm:p-8 bg-white/70 border border-[#d6d1c8] rounded-2xl shadow-md transition-all duration-700 ease-out transform ${
            card3Visible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          <h3 className="font-semibold text-xl sm:text-2xl md:text-3xl text-[#2f3e2f]">
            Burnout & Perfectionism
          </h3>

          <p className="mt-4 text-sm sm:text-base md:text-lg font-semibold text-[#4b5a4b] max-w-xs">
            Therapy for professionals and creatives feeling exhausted,
            disconnected, or overwhelmed by constant pressure.
          </p>

          <img
            src="https://media.istockphoto.com/id/1205852013/photo/home-office.jpg?s=612x612&w=0&k=20&c=xs9YYJXY9o5nqp15WCv4Vzs06HohDr0aM02yTp_IzXE="
            alt="Burnout Therapy"
            className="mt-8 w-32 h-32 sm:w-40 sm:h-40 md:w-44 md:h-44 rounded-full object-cover ring-4 ring-white"
          />
        </div>

      </div>
    </section>
  );
}

export default Specialist;
