import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import ResumeButton from "./components/ResumeButton";


function App() {
  return (
     <div style={{ textAlign: "center", marginTop: "100px" }}>
    <div className="bg-slate-950 text-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <ResumeButton />
      
    </div>
    </div>
  );
}

export default App;