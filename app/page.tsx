import Navbar from "./components/Navbar";
import Office from "./components/Office";
import About from "./components/About";
import Specialist from "./components/Specialist";
import Questions from "./components/Questions";
import Background from "./components/Background";
import AboutDrMaya from "./components/AboutDrMarya";

export default function Home() {
  return (
    <main className="min-h-screen bg-blue-900/60">
      <Navbar />

      <section className="flex flex-col md:flex-row items-center gap-16 px-6 md:px-16 py-20">
        
        <div className="w-full md:w-1/2 flex justify-center">
  <img
    src="https://images.pexels.com/photos/8560018/pexels-photo-8560018.jpeg"
    className="rounded-full w-[200px] h-[200px] md:w-[420px] md:h-[420px] object-cover"
    alt="Supportive Guidance"
  />
</div>


       <div className="w-full md:w-1/2 flex flex-col justify-center items-center md:items-start text-center md:text-left space-y-6">
  
 

  
  <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white leading-snug md:leading-tight">
    Anxiety & Trauma Therapy <br /> in Santa Monica, CA
  </h1>



 
  <button className="mt-4 md:mt-6 inline-flex items-center gap-3 px-12 py-3 bg-transparent text-white/60 font-semibold border-2 shadow-lg hover:bg-white hover:text-blue-900 transition-all duration-300">
    Connect With Me →
  </button>
  
</div>


      </section>
      <AboutDrMaya/>
      <About/>
      <Specialist/>
      <Questions/>
      <Background/>
      <Office/>
    </main>
  );
}
