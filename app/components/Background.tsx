"use client";

import { useRef } from "react";
import Accordian2 from "./Accordian2";
import useScrollReveal from "../Hooks/useScrollReveal"; 

export default function Background() {

  const { ref, visible } = useScrollReveal(200);

  return (
    <main className="bg-blue-500/40 px-6 sm:px-10 md:px-28 py-20">
      <div
        ref={ref}
        className={`transition-all duration-700 ease-out transform ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <Accordian2 />
      </div>
    </main>
  );
}
