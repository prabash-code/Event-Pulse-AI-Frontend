import './App.css'
import Home from './pages/Home'
import Concerts from './pages/Concerts'
import Sports from './pages/Sports'
import Arts from './pages/Arts'
import Festivals from './pages/Festivals'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import { Route, Routes } from 'react-router-dom'

function App() {


  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Concerts" element={<Concerts />} />
        <Route path="/Sports" element={<Sports />} />
        <Route path="/Arts" element={<Arts />} />
        <Route path="/Festivals" element={<Festivals />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
