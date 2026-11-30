import './App.css'
import Home from './pages/Home'
import Navbar from './components/layout/Navbar'
import EventCard from './components/layout/EventCard'
import { Route, Routes } from 'react-router-dom'

function App() {
 

  return (
    <>
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/Concerts" element={<EventCard />} />
  <Route path="/Sports" element={<EventCard />} />
  <Route path="/Arts" element={<EventCard />} />
  <Route path="/Festivals" element={<EventCard />} />
</Routes>
    </>
  )
}

export default App
