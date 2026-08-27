import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/navbar'
import Home from './pages/home'
import Clubs from './pages/clubs'
import ClubDetails from './pages/clubdetails'
import MyClubs from './pages/myclubs'
import Activities from './pages/activites'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/clubs" element={<Clubs />} />
        <Route path="/clubs/:id" element={<ClubDetails />} />
        <Route path="/myclubs" element={<MyClubs />} />
        <Route path="/activities" element={<Activities />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App