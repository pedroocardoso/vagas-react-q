import { Routes, Route } from 'react-router'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import VagaDetalhe from './pages/VagaDetalhe.jsx'
import PublicarVaga from './pages/PublicarVaga.jsx'
import Page404 from './pages/Page404.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import './App.css'


function App() {

  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route index element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/vaga/:id" element={<VagaDetalhe />} />
        <Route path="/publicar-vaga" element={<PublicarVaga />} />
        <Route path="*" element={<Page404 />} />
      </Routes>
    </>
  )
}

export default App
