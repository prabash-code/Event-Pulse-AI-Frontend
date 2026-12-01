import { Box, Container } from '@mui/material'
import React from 'react'

const EventPage = () => {
    return (
        <>
            <Container maxWidth={false} className=" t2ext-lg-start text-xl font-bold p-5 w-full h-100 rounded-4xl m-2 " >
                <img src="src/assets/BannerEPAI.png" alt="EventPulseAI" className="w-full h-100 rounded-4xl object-cover" />
                <div className="text-5xl font-bold mb-4  text-white">
                    <h1>Event Details</h1>
                </div>
                <div className="text-white">
                    <p>Discover amazing events around you.</p>
                    <p>Find events that match your interests and book your tickets easily.</p>
                </div>
            </Container >


            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 p-6">
                <div className="lg:col-span-3 space-y-10">
                    <Container maxWidth={false} className="bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-950 text-lg-start text-xl font-bold p-5 w-full h-100 rounded-4xl" >
                        <div className="text-5xl font-bold mb-4  text-white">
                            <h1>About Event</h1>
                            <Box className="text-white border-1 border-info text-2xl">
                                <p>Refund Policy: Refunds are accepted within 24 hours of purchase.</p>
                            </Box>
                            <Box className="text-white border-1 border-info text-2xl">
                                <p>Event Terms & Conditions: All attendees must comply with the event's rules and regulations.</p>
                            </Box>
                        </div>
                    </Container>
                </div>


                <div className="lg:col-span-1 space-y-10 border-2 rounded-4xl p-6">
                    <Container maxWidth={false} className="bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-950 text-lg-start text-xl font-bold p-5 w-full h-100 rounded-4xl" >
                        <div className="text-5xl font-bold mb-4  text-white">
                            <h1>Ticket Details</h1>
                        </div>  
                    <Box>
                        <div className="text-3xl font-bold mb-4 text-white mt-10">
                            <p> Summer Music Festival</p>
                            <p>December 26, 2026 · 6.30 PM</p>
                        </div>
                    </Box>
                    </Container>
                    <Container maxWidth={false} className="bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-950 text-lg-start text-xl font-bold p-5 w-full h-100 rounded-4xl" >


                    <div className="text-3xl font-bold mb-4 text-white mt-10">
                        <p>Standing</p>
                        
                    </div>
                    <div className="text-3xl font-bold mb-4 text-white  mt-10">
                        <p>VIP</p>
                    </div>
                    <div className="text-3xl font-bold mb-4 text-white  mt-10">
                        <p>Bench</p>
                    </div>
                    <div className="text-3xl font-bold mb-4 text-white mt-10">
                        Total
                    </div>
                    </Container>
                </div>
            </div>

        </>
    )
}


export default EventPage
