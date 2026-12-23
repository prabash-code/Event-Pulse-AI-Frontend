
import React from 'react';
import { Link } from 'react-router-dom';
import { Avatar } from '@mui/material';
const Navbar = () => {


  return (
    <nav className="bg-gray-800 p-4">
      <div className="container mx-auto flex  justify-between items-center">
        <div className="text-white text-lg font-bold"><Link to="/">EventPulseAI</Link></div>
        <div className="flex flex-row space-x-4">
          <div className="text-gray-300 hover:text-white"><Link to="/">Home</Link></div>
          <div className="text-gray-300 hover:text-white"><Link to="/Concerts">Concerts</Link></div>
          <div className="text-gray-300 hover:text-white"><Link to="/Sports">Sports</Link></div>
          <div className="text-gray-300 hover:text-white"><Link to="/Arts">Arts & Culture</Link></div>
          <div className="text-gray-300 hover:text-white"><Link to="/Festivals">Festivals</Link></div>
        </div>
        <div className="flex flex-row space-x-4">
          <div className="text-gray-300 hover:text-white"><Link to="/Login">Login</Link></div>
          <div className="text-gray-300 hover:text-white"><Link to="/SignUp">Register</Link></div>
          <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
        </div>
      </div>

    </nav>
  );
}
export default Navbar;
