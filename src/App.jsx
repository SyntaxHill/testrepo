import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import PopularPlaces from './components/PopuPlace'
import SweetMemories from './components/Memories'
import ExploreMore from './components/Explore'
import Areas from './components/Areas'
import BookTickets from './components/Last'
import Footer from './components/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar/>
      <Hero/>
      <PopularPlaces/>
      <SweetMemories/>
      <ExploreMore/>
      <Areas/>
      <BookTickets/>
      <Footer/>
    </>
  )
}

export default App
    