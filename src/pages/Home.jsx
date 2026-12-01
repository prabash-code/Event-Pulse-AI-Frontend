import { ViewCarousel } from '@mui/icons-material'
import EventCard from '../components/layout/EventCard'
import { Card, Container } from '@mui/material'
import CardMedia from '@mui/material/CardMedia'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import { useState } from 'react'
import BoltIcon from '@mui/icons-material/Bolt';
import ShieldIcon from '@mui/icons-material/Shield';
import PeopleIcon from '@mui/icons-material/People';
import WalletIcon from '@mui/icons-material/Wallet';
import Box from '@mui/material/Box'
import Divider from '@mui/material/Divider'
import Button from '@mui/material/Button'


function Home() {
  const [count, setCount] = useState(0)
  const whyCoose = [

  ];

  return (
    <>

      {/* Home Banner */}
      <div className="px-3 md:px-6 py-4">
        <Container
          maxWidth={false}
          className="!max-w-none !p-0"
        >
          <div className="relative overflow-hidden rounded-3xl
      bg-gradient-to-bl from-blue-950 via-blue-900 to-indigo-950
      px-6 py-16 md:px-16 md:py-24 text-center">

            {/* Background decoration */}
            <div className="absolute -top-24 -right-20 h-72 w-72
        rounded-full bg-blue-500 opacity-10 blur-3xl"></div>

            <div className="absolute -bottom-24 -left-20 h-72 w-72
        rounded-full bg-indigo-400 opacity-10 blur-3xl"></div>

            <div className="relative z-10">


              {/* Main heading */}
              <h1 className="text-4xl md:text-6xl font-extrabold
          tracking-tight text-white leading-tight">
                Welcome to <span className="text-blue-400">
                  EventPulse AI
                </span>
              </h1>

              <h2 className="mt-4 text-2xl md:text-4xl font-bold text-white">
                Book Your Tickets
              </h2>

              <p className="mt-2 text-2xl md:text-4xl font-bold text-blue-300">
                Anywhere, Anytime.
              </p>
              <span className="inline-block rounded-full border
          border-blue-400 bg-blue-400/10 px-5 py-2
          text-sm font-semibold text-blue-300 mb-6 mt-4">
                ✨ Discover Events with AI
              </span>

              {/* Description */}
              <p className="mt-6 text-base md:text-lg text-blue-100">
                Your gateway to amazing events!
                Discover, explore and book your favourite events with ease.
              </p>

              {/* Search bar */}
              <div className="mx-auto mt-10 flex max-w-4xl flex-col
          gap-3 rounded-2xl bg-white p-3 shadow-2xl
          md:flex-row md:items-center">

                <div className="flex flex-1 items-center gap-3 px-3">
                  <span className="text-gray-400 text-xl">🔍</span>
                  <input
                    type="text"
                    placeholder="Search events, concerts, sports..."
                    className="w-full bg-transparent py-3 text-gray-800
                outline-none placeholder:text-gray-400"
                  />
                </div>

                <button
                  className="rounded-2xl bg-blue-700 px-8 py-4
              font-semibold text-white transition
              hover:bg-blue-950">
                  Search Events
                </button>
              </div>

              {/* Features */}
              <div className="mt-10 flex flex-wrap justify-center
          gap-6 text-sm text-blue-100">

                <span>⚡ Fast Booking</span>
                <span>🛡️ Secure Payments</span>
                <span>🎫 Easy Ticket Access</span>

              </div>

            </div>
          </div>
        </Container>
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


          {/* Why Choose Us */}
          <Container
            maxWidth={false}
            className="bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-950 p-8 md:p-12 w-full rounded-4xl"
          >
            {/* Heading */}
            <div className="text-center mb-10">
              <h1 className="text-3xl md:text-5xl font-bold text-white">
                Why Choose EventPulse AI?
              </h1>
              <p className="text-blue-200 text-lg font-normal mt-3">
                Experience smarter event discovery and hassle-free booking.
              </p>
            </div>

            {/* Features */}
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: {
                  xs: '1fr',
                  sm: 'repeat(2, 1fr)',
                  md: 'repeat(4, 1fr)',
                },
                gap: 3,
              }}
            >
              {/* Fast & Easy */}
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 2,
                  border: '1px solid rgba(255,255,255,0.3)',
                  borderRadius: 3,
                  padding: 3,
                  backgroundColor: 'rgba(255,255,255,0.08)',
                }}
              >
                <BoltIcon sx={{ fontSize: 50, color: '#60A5FA' }} />
                <Typography sx={{ color: '#ffffff', fontWeight: 700, fontSize: 20 }}>
                  Fast & Easy
                </Typography>
                <Typography sx={{ color: '#CBD5E1', textAlign: 'center', fontSize: 14 }}>
                  Discover and book your favorite events quickly.
                </Typography>
              </Box>

              {/* Secure Booking */}
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 2,
                  border: '1px solid rgba(255,255,255,0.3)',
                  borderRadius: 3,
                  padding: 3,
                  backgroundColor: 'rgba(255,255,255,0.08)',
                }}
              >
                <ShieldIcon sx={{ fontSize: 50, color: '#60A5FA' }} />
                <Typography sx={{ color: '#ffffff', fontWeight: 700, fontSize: 20 }}>
                  Secure Booking
                </Typography>
                <Typography sx={{ color: '#CBD5E1', textAlign: 'center', fontSize: 14 }}>
                  Enjoy safe and reliable ticket reservations.
                </Typography>
              </Box>

              {/* 24/7 Support */}
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 2,
                  border: '1px solid rgba(255,255,255,0.3)',
                  borderRadius: 3,
                  padding: 3,
                  backgroundColor: 'rgba(255,255,255,0.08)',
                }}
              >
                <PeopleIcon sx={{ fontSize: 50, color: '#60A5FA' }} />
                <Typography sx={{ color: '#ffffff', fontWeight: 700, fontSize: 20 }}>
                  24/7 Support
                </Typography>
                <Typography sx={{ color: '#CBD5E1', textAlign: 'center', fontSize: 14 }}>
                  Get assistance whenever you need it.
                </Typography>
              </Box>

              {/* Affordable Prices */}
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 2,
                  border: '1px solid rgba(255,255,255,0.3)',
                  borderRadius: 3,
                  padding: 3,
                  backgroundColor: 'rgba(255,255,255,0.08)',
                }}
              >
                <WalletIcon sx={{ fontSize: 50, color: '#60A5FA' }} />
                <Typography sx={{ color: '#ffffff', fontWeight: 700, fontSize: 20 }}>
                  Affordable Prices
                </Typography>
                <Typography sx={{ color: '#CBD5E1', textAlign: 'center', fontSize: 14 }}>
                  Find events that match your budget.
                </Typography>
              </Box>

            </Box>
          </Container>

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
            <Container
              maxWidth={false}
              className="text-lg-start text-xl font-bold p-5 w-full h-100 rounded-4xl border-2"
            >
              <div className="flex flex-row items-center justify-between w-full">

                {/* Left Side - Text */}
                <div className="flex flex-col items-start justify-center w-1/2 p-5">
                  <div className="text-3xl font-bold mb-4 text-blue-400">
                    <p>Never Miss Your Favorite Events Again!</p>
                  </div>

                  <p className="text-lg font-normal">
                    Get instant alerts when tickets go on sale or when your favorite
                    events are announced.
                  </p>
                </div>

                {/* Right Side - Image */}
                <div className="w-1/2 flex justify-end">
                  <img
                    src="src/assets/Happy.png"
                    alt="Discover Events"
                    className="w-3/4 h-full mt-5 rounded-4xl object-contain"
                  />
                </div>

              </div>
            </Container>
          </div>
        </div>

        {/* Sidebar */}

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