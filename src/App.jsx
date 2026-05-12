import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import ResumeButton from "./components/ResumeButton";

function App() {
  return (
    /* min-h-screen ensures the dark background covers the entire page */
    <div className="bg-slate-950 text-white min-h-screen overflow-x-hidden">
      <Navbar />
      
      {/* Using a main container to handle padding/spacing 
          instead of a centered div at the top level 
      */}
      <main className="flex flex-col items-center">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>

      {/* Floating or Footer Button */}
      <ResumeButton />
    </div>
  );
}

export default App;