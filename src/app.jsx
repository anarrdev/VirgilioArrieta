import { HashRouter, Routes, Route, Navigate } from 'react-router-dom'

import Navbar from './navbar'
import Footer from './footer'

import Home from './pages/Home'
import Biografia from './pages/Biografia'
import Musica from './pages/Musica'

function App() {
  return (
    <HashRouter>
      <Navbar />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path="*" element={<Navigate to="/" />} />
        <Route path='/biografia' element={<Biografia />} />
        <Route path='/musica' element={<Musica />} />
      </Routes>

      <Footer />
    </HashRouter>
  )
}

export default App