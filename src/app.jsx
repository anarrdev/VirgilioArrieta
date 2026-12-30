import { HashRouter, Routes, Route, Navigate } from 'react-router-dom'

import Navbar from './navbar'
import Footer from './footer'

import Home from './pages/Home'
import Biografia from './pages/Biografia'
import Musica from './pages/Musica'

import PaginaCancion from './Elements/PaginaCancion'

function App() {
  
  return (
    <HashRouter>
      <div className='pagina-general'>
        <Navbar />

        <Routes>
          <Route path="*" element={<Navigate to="/" />} />
          <Route path='/' element={<Home />} />
          <Route path='/biografia' element={<Biografia />} />
          <Route path='/musica' element={<Musica />} />
          
          <Route path="/cancion/:slug" element={<PaginaCancion/>} />
        </Routes>

        <Footer />
      </div>
    </HashRouter>
  )
}

export default App