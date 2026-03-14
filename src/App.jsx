import Background from './components/Background'
import './App.css'
import "./components/All.css"
import Nav from "./components/Nav.jsx"
import About from "./components/About.jsx"
import Home from "./components/Home.jsx"
import Skills from "./components/Skills.jsx"
import Education from "./components/education.jsx"
// import Projects from "./components/Projects.jsx"
// import Certificates from "./components/Certificates.jsx"
import Contact from "./components/Contact.jsx"
import Footer from "./components/Footer.jsx"

function App() {
  return (
    <>
      {/* <p id='home'></p> */}
      <Nav />
      <Home />
      <About />
      <Skills />
      <Education />
      {/* <Certificates /> */}
      {/* <Projects /> */}
      <Contact />
      <Footer />
      <Background />

    </>
  )
}

export default App