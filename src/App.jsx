import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Projects from "./components/Projects.jsx";
import Skills from "./components/Skills.jsx";
import Beyond from "./components/Beyond.jsx";
import Contact from "./components/Contact.jsx";

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Beyond />
        <Contact />
      </main>
      <footer className="footer">
        <div className="container">
          © 2026 Sourav Pandere. Built with curiosity and code.
        </div>
      </footer>
    </>
  );
}
