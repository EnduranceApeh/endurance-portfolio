import { Routes, Route } from 'react-router-dom';

import Navbar from './components/layout/Navbar';
import Sidebar from './components/layout/Sidebar';

import Home from './components/pages/Home';
import Works from './components/pages/Works';
import About from './components/pages/About';
import Contact from './components/pages/Contact';
import './App.css'

function App() {
  
  return (
    <>
      <Navbar />
      <Sidebar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/works" element={<Works />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  )
}

export default App
