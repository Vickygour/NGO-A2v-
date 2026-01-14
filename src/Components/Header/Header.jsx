import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ChevronDownIcon,
  HeartIcon,
  Bars3Icon,
  XMarkIcon,
} from '@heroicons/react/24/outline';
import img1 from './../../assets/image.png';
import { Play, Clock, Share2, ExternalLink } from 'lucide-react';

/**
 * Tailwind brand utilities:
 * In globals.css (or index.css), define these once:
 * :root { --brand-500: #14b8a6; --brand-600: #0d9488; --brand-700: #0f766e; }
 * .brand-500 { color: var(--brand-500); }
 * .brand-600 { color: var(--brand-600); }
 * .bg-brand-600 { background-color: var(--brand-600); }
 * .border-brand-500 { border-color: var(--brand-500); }
 * .hover\:text-brand-600:hover { color: var(--brand-600); }
 * .text-brand-600 { color: var(--brand-600); }
 */

export default function Header() {
  const [aboutOpen, setAboutOpen] = useState(false);
  const [programOpen, setProgramOpen] = useState(false);
  const [getInvolvedOpen, setGetInvolvedOpen] = useState(false);
  const [transparencyOpen, setTransparencyOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAbout, setMobileAbout] = useState(false);
  const [mobileProgram, setMobileProgram] = useState(false);
  const [mobileGetInvolved, setMobileGetInvolved] = useState(false);
  const [mobileTransparency, setMobileTransparency] = useState(false);

  const aboutRef = useRef(null);
  const programRef = useRef(null);
  const getInvolvedRef = useRef(null);
  const transparencyRef = useRef(null);
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onClick = (e) => {
      if (aboutRef.current && !aboutRef.current.contains(e.target)) {
        setAboutOpen(false);
      }
      if (programRef.current && !programRef.current.contains(e.target)) {
        setProgramOpen(false);
      }
      if (
        getInvolvedRef.current &&
        !getInvolvedRef.current.contains(e.target)
      ) {
        setGetInvolvedOpen(false);
      }
      if (
        transparencyRef.current &&
        !transparencyRef.current.contains(e.target)
      ) {
        setTransparencyOpen(false);
      }
    };
    const onEsc = (e) => {
      if (e.key === 'Escape') {
        setAboutOpen(false);
        setProgramOpen(false);
        setGetInvolvedOpen(false);
        setTransparencyOpen(false);
      }
    };
    window.addEventListener('click', onClick);
    window.addEventListener('keydown', onEsc);
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('click', onClick);
      window.removeEventListener('keydown', onEsc);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Helper functions to check if a path is active
  const isActive = (path) => location.pathname === path;
  const isAboutActive = () => location.pathname.startsWith('/about');
  const isProgramActive = () => location.pathname.startsWith('/program');
  const isGetInvolvedDropdownActive = () =>
    location.pathname.startsWith('/get-involved-dropdown');
  const isTransparencyActive = () =>
    location.pathname.startsWith('/transparency');

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all ${scrolled ? 'bg-white/95 backdrop-blur  border-b border-slate-200 shadow-sm' : 'bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/70'}`} data-animate data-animate-once>
      <div className="mx-auto h-20 md:h-25 px-4 md:px-15 flex items-center justify-between ">
        {/* Left: Logo */}
        <Link to="/" className="flex items-center gap-3">
          <div className="flex items-center gap-2 ">
            <div>
              <img src={img1} alt="Logo" className="md:w-20 w-15 h-15 md:h-20 " />
            </div>
          </div>
        </Link>

        {/* Center: Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8 xl:gap-10 text-[16px] xl:text-[17px] text-gray-700">
          {/* Home link (reload karega) */}
          <a
            href="/"
            className={`pb-4 xl:pb-5 border-b-2 transition-colors ${isActive('/')
                ? 'text-brand-600 border-brand-500'
                : 'text-gray-600 hover:text-brand-600 border-transparent'
              }`}
          >
            Home
          </a>


          {/* About - simple link without dropdown */}
          <NavItem to="/about" label="About" active={isActive('/about')} />

          {/* Program with dropdown */}
          <div className="relative" ref={programRef}>
            <button
              onClick={() => setProgramOpen((s) => !s)}
              className={`group inline-flex items-center gap-1 pb-4 xl:pb-5 transition-colors ${programOpen || isProgramActive()
                  ? 'border-brand-500 text-brand-600'
                  : 'border-transparent hover:text-brand-600'
                }`}
            >
              <span>Program</span>
              <ChevronDownIcon
                className={`w-4 h-4 transition-transform ${programOpen ? 'rotate-180' : ''
                  }`}
              />
            </button>

            {programOpen && (
              <div className="absolute left-0 mt-0 w-80 bg-white shadow-lg rounded-b-md border-t-[3px] border-brand-500 overflow-hidden">
                <Link
                  to="Education"
                  className={`block px-5 py-3 transition-colors ${isActive('/program/education-support')
                      ? 'bg-blue-50 text-brand-600'
                      : 'hover:bg-gray-50'
                    }`}
                  onClick={() => setProgramOpen(false)}
                >
                  Education Support
                </Link>
                <Link
                  to="Marriage"
                  className={`block px-5 py-3 transition-colors ${isActive('/program/marriage-assistance')
                      ? 'bg-blue-50 text-brand-600'
                      : 'hover:bg-gray-50'
                    }`}
                  onClick={() => setProgramOpen(false)}
                >
                  Marriage Assistance for Underprivileged Women
                </Link>
                <Link
                  to="Culrtural"
                  className={`block px-5 py-3 transition-colors ${isActive('/program/cultural-community')
                      ? 'bg-blue-50 text-brand-600'
                      : 'hover:bg-gray-50'
                    }`}
                  onClick={() => setProgramOpen(false)}
                >
                  Cultural & Community Development
                </Link>
                <Link
                  to="Emergency"
                  className={`block px-5 py-3 transition-colors ${isActive('/program/emergency-relief')
                      ? 'bg-blue-50 text-brand-600'
                      : 'hover:bg-gray-50'
                    }`}
                  onClick={() => setProgramOpen(false)}
                >
                  Emergency Relief
                </Link>
              </div>
            )}
          </div>

          {/* Get Involved with dropdown */}
          <div className="relative" ref={getInvolvedRef}>
            <button
              onClick={() => setGetInvolvedOpen((s) => !s)}
              className={`group inline-flex items-center gap-1 pb-4 xl:pb-5  transition-colors ${getInvolvedOpen || isGetInvolvedDropdownActive()
                  ? 'border-brand-500 text-brand-600'
                  : 'border-transparent hover:text-brand-600'
                }`}
            >
              <span>Get Involved</span>
              <ChevronDownIcon
                className={`w-4 h-4 transition-transform ${getInvolvedOpen ? 'rotate-180' : ''
                  }`}
              />
            </button>

            {getInvolvedOpen && (
              <div className="absolute left-0 mt-0 w-60 bg-white shadow-lg rounded-b-md border-t-[3px] border-brand-500 overflow-hidden">
                <Link
                  to="Donate"
                  className={`block px-5 py-3 transition-colors ${isActive('/get-involved/donate')
                      ? 'bg-blue-50 text-brand-600'
                      : 'hover:bg-gray-50'
                    }`}
                  onClick={() => setGetInvolvedOpen(false)}
                >
                  Donate
                </Link>
                <Link
                  to="/Partner"
                  className={`block px-5 py-3 transition-colors ${isActive('/get-involved/partner')
                      ? 'bg-blue-50 text-brand-600'
                      : 'hover:bg-gray-50'
                    }`}
                  onClick={() => setGetInvolvedOpen(false)}
                >
                  Partner with Us
                </Link>
              </div>
            )}
          </div>

          {/* Transparency with dropdown */}
          {/* <div className="relative" ref={transparencyRef}>
            <button
              onClick={() => setTransparencyOpen((s) => !s)}
              className={`group inline-flex items-center gap-1 pb-4 xl:pb-5  transition-colors ${transparencyOpen || isTransparencyActive()
                  ? 'border-brand-500 text-brand-600'
                  : 'border-transparent hover:text-brand-600'
                }`}
            >
              <span>Transparency</span>
              <ChevronDownIcon
                className={`w-4 h-4 transition-transform ${transparencyOpen ? 'rotate-180' : ''
                  }`}
              />
            </button>

            {transparencyOpen && (
              <div className="absolute left-0 mt-0 w-60 bg-white shadow-lg rounded-b-md border-t-[3px] border-brand-500 overflow-hidden">
                <Link
                  to="Financails"
                  className={`block px-5 py-3 transition-colors ${isActive('/transparency/financial')
                      ? 'bg-blue-50 text-brand-600'
                      : 'hover:bg-gray-50'
                    }`}
                  onClick={() => setTransparencyOpen(false)}
                >
                  Financial
                </Link>
                <Link
                  to="Policies"
                  className={`block px-5 py-3 transition-colors ${isActive('/transparency/policies')
                      ? 'bg-blue-50 text-brand-600'
                      : 'hover:bg-gray-50'
                    }`}
                  onClick={() => setTransparencyOpen(false)}
                >
                  Policies
                </Link>
              </div>
            )}
          </div> */}

          <NavItem to="/Media" label="Gallery" active={isActive('/gallery')} />
          <NavItem
            to="/contact"
            label="Contact Us"
            active={isActive('/contact')}
          />
        </nav>

        {/* Right: Donate + Hamburger */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            to="/donate"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-green-700 text-white text-[14px] sm:text-[15px] px-4 sm:px-5 py-2.5 hover:bg-green-800 transition"
          >
            <HeartIcon className="w-5 h-5" />
            DONATE
          </Link>

          <button
            className="lg:hidden inline-flex items-center justify-center p-2 text-gray-700"
            onClick={() => setMobileOpen((s) => !s)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <XMarkIcon className="w-7 h-7" />
            ) : (
              <Bars3Icon className="w-7 h-7" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out bg-white border-t ${mobileOpen ? 'max-h-[800px]' : 'max-h-0'
          }`}
      >
        <div className="px-4 py-3 text-gray-700">
          <MobileLink
            to="/"
            label="Home"
            active={isActive('/')}
            onClick={() => {
              setMobileOpen(false);
              window.location.href = '/';  // ye full page reload karega
            }}
          />


          <MobileLink
            to="/about"
            label="About"
            active={isActive('/about')}
            onClick={() => setMobileOpen(false)}
          />

          {/* Mobile Program Accordion */}
          <button
            onClick={() => setMobileProgram((s) => !s)}
            className={`w-full flex items-center justify-between py-3 ${isProgramActive() ? 'text-brand-600 font-medium' : ''
              }`}
          >
            <span>Program</span>
            <ChevronDownIcon
              className={`w-5 h-5 transition-transform ${mobileProgram ? 'rotate-180' : ''
                }`}
            />
          </button>
          <div
            className={`pl-3 overflow-hidden transition-all duration-300 ${mobileProgram ? 'max-h-60' : 'max-h-0'
              }`}
          >
            <MobileLink
              to="Education"
              label="Education Support"
              active={isActive('/program/education-support')}
              onClick={() => {
                setMobileOpen(false);
                setMobileProgram(false);
              }}
            />
            <MobileLink
              to="Marriage"
              label="Marriage Assistance"
              active={isActive('/program/marriage-assistance')}
              onClick={() => {
                setMobileOpen(false);
                setMobileProgram(false);
              }}
            />
            <MobileLink
              to="Culrtural"
              label="Cultural & Community"
              active={isActive('/program/cultural-community')}
              onClick={() => {
                setMobileOpen(false);
                setMobileProgram(false);
              }}
            />
            <MobileLink
              to="emergency"
              label="Emergency Relief"
              active={isActive('/program/emergency-relief')}
              onClick={() => {
                setMobileOpen(false);
                setMobileProgram(false);
              }}
            />
          </div>

          {/* Mobile Get Involved Accordion */}
          <button
            onClick={() => setMobileGetInvolved((s) => !s)}
            className={`w-full flex items-center justify-between py-3 ${isGetInvolvedDropdownActive() ? 'text-brand-600 font-medium' : ''
              }`}
          >
            <span>Get Involved</span>
            <ChevronDownIcon
              className={`w-5 h-5 transition-transform ${mobileGetInvolved ? 'rotate-180' : ''
                }`}
            />
          </button>
          <div
            className={`pl-3 overflow-hidden transition-all duration-300 ${mobileGetInvolved ? 'max-h-40' : 'max-h-0'
              }`}
          >
            <MobileLink
              to="Donate"
              label="Donate"
              active={isActive('/get-involved/donate')}
              onClick={() => {
                setMobileOpen(false);
                setMobileGetInvolved(false);
              }}
            />
            <MobileLink
              to="Partner"
              label="Partner with Us"
              active={isActive('/get-involved/partner')}
              onClick={() => {
                setMobileOpen(false);
                setMobileGetInvolved(false);
              }}
            />
          </div>

          {/* Mobile Transparency Accordion */}
          <button
            onClick={() => setMobileTransparency((s) => !s)}
            className={`w-full flex items-center justify-between py-3 ${isTransparencyActive() ? 'text-brand-600 font-medium' : ''
              }`}
          >
            <span>Transparency</span>
            <ChevronDownIcon
              className={`w-5 h-5 transition-transform ${mobileTransparency ? 'rotate-180' : ''
                }`}
            />
          </button>
          <div
            className={`pl-3 overflow-hidden transition-all duration-300 ${mobileTransparency ? 'max-h-40' : 'max-h-0'
              }`}
          >
            <MobileLink
              to="Financails"
              label="Financial"
              active={isActive('/transparency/financial')}
              onClick={() => {
                setMobileOpen(false);
                setMobileTransparency(false);
              }}
            />
            <MobileLink
              to="Policies"
              label="Policies"
              active={isActive('/transparency/policies')}
              onClick={() => {
                setMobileOpen(false);
                setMobileTransparency(false);
              }}
            />
          </div>

          <MobileLink
            to="/Media"
            label="Gallery"
            active={isActive('/gallery')}
            onClick={() => setMobileOpen(false)}
          />
          <MobileLink
            to="/contact"
            label="Contact Us"
            active={isActive('/contact')}
            onClick={() => setMobileOpen(false)}
          />

          {/* Donate button on mobile */}
          <Link
            to="/donate"
            className="mt-3 inline-flex items-center gap-2 rounded-full bg-green-700 text-white px-5 py-2.5"
            onClick={() => setMobileOpen(false)}
          >
            <HeartIcon className="w-5 h-5" />
            DONATE
          </Link>
        </div>
      </div>
    </header>
  );
}

function NavItem({ to, label, active }) {
  return (
    <Link
      to={to}
      className={`pb-4 xl:pb-5 border-b-2 transition-colors ${active
          ? 'text-brand-600 border-brand-500'
          : 'text-gray-600 hover:text-brand-600 border-transparent'
        }`}
    >
      {label}
    </Link>
  );
}

function MobileLink({ to, label, active, onClick }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`block py-3 border-b last:border-b-0 border-gray-100 transition-colors ${active
          ? 'text-brand-600 font-medium bg-blue-50'
          : 'hover:text-brand-600'
        }`}
    >
      {label}
    </Link>
  );
}
