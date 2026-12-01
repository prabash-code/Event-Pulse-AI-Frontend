import React from 'react'
import EventCard from '../components/layout/EventCard'
import { ViewCarousel } from '@mui/icons-material'

const Festivals = () => {
  return (
    <div>
      <p>Festivals</p>
        <ViewCarousel className="text-blue-400 text-3xl font-bold mb-4" />
                <h2 className="text-blue-400 text-3xl font-bold mb-4">Happening This week</h2>
                <div className="grid grid-cols-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  <EventCard />
                  <EventCard />
                  <EventCard />
                  <EventCard />
      
                </div>
      
    </div>
  )
}

export default Festivals
