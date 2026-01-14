import React from 'react';
import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube
} from 'lucide-react';
import im1 from '../../assets/DigitakAgency.svg';
import { ChevronDownIcon, PhoneIcon, EnvelopeIcon } from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';
import logo from '../../assets/image.png';

const Footer = () => {
  return (
    <footer className="relative" data-animate data-animate-once>
      {/* Layered Curved Waves at Top */}
      <div className="relative">
        {/* Wave Layer 1 - Top/White */}
        <div className="absolute top-0 w-full overflow-hidden">
          <svg
            viewBox="0 0 1440 120"
            className="w-full h-20 lg:h-24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0,0 C480,80 960,80 1440,0 L1440,40 C960,120 480,120 0,40 Z"
              fill="#F8FAFC"
              opacity="1"
            />
          </svg>
        </div>

        {/* Wave Layer 2 - Middle/Light Gray */}
        <div className="absolute top-2 w-full overflow-hidden">
          <svg
            viewBox="0 0 1440 120"
            className="w-full h-20 lg:h-24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0,20 C360,100 720,60 1080,80 C1200,85 1320,90 1440,20 L1440,60 C1320,130 1200,125 1080,120 C720,100 360,140 0,60 Z"
              fill="#E2E8F0"
              opacity="0.8"
            />
          </svg>
        </div>

        {/* Wave Layer 3 - Bottom/Medium Gray */}
        <div className="absolute top-4 w-full overflow-hidden">
          <svg
            viewBox="0 0 1440 120"
            className="w-full h-20 lg:h-24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0,40 C240,120 480,40 720,60 C960,80 1200,40 1440,60 L1440,80 C1200,160 960,200 720,180 C480,160 240,200 0,120 Z"
              fill="#CBD5E1"
              opacity="0.6"
            />
          </svg>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="relative mt-16 lg:mt-20">
        {/* Background Image with Dark Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.85), rgba(15, 23, 42, 0.85)), url('https://images.unsplash.com/photo-1559027615-cd4628902d4a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')`,
          }}
        />

        {/* Footer Content */}
        <div className="relative z-10 px-6 lg:px-8 py-12 lg:py-16">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
              {/* Left Column - Logo and About (25%) */}
              <div className="space-y-6">
                {/* NGO Logo */}
                <div className="flex flex-col items-start">
                  <div className="relative mb-4">
                    {/* Circular Logo with Colorful People Icons */}
                    <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center shadow-xl relative">
                      {/* Colorful People Icons around circle */}
                      <div className="absolute inset-0 rounded-full">
                        <img src={logo} alt="Logo" className="w-24 h-24 " />
                      </div>

                      {/* Center Profile Photo */}
                    </div>

                    {/* Curved Text around Circle using SVG */}

                    {/* NGO Ribbon */}
                  </div>
                </div>

                {/* About Section */}
                <div>
                  <h3 className="text-xl font-bold text-white mb-3">About</h3>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    <strong className="text-white">
                      Helping People Foundation
                    </strong>{' '}
                    is a non-profit working to uplift underprivileged
                    communities through{' '}
                    <strong className="text-white">education</strong>,{' '}
                    <strong className="text-white">healthcare</strong>,{' '}
                    <strong className="text-white">women empowerment</strong>,
                    and <strong className="text-white">food security</strong>.
                    Together, we create hope and dignity for all.
                  </p>
                </div>
              </div>

              {/* Center Left Column - Menu (20%) */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-white mb-4">Menu</h3>
                <ul className="space-y-2">
                  <li>
                    <li>
                      <a
                        href="/"
                        className="text-orange-400 hover:text-orange-300 transition-colors font-bold text-base"
                      >
                        Home
                      </a>
                    </li>
                  </li>
                  <li>
                    <Link
                      to="/about"
                      className="text-white hover:text-blue-300 transition-colors text-base"
                    >
                      About
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="#"
                      className="text-white hover:text-blue-300 transition-colors flex items-center text-base"
                    >
                      Program
                      <ChevronDownIcon className="w-4 h-4 ml-1" />
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="#"
                      className="text-white hover:text-blue-300 transition-colors flex items-center text-base"
                    >
                      Get Involved
                      <ChevronDownIcon className="w-4 h-4 ml-1" />
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="#"
                      className="text-white hover:text-blue-300 transition-colors flex items-center text-base"
                    >
                      Transparency
                      <ChevronDownIcon className="w-4 h-4 ml-1" />
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="Media"
                      className="text-white hover:text-blue-300 transition-colors text-base"
                    >
                      Media
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="contact"
                      className="text-white hover:text-blue-300 transition-colors text-base"
                    >
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Center Right Column - Menu (25%) */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-white mb-4">Menu</h3>
                <ul className="space-y-2">
                  <li>
                    <Link
                      to="Marriage"
                      className="text-white hover:text-blue-300 transition-colors text-base"
                    >
                      Marriage Assistance for Underprivileged Women
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="Emergency"
                      className="text-white hover:text-blue-300 transition-colors text-base"
                    >
                      Emergency Relief
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="Education"
                      className="text-white hover:text-blue-300 transition-colors text-base"
                    >
                      Education Support
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="Partner"
                      className="text-white hover:text-blue-300 transition-colors text-base"
                    >
                      Partner with Us
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="Donate"
                      className="text-white hover:text-blue-300 transition-colors text-base"
                    >
                      Donate
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="Media"
                      className="text-white hover:text-blue-300 transition-colors text-base"
                    >
                      Media
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Right Column - Get in Touch (30%) */}
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-white mb-5">
                  Get in touch
                </h3>

                {/* Phone */}
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                    <PhoneIcon className="w-5 h-5 text-blue-700" />
                  </div>
                  <Link
                    to="tel:+917011473463"
                    className="text-white hover:text-blue-300 transition-colors font-bold text-lg"
                  >
                    +91 9999166123 ,
                    <br />
                    +91 70114 73463
                  </Link>
                </div>

                {/* Email */}
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                    <EnvelopeIcon className="w-5 h-5 text-blue-700" />
                  </div>
                  <Link
                    to="mailto:rajeevbharti0007@gmail.com"
                    className="text-white hover:text-blue-300 transition-colors break-all"
                  >
                    rajeevbharti0007@gmail.com
                  </Link>
                </div>

                {/* Social Media Icons */}
                <div className="flex space-x-3 mt-6">
                  {/* Facebook */}
                  <Link
                    to="https://www.facebook.com/rajeevbharti0007?mibextid=ZbWKwL"
                    className="w-10 h-10 bg-blue-600 hover:brightness-110 rounded-full flex items-center justify-center transition-all"
                  >
                    <svg
                      className="w-5 h-5 text-white"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </Link>
                  <Link
                    to="https://www.facebook.com/share/1A73jWoVja/"
                    className="w-10 h-10 bg-blue-600 hover:brightness-110 rounded-full flex items-center justify-center transition-all"
                  >
                    <svg
                      className="w-5 h-5 text-white"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </Link>

                  {/* YouTube */}
                  <Link
                    to="https://www.youtube.com/@helpingpeoplefoundation3206"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gradient-to-r from-red-600 to-red-700 hover:brightness-110 rounded-full flex items-center justify-center transition-all"
                  >
                    <svg
                      className="w-5 h-5 text-white"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M23.498 6.186a2.934 2.934 0 0 0-2.065-2.078C19.505 3.546 12 3.546 12 3.546s-7.505 0-9.433.562A2.934 2.934 0 0 0 .502 6.186C-.067 8.124-.067 12.002-.067 12.002s0 3.878.569 5.816a2.934 2.934 0 0 0 2.065 2.078c1.928.562 9.433.562 9.433.562s7.505 0 9.433-.562a2.934 2.934 0 0 0 2.065-2.078c.569-1.938.569-5.816.569-5.816s0-3.878-.569-5.816zM9.545 15.568V8.436L15.818 12l-6.273 3.568z" />
                    </svg>
                  </Link>

                  {/* Instagram */}
                  <Link
                    to="https://www.instagram.com/helpingpepolefoundation?igsh=b2docXVpNGl0bmIz"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gradient-to-br from-pink-500 via-rose-500 to-purple-600 hover:brightness-110 rounded-full flex items-center justify-center transition-all"
                    aria-label="Instagram"
                  >
                    <svg
                      className="w-5 h-5 text-white"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3.5A5.5 5.5 0 1 1 6.5 13 5.5 5.5 0 0 1 12 7.5zm0 2A3.5 3.5 0 1 0 15.5 13 3.5 3.5 0 0 0 12 9.5zm5.75-3.25a1.25 1.25 0 1 1-1.25 1.25 1.25 1.25 0 0 1 1.25-1.25z" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="relative z-10 bg-blue-700">
          <div className="mx-auto max-w-7xl px-6 lg:px-8 py-4">
            <p className="text-center text-white text-sm">
              © 2025–2026 Helping People Foundation. All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer
