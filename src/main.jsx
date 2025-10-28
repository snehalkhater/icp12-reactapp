import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './component/Navbar/navbar.jsx'
import Home from './views/Home/home.jsx'
import About from './views/About/about.jsx'
import Contact from './views/Contact/contact.jsx'
import Footer from './component/Footer/footer.jsx'
createRoot(document.getElementById('root')).render(

  <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
    <Footer />
  </BrowserRouter>
)