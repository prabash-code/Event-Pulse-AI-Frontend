import React from 'react';
import Container from '@mui/material/Container';
import { Link } from 'react-router-dom';
import Box from '@mui/material/Box';
import PeopleIcon from '@mui/icons-material/People';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';


const UserDashboard = () => {
    return (
        <div className="py-10 px-4">
            {/* Heading */}
            <h1 className="text-center text-4xl font-extrabold tracking-tight text-blue-800 leading-tight">
                My <span className="text-blue-500">Tickets</span>
            </h1>

            <Link
                to="/AddTicket"
                className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
                + Add New Ticket
            </Link>

            <Link
                to="/AdminDashboard"
                className="rounded-lg bg-green-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700 ml-4"
            >
                Admin Dashboard
            </Link>

            {/* Main Tabs */}
            <div className='flex flex-row gap-10 width-full justify-center mt-10 '>

                <Box sx={{ width: 240, height: 100, bgcolor: 'white', border: '1px solid #ccc', borderRadius: '10px', p: "2", m: 2,boxShadow: 3 }}>
                    <PeopleIcon sx={{ fontSize: 25, color: 'white', bgcolor: 'AccentColor' ,borderRadius: '15%',margin:0.5 }} />
                    <p className='text-black font-bold '>Total Bookings</p>
                </Box>

                <Box sx={{ width: 240, height: 100, bgcolor: 'white', border: '1px solid #ccc', borderRadius: '10px', p: "2", m: 2,boxShadow: 3 }}>
                    <CalendarMonthIcon sx={{ fontSize: 25, color: 'white', bgcolor: 'AccentColor' ,borderRadius: '15%',margin:0.5 }} />
                    <p className='text-black  font-bold  '>Publish Events</p>
                </Box>

                <Box sx={{ width: 240, height: 100, bgcolor: 'white', border: '1px solid #ccc', borderRadius: '10px', p: "2", m: 2,boxShadow: 3 }}>
                    <ConfirmationNumberIcon sx={{ fontSize: 25, color: 'white', bgcolor: 'AccentColor' ,borderRadius: '15%',margin:0.5 }} />
                    <p className='text-black font-bold'>Tickets Sold</p>
                </Box>



                <Box sx={{ width: 240, height: 100, bgcolor: 'white', border: '1px solid #ccc', borderRadius: '10px', p: "2", m: 2,boxShadow: 3 }}>
                    <AttachMoneyIcon sx={{ fontSize: 25, color: 'white', bgcolor: 'AccentColor' ,borderRadius: '15%',margin:0.5 }} />
                    <p className='text-black font-bold '>Revenue</p>
                </Box>
            </div>

            {/* Main Container */}
            <Container
                maxWidth="lg"
                className="mt-10 rounded-2xl border border-gray-200 bg-gray-50 p-6 md:p-10 shadow-lg min-h-[400px]"
            >
                {/* Empty State / Message Card */}
                <div className="mx-auto flex max-w-2xl flex-col items-center justify-between gap-4 rounded-2xl bg-white p-6 shadow-md md:flex-row">
                    <p className="text-gray-600 text-base">
                        You have no upcoming tickets.
                    </p>
                    <Link
                        to="/Concerts"
                        className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                    >
                        Browse Events
                    </Link>
                </div>

                {/* Tickets Grid */}
                <div className="mt-10 grid grid-cols-2 gap-6">
                    {/* Ticket Card Example 1 */}
                    <div className="rounded-2xl bg-amber-100 p-5 shadow-md">
                        <h3 className="font-bold text-gray-800">Event Name</h3>
                        <p className="mt-1 text-sm text-gray-600">Date & Venue</p>
                    </div>

                    {/* Ticket Card Example 2 */}
                    <div className="rounded-2xl bg-sky-100 p-5 shadow-md">
                        <h3 className="font-bold text-gray-800">Event Name</h3>
                        <p className="mt-1 text-sm text-gray-600">Date & Venue</p>
                    </div>
                </div>
            </Container>
        </div>
    );
};

export default UserDashboard;