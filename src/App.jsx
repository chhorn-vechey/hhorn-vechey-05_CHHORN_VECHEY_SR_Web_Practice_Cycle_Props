import { useState } from 'react'
import NavbarComponent from './components/NavbarComponent'
import HomepageComponent from './components/HomepageComponent'
import { Routes, Route } from 'react-router-dom';
import AboutUsComponent from './components/AboutUsComponent';
import ContactUsComponent from './components/ContactUsComponent';


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <NavbarComponent />
      <Routes>
        <Route path="/" element={<HomepageComponent />} />
        <Route path="/about" element={<AboutUsComponent />} />
        <Route path="/contact" element={<ContactUsComponent />} />
      </Routes>
    </>
  )
}

export default App
