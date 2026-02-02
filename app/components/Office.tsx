"use client";

import React from "react";
import useScrollReveal from "../Hooks/useScrollReveal"; 

function Office() {
 
  const { ref: textRef, visible: textVisible } = useScrollReveal(200);
  const { ref: imagesRef, visible: imagesVisible } = useScrollReveal(400);
  const { ref: mapRef, visible: mapVisible } = useScrollReveal(600);

  return (
    <section className="px-4 sm:px-6 md:px-16 py-24 bg-[#2f3e2f]/30">
      <div className="max-w-7xl mx-auto space-y-20">

        <div
          ref={textRef}
          className={`grid grid-cols-1 md:grid-cols-2 gap-16 items-center transition-all duration-700 ease-out transform ${
            textVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="space-y-8">
            <h2 className="text-5xl md:text-6xl font-bold text-white/75 leading-tight">
              Our Office
            </h2>

            <div className="space-y-6 text-gray-300 text-lg md:text-xl font-medium leading-relaxed">
              <p>
                Dr. Maya Reynolds’ Santa Monica office is a quiet, private space
                designed to help clients feel grounded and at ease from the moment
                they arrive.
              </p>

              <p>
                Filled with natural light and thoughtfully arranged, the office
                offers a calm and welcoming environment where clients can slow
                down, reflect, and feel supported.
              </p>

              <p>
                In-person sessions are available in Santa Monica, with secure
                telehealth options across California.
              </p>
            </div>
          </div>

          
          <div
            ref={imagesRef}
            className={`grid grid-cols-1 sm:grid-cols-2 gap-6 transition-all duration-700 ease-out transform ${
              imagesVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <img
              src="/images/office1.jpeg"
              alt="Therapy office interior"
              className="h-80 w-full rounded-2xl object-cover shadow-lg transition-transform duration-300 hover:scale-[1.03]"
            />

            <img
              src="/images/office2.jpeg"
              alt="Comfortable therapy seating"
              className="h-80 w-full rounded-2xl object-cover shadow-lg transition-transform duration-300 hover:scale-[1.03] sm:translate-y-8"
            />
          </div>
        </div>

  
        <div
          ref={mapRef}
          className={`w-full transition-all duration-700 ease-out transform ${
            mapVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="relative w-full h-[300px] md:h-[420px] rounded-2xl overflow-hidden shadow-xl">
            <iframe
              title="Office Location Map"
              src="https://www.google.com/maps?q=Santa%20Monica%20CA&output=embed"
              className="absolute inset-0 w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <p className="mt-4 text-center text-sm md:text-base text-gray-300">
            Located in Santa Monica, California · In-person & Telehealth Sessions Available
          </p>
        </div>

      </div>
    </section>
  );
}

export default Office;
