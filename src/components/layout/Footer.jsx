
import Container from '@mui/material/Container'
import FacebookOutlinedIcon from '@mui/icons-material/FacebookOutlined';
import InstagramIcon from '@mui/icons-material/Instagram';
import XIcon from '@mui/icons-material/X';

const Footer = () => {
  return (
    <footer className="w-full">

      {/* Main Footer */}
      <Container
        maxWidth={false}
        className="bg-gray-800 text-white py-8 px-6"
      >

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          {/* About Section */}
          <div>
            <h2 className="text-xl font-bold mb-3">
              EventPulse AI
            </h2>

            <p className="text-gray-300 text-sm leading-6">
              Discover amazing events around you.
              Find events that match your interests
              and book your tickets easily.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="text-lg font-semibold mb-3">
              Quick Links
            </h2>

            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <a href="/" className="hover:text-blue-400">
                  Home
                </a>
              </li>

              <li>
                <a href="/events" className="hover:text-blue-400">
                  Browse Events
                </a>
              </li>

              <li>
                <a href="/privacy-policy" className="hover:text-blue-400">
                  Privacy Policy
                </a>
              </li>

              <li>
                <a href="/terms-of-service" className="hover:text-blue-400">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          {/* Support Section */}
          <div>
            <h2 className="text-lg font-semibold mb-3">
              Support
            </h2>

            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <a href="/contact" className="hover:text-blue-400">
                  Contact Us
                </a>
              </li>

              <li>
                <a href="/faq" className="hover:text-blue-400">
                  FAQ
                </a>
              </li>

              <li>
                <a href="/help" className="hover:text-blue-400">
                  Help Center
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Social Media */}
        <div className="mt-8 text-center">
          <h2 className="text-lg font-semibold mb-3">
            Follow Us
          </h2>

          <div className="flex justify-center gap-6 text-sm">

            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300"
            >
              <FacebookOutlinedIcon className="mr-1" />
            </a>

            <a
              href="https://www.twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300"
            >
              <XIcon className="mr-1" />
            </a>

            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300"
            >
              <InstagramIcon className="mr-1" />  
            </a>

          </div>
        </div>

      </Container>

      {/* Copyright Section */}
      <Container
        maxWidth={false}
        className="bg-gray-900 text-gray-300 py-3"
      >
        <p className="text-center text-sm">
          &copy; {new Date().getFullYear()} EventPulse AI.
          All rights reserved.
        </p>
      </Container>

    </footer>
  )
}

export default Footer
