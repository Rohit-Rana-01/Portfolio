
import './App.css'
import Navbar from './Sections/Navbar.jsx'
import Home from './Sections/Home.jsx'
import Skills from './Sections/Skills.jsx'
import Project from './Sections/Project.jsx'
import Contact from './Sections/Contact.jsx'

function App() {
  return (
    <>
      <Navbar />
      <main className="mainbody">
        <Home />
        <Skills />
        <Project />
        <Contact />
      </main>
    </>
  )
}

export default App
