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
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 p-6">
        <div className="lg:col-span-3 space-y-10">
          <ViewCarousel className="text-blue-400 text-3xl font-bold mb-4" />
          <h2 className="text-blue-400 text-3xl font-bold mb-4">Trending Searches</h2>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <EventCard />
            <EventCard />
            <EventCard />
            <EventCard />
          </div>

          {/* Top Events */}
          <ViewCarousel className="text-blue-400 text-3xl font-bold mb-4" />
          <h2 className="text-blue-400 text-3xl font-bold mb-4">Happening This week</h2>
          <div className="grid grid-cols-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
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

              <div className="grid grid-cols-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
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
              <div className="grid grid-cols-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                <EventCard />
                <EventCard />
                <EventCard />
                <EventCard />
              </div>
            </div>

          </div>
        </div>
        <aside className="lg:col-span-1 space-y-5">  
            <div className="bg-blue-400 text-white p-4 rounded-lg shadow-md">
              <h3 className="text-xl font-bold mb-2">Discover Events</h3>
              <p>Explore a wide range of events happening in your area and beyond.</p>
            </div>      
        </aside >
      </div>



    </>
  )
}

export default Home