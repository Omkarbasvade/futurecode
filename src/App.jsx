import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/Heade'
import Home from './components/Home'
import Courses from './components/Courses'
import Projects from './components/Projects'
import Internship from './components/Internships'
import AboutSection from './components/About'
import ContactSection from './Contact'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header/>
      <Home/>
      <Courses/>
      <Projects/>
      <Internship/>
      <AboutSection/>
      <ContactSection/>
    </>
  )
}

export default App
