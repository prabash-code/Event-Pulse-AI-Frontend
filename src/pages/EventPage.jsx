
import React, { useEffect, useState } from 'react';
import {
  Box,
  Container,
  Button,
  IconButton,
  Divider,
  Chip
} from '@mui/material';

import {
  LocationOn,
  AccessTime,
  KeyboardArrowDown,
  Remove,
  Add
} from '@mui/icons-material';

import EventImage from '../assets/BannerEPAI.png';

const EventPage = () => {

  // Ticket data
  const [tickets, setTickets] = useState([
    { id: 1, name: 'Standing', price: 3000, quantity: 0, available: 100 },
    { id: 2, name: 'VIP', price: 6000, quantity: 0, available: 0 },
    { id: 3, name: 'Bench (5 pax)', price: 30000, quantity: 0, available: 10 }
  ]);

  // Countdown
  const eventDate = new Date('2027-01-13T18:30:00+05:30');

  const calculateTime = () => {
    const difference = eventDate - new Date();

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60)
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTime);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTime());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Ticket quantity
  const updateQuantity = (id, change) => {
    setTickets(prev =>
      prev.map(ticket =>
        ticket.id === id
          ? {
              ...ticket,
              quantity: Math.max(
                0,
                Math.min(ticket.available, ticket.quantity + change)
              )
            }
          : ticket
      )
    );
  };

  // Calculate total
  const total = tickets.reduce(
    (sum, ticket) => sum + ticket.price * ticket.quantity,
    0
  );

  const formatPrice = (price) =>
    `LKR ${price.toLocaleString('en-US', {
      minimumFractionDigits: 2
    })}`;

  return (
    <div className="bg-[#f5f6f8] min-h-screen pb-12">

      {/* EVENT BANNER */}
      <Container maxWidth={false} className="!max-w-[1450px] !px-4 pt-4">

        <Box
          className="relative overflow-hidden rounded-[28px] min-h-[340px] flex items-center p-7 md:p-10"
          sx={{
            backgroundImage: `linear-gradient(90deg, rgba(0,0,0,0.88), rgba(0,0,0,0.5)), url(${EventImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >

          <div className="absolute inset-0 backdrop-blur-sm bg-black/20" />

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center w-full">

            {/* Event Poster */}
            <div className="flex justify-center md:justify-start">
              <img
                src={EventImage}
                alt="Event Poster"
                className="w-full max-w-[310px] h-[220px] md:h-[250px] object-cover rounded-2xl shadow-2xl"
              />
            </div>

            {/* Event Countdown */}
            <div className="text-white">

              <p className="text-lg font-semibold mb-5">
                Event will start on
              </p>

              <div className="grid grid-cols-4 gap-3 md:gap-5 max-w-[480px]">

                {[
                  { value: timeLeft.days, label: 'DAYS' },
                  { value: timeLeft.hours, label: 'HOURS' },
                  { value: timeLeft.minutes, label: 'MINUTES' },
                  { value: timeLeft.seconds, label: 'SECONDS' }
                ].map((item, index) => (
                  <div key={index}>
                    <h2 className="text-3xl md:text-5xl font-bold">
                      {String(item.value).padStart(2, '0')}
                    </h2>
                    <p className="text-xs mt-3 text-gray-300">
                      {item.label}
                    </p>
                  </div>
                ))}

              </div>

            </div>
          </div>

        </Box>
      </Container>


      {/* MAIN CONTENT */}
      <Container maxWidth={false} className="!max-w-[1450px] !px-4">

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-7">

          {/* LEFT SIDE */}
          <div className="lg:col-span-2 space-y-8">

            {/* ORGANIZER */}
            <div className="flex justify-between items-center flex-wrap gap-4">

              <div className="flex items-center gap-4">

                <div className="w-14 h-14 rounded-full bg-blue-700 flex items-center justify-center text-white text-2xl font-bold">
                  A
                </div>

                <div>
                  <h3 className="font-bold text-lg text-gray-900">
                    AS DUM EVENT
                  </h3>
                  <p className="text-sm text-gray-500">
                    Event Organizer
                  </p>
                </div>

              </div>

              <Button
                variant="outlined"
                sx={{
                  borderRadius: '30px',
                  textTransform: 'none',
                  color: '#1e293b',
                  borderColor: '#e2e8f0',
                  backgroundColor: 'white'
                }}
              >
                View Organizer
              </Button>

            </div>


            {/* ABOUT EVENT */}
            <section>

              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                About this event
              </h2>

              <p className="text-gray-500 mb-7">
                Join us for an unforgettable event experience.
                Discover amazing performances and enjoy a memorable
                evening with your friends.
              </p>

              {/* Refund Policy */}
              <div className="bg-white rounded-2xl border border-gray-200 mb-3 overflow-hidden">

                <div className="p-5 flex justify-between items-center cursor-pointer">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Refund Policy
                  </h3>
                  <KeyboardArrowDown className="text-gray-500" />
                </div>

                <Divider />

                <div className="px-5 py-4 text-gray-600">
                  Refunds are accepted within 24 hours of purchase.
                </div>

              </div>

              {/* Terms and Conditions */}
              <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">

                <div className="p-5 flex justify-between items-center cursor-pointer">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Event Terms & Conditions
                  </h3>
                  <KeyboardArrowDown className="text-gray-500" />
                </div>

                <Divider />

                <div className="px-5 py-4 text-gray-600">
                  All attendees must comply with the event's
                  rules and regulations.
                </div>

              </div>

            </section>

          </div>


          {/* RIGHT SIDE - BOOKING */}
          <div className="lg:col-span-1 space-y-4">

            {/* EVENT INFORMATION */}
            <div className="bg-white rounded-3xl border border-gray-200 p-6">

              <h3 className="text-lg font-bold text-gray-900 mb-4">
                Feb 13, 2027
              </h3>

              <div className="flex items-center gap-3 text-gray-500 mb-3">
                <AccessTime fontSize="small" />
                <span className="text-sm">
                  06:30 PM - 11:59 PM
                </span>
              </div>

              <div className="flex items-center gap-3 text-gray-500">
                <LocationOn fontSize="small" />
                <span className="text-sm">
                  AIR FORCE GROUND, COLOMBO
                </span>
              </div>

            </div>


            {/* TICKET SELECTION */}
            <div className="bg-white rounded-3xl border border-gray-200 p-6">

              <h2 className="text-xl font-bold text-gray-900 mb-5">
                Select Tickets
              </h2>

              {tickets.map((ticket, index) => (

                <React.Fragment key={ticket.id}>

                  <div className="py-4">

                    <div className="flex justify-between items-start">

                      <div>
                        <h3 className="font-bold text-gray-900">
                          {ticket.name}
                        </h3>

                        <p className="text-sm text-gray-500 mt-1">
                          {formatPrice(ticket.price)}
                        </p>

                        <p className="text-xs text-gray-500 mt-1">
                          {ticket.name === 'Bench (5 pax)'
                            ? 'Group Tickets'
                            : ticket.name === 'VIP'
                            ? 'Seating Tickets'
                            : 'Standing Tickets'}
                        </p>
                      </div>

                      {ticket.available === 0 ? (

                        <Chip
                          label="Sold Out"
                          size="small"
                          sx={{
                            backgroundColor: '#fff1f2',
                            color: '#dc2626',
                            fontWeight: 600
                          }}
                        />

                      ) : (

                        <div className="flex items-center gap-2">

                          <IconButton
                            size="small"
                            disabled={ticket.quantity === 0}
                            onClick={() => updateQuantity(ticket.id, -1)}
                            sx={{
                              border: '1px solid #e5e7eb',
                              borderRadius: '9px'
                            }}
                          >
                            <Remove fontSize="small" />
                          </IconButton>

                          <span className="w-5 text-center text-sm">
                            {ticket.quantity}
                          </span>

                          <IconButton
                            size="small"
                            disabled={ticket.quantity >= ticket.available}
                            onClick={() => updateQuantity(ticket.id, 1)}
                            sx={{
                              border: '1px solid #e5e7eb',
                              borderRadius: '9px'
                            }}
                          >
                            <Add fontSize="small" />
                          </IconButton>

                        </div>

                      )}

                    </div>

                    <div className="flex justify-end mt-3">
                      <p className="font-semibold text-gray-900">
                        {formatPrice(ticket.price * ticket.quantity)}
                      </p>
                    </div>

                  </div>

                  {index !== tickets.length - 1 && <Divider />}

                </React.Fragment>

              ))}


              <Divider className="!my-4" />


              {/* TOTAL */}
              <div className="flex justify-between items-center mb-5">

                <h3 className="text-lg font-bold text-gray-900">
                  Total
                </h3>

                <h3 className="text-xl font-bold text-blue-950">
                  {formatPrice(total)}
                </h3>

              </div>


              {/* CHECKOUT */}
              <Button
                fullWidth
                variant="contained"
                disabled={total === 0}
                sx={{
                  padding: '13px',
                  borderRadius: '12px',
                  backgroundColor: '#172554',
                  textTransform: 'none',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  '&:hover': {
                    backgroundColor: '#1e40af'
                  }
                }}
                onClick={() => console.log('Proceed to checkout')}
              >
                Continue to Booking
              </Button>

            </div>

          </div>

        </div>

      </Container>

    </div>
  );
};

export default EventPage;
