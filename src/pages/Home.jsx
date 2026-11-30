import { ViewCarousel } from '@mui/icons-material'
import EventCard from '../components/layout/EventCard'
import { Container } from '@mui/material'
import { useState } from 'react'

function Home() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="home">
        {/* Home Banner */}
        <Container maxWidth={false} className="bg-blue-950 text-lg-start text-xl font-bold p-5 w-full h-100" >
          {/* 
            <img src="src/assets/BannerEPAI.png" alt="EventPulseAI" className="w-full h-100 "/> */}
          <div className="text-5xl font-bold mb-4  text-white">
            <h1>Welcome to EventPulse AI</h1>

            <div className="text-3xl font-bold mb-4 text-blue-400">
              <p>Book Your tickets</p>
            </div>
            <div className="text-3xl font-bold mb-4 text-white">
              <p>Anywhere, Anytime.</p>
            </div>
          </div>
          <div className="text-white">
            <p>Your Gateway to Amazing Events!</p>
            <p>Fast, Easy, and Reliable!</p>
          </div>
        </Container >
      </div>
      {/* Recent events */}
      <ViewCarousel className="text-blue-400 text-3xl font-bold mb-4" />
      <h2 className="text-blue-400 text-3xl font-bold mb-4">Trending Searches</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <EventCard />
        <EventCard />
        <EventCard />
        <EventCard />
      </div>

      {/* Top Events */}
      <ViewCarousel className="text-blue-400 text-3xl font-bold mb-4" />
      <h2 className="text-blue-400 text-3xl font-bold mb-4">Happening This week</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <EventCard />
        <EventCard />
        <EventCard />
        <EventCard />

      </div>
      {/* Popular Events near to you */}
      <ViewCarousel className="text-blue-400 text-3xl font-bold mb-4" />
      <h2 className="text-blue-400 text-3xl font-bold mb-4">Popular Events Near You</h2>
      <div>
        <h2 className="text-blue-400 text-3xl font-bold mb-4">Concerts</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <EventCard />
          <EventCard />
          <EventCard />
          <EventCard />

        </div>

        <div>
          <h2 className="text-blue-400 text-3xl font-bold mb-4">Sports</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <EventCard />
            <EventCard />
            <EventCard />
            <EventCard />

          </div>
        </div >
        <div>
          <h2 className="text-blue-400 text-3xl font-bold mb-4">Arts & Culture</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <EventCard />
            <EventCard />
            <EventCard />
            <EventCard />
          </div>
        </div>
        <div>
          <h2 className="text-blue-400 text-3xl font-bold mb-4">Festivals</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <EventCard />
            <EventCard />
            <EventCard />
            <EventCard />
          </div>
        </div>

      </div>

    </>
  )
}

export default Home