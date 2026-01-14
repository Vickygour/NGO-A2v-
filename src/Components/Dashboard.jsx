import React, { useEffect, useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import { PhoneIcon } from '@heroicons/react/24/solid';
import img1 from '../assets/Helping-People-foundation.jpg';
import img2 from '../assets/Asdjdnk.jpg';
import img3 from '../assets/Zsjkfnk.jpg';
import img4 from '../assets/Profile.jpg';
import logo from '../assets/image.png';
import { Link } from 'react-router-dom';
import img14 from '../assets/CovidHelp.jpg';
import img15 from '../assets/NaturalDisaster.jpg';
import {
  DollarSign,
  Handshake,
  Megaphone,
  Package,
  UserCheck,
} from 'lucide-react';

const Dashboard = () => {
  // EmailJS form reference and state - same as Contact form
  const form = useRef();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(''); // success, error, or ''

  // EmailJS Configuration - Updated with your new Public Key
  const EMAILJS_CONFIG = {
    SERVICE_ID: 'service_7g5y646', // Your Service ID from screenshot
    TEMPLATE_ID: 'template_4xnpocd', // You need to create this template
    PUBLIC_KEY: 'KKbgejhPNe_cx73na', // Your updated Public Key
  };

  const Damn = [
    {
      icon: <Handshake size={35} />,
      title: 'Corporate Social Responsibility (CSR)',
      desc: 'Collaborate with us for impactful CSR projects that align with your companys values.',
    },
    {
      icon: <DollarSign size={35} />,
      title: 'Financial Partnership',
      desc: 'Sponsor campaigns, fund projects, or support events that create lasting impact.',
    },
    {
      icon: <Package size={35} />,
      title: 'Resource Sharing',
      desc: 'Provide tools, technology, or services that strengthen and expand our mission.',
    },
    {
      icon: <UserCheck size={35} />,
      title: 'Skill-Based Volunteering',
      desc: 'Contribute your professional expertise to empower communities and individuals.',
    },
    {
      icon: <Megaphone size={35} />,
      title: 'Awareness Collaboration',
      desc: 'Help us spread the word through campaigns, social media, and events.',
    },
  ];

  const stats = [
    { number: '5000', label: 'Children Educated' },
    { number: '1200', label: 'Women Empowered' },
    { number: '150', label: 'Events Organized' },
    { number: '10000', label: 'Lives Impacted' },
  ];

  // Animated counter states for each stat
  const [animatedStats, setAnimatedStats] = useState([0, 0, 0, 0]);

  // Background images array - working URLs
  const backgroundImages = [
    img1,
    'https://scontent.fdel18-1.fna.fbcdn.net/v/t39.30808-6/497111045_3847355075528118_914978481138129552_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=833d8c&_nc_ohc=qO_8T18QTngQ7kNvwHYXP4T&_nc_oc=Adnrv58xBBQgiQXaGoQUtMbQIy9UyCk-hZ4b0HJGyQHZULsBOqpbHIWZ_aCv3L1iETk&_nc_zt=23&_nc_ht=scontent.fdel18-1.fna&_nc_gid=1jn-KsbwB5cqOVPsSKWzSA&oh=00_AfaqePcLnCvH-OwN5Y9WW1puRIOKg4e8tD5NOmqwEmuiKQ&oe=68D83605',
    'https://scontent.fdel18-1.fna.fbcdn.net/v/t39.30808-6/488895075_3809466272650332_7473364517911968731_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=103&ccb=1-7&_nc_sid=cc71e4&_nc_ohc=7so0w4BgWRYQ7kNvwE7inJi&_nc_oc=AdkE_tIJyXz5SJvG2fbpE8-s5h6bNKFXuY8GENDVQfdW9e_EyaRN5DCh0ZW6ad2r8Pk&_nc_zt=23&_nc_ht=scontent.fdel18-1.fna&_nc_gid=DFbSbHW5HtO7IIDvbW3Cdg&oh=00_AfYkAAMAMygtlFtDSTychBAh_yl1pNz0ITW-1vmZ97pRCQ&oe=68D83220',
    'https://scontent.fdel18-1.fna.fbcdn.net/v/t39.30808-6/497528495_3847469528850006_5019970353389363726_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=833d8c&_nc_ohc=S6qOwq0qNG0Q7kNvwGV3e6k&_nc_oc=AdmgARLkkF-D_fFN25eLQPmU0CkRDR6D3jvjI7aK6LAsC8JWKDbBuXryXl9xs8pA7LE&_nc_zt=23&_nc_ht=scontent.fdel18-1.fna&_nc_gid=Ra4COUy7JR6O8pFGGeGCwA&oh=00_Afaq4o6HdP1yxxszmiCSR6yNeWhvj6J52qll5xsHmrdtfA&oe=68D82E47',
    img2,
    img3,
  ];

  // Background slideshow state
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [imagesLoaded, setImagesLoaded] = useState(false);

  // Counter animation useEffect
  useEffect(() => {
    const targetNumbers = stats.map((stat) =>
      parseInt(stat.number.replace(/[+,]/g, '')),
    );

    const animateCounters = () => {
      const duration = 2500;
      const frameRate = 60; 
      const totalFrames = duration / frameRate;

      const increments = targetNumbers.map((target) => target / totalFrames);
      let currentFrame = 0;

      const timer = setInterval(() => {
        currentFrame++;

        if (currentFrame <= totalFrames) {
          setAnimatedStats((prev) =>
            prev.map((current, index) => {
              const newValue = Math.floor(increments[index] * currentFrame);
              return Math.min(newValue, targetNumbers[index]);
            }),
          );
        } else {
          setAnimatedStats(targetNumbers);
          clearInterval(timer);
        }
      }, frameRate);

      return () => clearInterval(timer);
    };

    // Start animation after a small delay
    const startTimer = setTimeout(animateCounters, 500);

    return () => {
      clearTimeout(startTimer);
    };
  }, []);

  // Preload images
  useEffect(() => {
    const imagePromises = backgroundImages.map((src) => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = resolve;
        img.onerror = reject;
        img.src = src;
      });
    });

    Promise.all(imagePromises)
      .then(() => {
        setImagesLoaded(true);
      })
      .catch((error) => {
        console.log('Some images failed to load:', error);
        setImagesLoaded(true); // Still show what we can
      });
  }, []);

  // Background slideshow effect
  useEffect(() => {
    if (!imagesLoaded) return;

    const slideInterval = setInterval(() => {
      setCurrentImageIndex(
        (prevIndex) => (prevIndex + 1) % backgroundImages.length,
      );
    }, 3000);

    return () => clearInterval(slideInterval);
  }, [imagesLoaded, backgroundImages.length]);

  // Animation state for "Lives" word
  const [animatedText, setAnimatedText] = useState('');
  const targetWord = 'Lives';

  // Smooth typing animation
  useEffect(() => {
    let currentIndex = 0;
    let isAdding = true;
    let timeoutId;

    const animate = () => {
      if (isAdding) {
        if (currentIndex <= targetWord.length) {
          setAnimatedText(targetWord.slice(0, currentIndex));
          currentIndex++;
          timeoutId = setTimeout(animate, 100);
        } else {
          isAdding = false;
          timeoutId = setTimeout(() => {
            currentIndex = targetWord.length - 1;
            animate();
          }, 2000);
        }
      } else {
        if (currentIndex >= 0) {
          setAnimatedText(targetWord.slice(0, currentIndex));
          currentIndex--;
          timeoutId = setTimeout(animate, 80);
        } else {
          isAdding = true;
          currentIndex = 0;
          timeoutId = setTimeout(animate, 300);
        }
      }
    };

    const startAnimation = setTimeout(animate, 500);

    return () => {
      clearTimeout(startAnimation);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

  // EmailJS form submission - Same as Contact form
  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus('');

    // EmailJS send form
    emailjs
      .sendForm(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        form.current,
        {
          publicKey: EMAILJS_CONFIG.PUBLIC_KEY,
        },
      )
      .then(
        (result) => {
          console.log('SUCCESS!', result.text);
          setStatus('success');
          setFormData({
            firstName: '',
            lastName: '',
            email: '',
            message: '',
          });
          setLoading(false);

          // Auto hide success message after 5 seconds
          setTimeout(() => setStatus(''), 5000);
        },
        (error) => {
          console.log('FAILED...', error.text);
          setStatus('error');
          setLoading(false);

          // Auto hide error message after 5 seconds
          setTimeout(() => setStatus(''), 5000);
        },
      );
  };

  // Handle input changes - Same mapping as Contact form
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    // Map EmailJS field names to state keys
    const fieldMapping = {
      from_first_name: 'firstName',
      from_last_name: 'lastName',
      user_email: 'email',
      message: 'message',
    };

    const stateKey = fieldMapping[name] || name;

    setFormData((prev) => ({
      ...prev,
      [stateKey]: value,
    }));
  };

  return (
    <>
      <section
        id="home"
        className="relative min-h-screen w-full overflow-hidden mt-20"
        data-animate
        data-animate-once
      >
        {/* Fallback Background Color */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 " />

        {/* Background Images with Smooth Crossfade */}
        {imagesLoaded &&
          backgroundImages.map((image, index) => (
            <div
              key={`bg-${index}`}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === currentImageIndex ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                backgroundImage: `url('${image}')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                zIndex: 1,
              }}
            />
          ))}

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60 z-10" />

        {/* Loading State */}
        {!imagesLoaded && (
          <div className="absolute inset-0 flex items-center justify-center z-5">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
          </div>
        )}

        {/* Content Container */}
        <div className="relative z-20 mx-auto max-w-7xl px-6 lg:px-8 py-16 lg:py-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start min-h-[80vh]">
            {/* Left Side - Content (60% width) */}
            <div
              className="lg:col-span-7 flex flex-col justify-center mt-20"
              data-animate
              data-animate-once
            >
              {/* Main Heading with Smooth Animation */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-6xl font-black text-white leading-tight mb-8 drop-shadow-lg">
                Helping People,
                <br />
                <span className="text-orange-400 inline-block min-w-[200px] lg:min-w-[280px] relative">
                  Foundation
                </span>
              </h1>

              {/* Subheading */}
              <h2 className="text-xl sm:text-2xl lg:text-2xl font-bold text-white mb-6 max-w-2xl leading-relaxed drop-shadow-md">
                Together we can bring hope, health, and education to every
                corner of society.
              </h2>

              {/* Paragraph */}
              <p className="text-lg lg:text-xl text-white/90 font-normal leading-snug mb-10 max-w-2xl drop-shadow-md">
                Helping People Foundation is dedicated to supporting
                underprivileged communities by providing education, healthcare,
                food, and essential resources. With the support of volunteers
                and donors, we work to create a society where no one is left
                behind. Join us today and be a part of real change.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 max-w-lg">
                <Link to={'/donate'}>
                  <button className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg rounded-lg transition-all duration-200 shadow-lg transform hover:scale-105 hover:shadow-xl">
                    Make a Donation
                  </button>
                </Link>
                <Link to={'/contact'}>
                  <button className="px-8 py-4 border-2 border-white text-white hover:bg-white hover:text-blue-600 font-semibold text-lg rounded-lg transition-all duration-200 bg-white/10 backdrop-blur-sm transform hover:scale-105">
                    Lets Talk
                  </button>
                </Link>
              </div>
            </div>

            {/* Right Side - Contact Form (Same as Contact Us page) */}
            <div
              className="lg:col-span-5 flex justify-center lg:justify-end mt-20"
              data-animate
              data-animate-once
            >
              <div className="w-full max-w-md bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-2xl transform transition-all duration-300 hover:shadow-3xl">
                {/* Form Title */}
                <h3 className="text-3xl font-bold text-blue-700 text-center mb-8">
                  Get Involved
                </h3>

                {/* Status Messages - Same as Contact form */}
                {status === 'success' && (
                  <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-green-800 font-medium">
                      ✅ Message sent successfully!
                    </p>
                    <p className="text-green-600 text-sm">
                      We'll get back to you soon.
                    </p>
                  </div>
                )}

                {status === 'error' && (
                  <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-red-800 font-medium">
                      ❌ Failed to send message
                    </p>
                    <p className="text-red-600 text-sm">
                      Please try again or contact us directly.
                    </p>
                  </div>
                )}

                {/* Contact Form - Same structure as Contact Us page */}
                <form ref={form} onSubmit={handleSubmit} className="space-y-6">
                  {/* Name Fields - First & Last - Same as Contact form */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Name <span className="text-red-500">*</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <input
                          type="text"
                          name="from_first_name" // EmailJS template variable
                          value={formData.firstName}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                          placeholder="First name"
                          required
                        />
                        <p className="text-xs text-gray-500 mt-2">First</p>
                      </div>
                      <div>
                        <input
                          type="text"
                          name="from_last_name" // EmailJS template variable
                          value={formData.lastName}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                          placeholder="Last name"
                        />
                        <p className="text-xs text-gray-500 mt-2">Last</p>
                      </div>
                    </div>
                  </div>

                  {/* Email Field - Same as Contact form */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="user_email" // EmailJS template variable
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                      placeholder="your.email@example.com"
                      required
                    />
                  </div>

                  {/* Message Field - Same as Contact form */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Comment or Message
                    </label>
                    <textarea
                      name="message" // EmailJS template variable
                      value={formData.message}
                      onChange={handleInputChange}
                      rows="6"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-colors"
                      placeholder="Tell us about your inquiry..."
                    />
                  </div>

                  {/* Submit Button - Same as Contact form */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="bg-blue-700 hover:bg-blue-800 disabled:bg-blue-400 disabled:cursor-not-allowed text-white px-8 py-3 rounded-full font-medium transition-colors transform hover:scale-105 active:scale-95 disabled:transform-none"
                  >
                    {loading ? (
                      <span className="flex items-center justify-center">
                        <svg
                          className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          />
                        </svg>
                        Sending...
                      </span>
                    ) : (
                      'Submit Message'
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Slideshow Indicators */}
        {imagesLoaded && (
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-30 flex space-x-2">
            {backgroundImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentImageIndex
                    ? 'bg-white scale-125'
                    : 'bg-white/50 hover:bg-white/75'
                }`}
              />
            ))}
          </div>
        )}
      </section>

      {/* Rest of your existing sections remain unchanged */}
      <section
        id="about"
        className="relative bg-gray-50 py-16 lg:py-20 overflow-hidden"
        data-animate
        data-animate-once
      >
        {/* Background Curved Shape */}
        <div className="absolute top-0 right-0 w-1/2 h-full">
          <div className="absolute top-1/4 right-0 w-96 h-96 bg-gradient-to-l from-cyan-300 to-blue-50 rounded-full opacity-60 transform translate-x-1/3 -translate-y-1/4" />
          <div className="absolute top-1/2 right-0 w-80 h-80 bg-gradient-to-l from-teal-200 to-cyan-50 rounded-full opacity-50 transform translate-x-1/4" />
        </div>

        {/* Main Content Container */}
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Side - Text Content */}
            <div className="lg:col-span-7 space-y-8">
              {/* Tagline */}
              <p className="text-[14px] font-medium text-blue-600 uppercase tracking-wide">
                Serving Humanity, One Step at a Time
              </p>

              {/* Main Heading */}
              <h2 className="text-5xl font-bold text-blue-900 leading-tight">
                About Helping People Foundation
              </h2>

              {/* Description Paragraphs */}
              <div className="space-y-6 text-gray-600 text-lg leading-relaxed max-w-2xl">
                <p>
                  The Helping People Foundation is a non-profit organization
                  dedicated to bringing meaningful change to society. We work
                  relentlessly to support children, women, and marginalized
                  communities by providing access to education, healthcare, and
                  sustainable development opportunities.
                </p>

                <p>
                  Our approach is rooted in compassion, transparency, and a
                  belief that together we can create a world where no one is
                  left behind. We organize awareness programs, cultural
                  activities, scholarships, and social drives to uplift those in
                  need.
                </p>
              </div>

              {/* GMB Button */}
              <div className="pt-4">
                <a href="https://maps.app.goo.gl/BfZH7cJKbWrJcvm9A">
                  <button className="cursor-pointer px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold rounded-lg transition-colors duration-200">
                    Click My GMB
                  </button>
                </a>
              </div>

              {/* Google Rating */}
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5 text-yellow-400 fill-current"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <a
                  href="#"
                  className="text-blue-600 hover:text-blue-800 font-medium"
                >
                  4.9 rating on Google
                </a>
              </div>

              {/* Separator Line */}
              <hr className="border-gray-300 my-8 max-w-2xl" />

              {/* Phone Number */}
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                  <PhoneIcon className="w-5 h-5 text-white" />
                </div>
                <a
                  href="tel:+917011473463"
                  className="text-xl font-bold text-blue-600 hover:text-blue-800 transition-colors"
                >
                  +91 9999166123
                </a>
              </div>
            </div>

            {/* Right Side - Logo and Design */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-96 h-96 flex items-center justify-center">
                {/* Main Circular Logo Container */}
                <div className="relative w-80 h-70   bg-transparent flex items-center justify-center">
                  {/* Colorful People Icons around the circle */}
                  <div className="absolute inset-0 ">
                    <img
                      src={logo}
                      alt="NGO Logo"
                      className="w-full h-full object-contain "
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Column - Image */}
            <div className="lg:col-span-5 flex justify-center lg:justify-start">
              <div className="relative">
                <img
                  src={img4}
                  alt="Mr. Rajeev Kumar - Founder & Director"
                  className="w-full max-w-sm lg:max-w-md h-auto rounded-2xl shadow-lg object-cover"
                  style={{ aspectRatio: '3/4' }}
                  onError={(e) => {
                    // Fallback to placeholder if image fails to load
                    e.target.src =
                      'https://helpingpeoplefoundation.com/wp-content/uploads/2025/08/Rajeev-kumar-Helping-People-foundation.jpg';
                  }}
                />
              </div>
            </div>

            {/* Right Column - Text Content */}
            <div className="lg:col-span-7 space-y-6">
              {/* Main Heading */}
              <h2 className="text-4xl lg:text-5xl font-bold text-blue-900 leading-tight">
                Mr. Rajeev Kumar
              </h2>

              {/* Subheading */}
              <p className="text-xl lg:text-2xl text-blue-600 font-medium italic">
                (Founder & Director)
              </p>

              {/* Description Paragraphs */}
              <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                <p>
                  Mr. Rajeev Kumar is the visionary Founder & Director of{' '}
                  <strong className="text-gray-800">
                    Helping People Foundation
                  </strong>
                  . With a deep passion for social service, he has dedicated his
                  life to supporting underprivileged children, empowering women,
                  and uplifting communities through education and social
                  initiatives.
                </p>

                <p>
                  Under his leadership, the foundation has become a trusted name
                  in providing scholarships, sponsoring girl child marriages,
                  organizing cultural programs, and ensuring that the
                  underprivileged have access to opportunities for a better
                  life.
                </p>
              </div>

              {/* Inspirational Quote */}
              <blockquote className="border-l-4 border-blue-600 pl-6 py-4 my-8">
                <p className="text-lg italic text-gray-500 leading-relaxed">
                  "True service to humanity is the greatest form of worship."
                </p>
              </blockquote>

              {/* Signature */}
              <p className="text-lg font-bold text-gray-700 mb-8">
                Rajeev Kumar
              </p>

              {/* CTA Button */}
              <div className="pt-4">
                <Link to={'/about'}>
                  <button className="group inline-flex items-center px-6 py-3 border-2 border-blue-900 text-blue-900 font-semibold rounded-lg hover:bg-blue-900 hover:text-white transition-all duration-300 ease-in-out">
                    <span>Know more about us</span>
                    <svg
                      className="ml-2 w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 mt-20">
          {/* Impact Numbers Section */}
          <div className="text-center mb-20 lg:mb-24">
            {/* Main Heading */}
            <h1 className="text-4xl  font-bold text-blue-800 mb-16 lg:mb-20">
              Our Impact in Numbers
            </h1>

            {/* Statistics Grid with Animation */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl font-bold text-blue-800 mb-3">
                    {animatedStats[index].toLocaleString()}
                    {stat.number.includes('+') ? '+' : ''}
                  </div>
                  <div className="text-base lg:text-lg font-medium text-gray-600">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action Section */}
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-3xl  font-bold text-blue-800 mb-6 lg:mb-8">
              Join Us in Making a Difference
            </h2>

            <p className="text-lg  text-gray-700 leading-relaxed mb-10 lg:mb-12 max-w-2xl mx-auto">
              Your support can help a child learn, empower a woman, and bring
              hope to families in need.
            </p>

            <Link to={'/donate'}>
              <button className="inline-flex items-center px-4 py-2 bg-blue-800 hover:bg-blue-900 text-white font-semibold text-lg rounded-lg transition-colors duration-200 shadow-lg hover:shadow-xl transform hover:scale-[1.02]">
                Donate Now
              </button>
            </Link>
          </div>
        </div>

        {/* Quote Section - Responsive */}
        <div className="min-h-[150px] sm:min-h-[180px] md:min-h-[200px] bg-gradient-to-br from-blue-50 to-blue-100 relative overflow-hidden flex items-center justify-center py-8 sm:py-12 mt-20">
          {/* Background Geometric Shapes - Responsive */}
          <div className="absolute inset-0">
            {/* Large circle - responsive sizes */}
            <div className="absolute top-0 right-0 w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 bg-blue-200 rounded-full opacity-30 transform translate-x-1/4 -translate-y-1/4"></div>

            {/* Medium circle - responsive */}
            <div className="absolute top-1/3 right-4 sm:right-6 md:right-10 w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 bg-white rounded-full opacity-40"></div>

            {/* Small circle - responsive */}
            <div className="absolute bottom-10 sm:bottom-16 md:bottom-20 right-1/4 w-16 h-16 sm:w-24 sm:h-24 md:w-32 md:h-32 bg-blue-300 rounded-full opacity-25"></div>

            {/* Left side circles for balance - responsive */}
            <div className="absolute top-10 sm:top-16 md:top-20 left-4 sm:left-6 md:left-10 w-24 h-24 sm:w-36 sm:h-36 md:w-48 md:h-48 bg-blue-100 rounded-full opacity-25"></div>
            <div className="absolute bottom-16 sm:bottom-24 md:bottom-32 left-8 sm:left-12 md:left-20 w-12 h-12 sm:w-18 sm:h-18 md:w-24 md:h-24 bg-white rounded-full opacity-30"></div>
          </div>

          {/* Main Content Container - Responsive Padding */}
          <div className="relative z-10 text-center px-4 sm:px-6 md:px-8 max-w-xs sm:max-w-2xl md:max-w-3xl lg:max-w-4xl mx-auto">
            {/* Main Quote Text - Responsive Typography */}
            <div className="relative z-10 text-center px-8 max-w-4xl mx-auto">
              {/* Main Quote Text - Center में */}
              <h1 className="text-4xl font-bold text-blue-800 leading-tight mb-10">
                Emergency Relief
              </h1>

              <h5 className="text-[#868686]">
                At Helping People Foundation, we stand by those in need during
                emergencies, whether it's a health crisis, natural disaster, or
                personal hardship. Our mission is to ensure that no one faces an
                emergency alone.
              </h5>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-[#f5f8ff] py-14 md:py-20">
        <div className="max-w-6xl mx-auto px-5 md:px-6">
          {/* Row 1: Image Left, Text Right */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* Image */}
            <div className="rounded-2xl shadow-[0_12px_28px_rgba(15,23,42,0.08)] overflow-hidden">
              <img
                src={img14} /* replace with your image */
                alt="COVID-19 relief distribution"
                className="w-full h-full max-h-[360px] object-cover"
              />
            </div>

            {/* Text */}
            <div className="">
              <h3 className="text-2xl md:text-3xl font-extrabold text-blue-800 mb-3">
                COVID-19 and Health Emergencies
              </h3>
              <p className="text-gray-700 leading-8">
                During health crises like COVID-19, we provided free oxygen
                cylinders, medicines, food kits, and medical counseling. Our
                rapid response helped hundreds of people survive critical health
                emergencies, providing hope and care in their time of need.
              </p>
            </div>
          </div>

          {/* Spacer */}
          <div className="h-14 md:h-16" />

          {/* Row 2: Text Left, Image Right */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* Text */}
            <div>
              <h3 className="text-2xl md:text-3xl font-extrabold text-blue-800 mb-3">
                Natural Disasters and Accidents
              </h3>
              <p className="text-gray-700 leading-8">
                Our team responds to floods, fires, accidents, and other
                disasters by providing emergency rescue, temporary shelters,
                essential kits, and counseling for affected individuals and
                families. We ensure immediate relief reaches those who need it
                most.
              </p>
            </div>

            {/* Image */}
            <div className="rounded-2xloverflow-hidden">
              <img
                src={img15} /* replace with your image */
                alt="Disaster response team on field"
                className="w-full h-full max-h-[380px] object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-white py-10 sm:py-12 md:py-14 mb-6 sm:mb-8 md:mb-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-5 md:px-6">
          {/* Section Title - Responsive */}
          <h2 className="text-center text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-thin text-blue-800 mb-8 sm:mb-10">
            Different Ways to Partner With Us
          </h2>

          {/* Partnership Cards - Responsive */}
          <div className="space-y-4 sm:space-y-5">
            {Damn.map((item, idx) => (
              <div
                key={idx}
                className="
                  relative flex flex-col sm:flex-row items-start gap-3 sm:gap-4 md:gap-5 bg-[#f7faff] rounded-xl
                  shadow-[0_8px_24px_rgba(15,23,42,0.08)] p-4 sm:p-5
                  transform transition-transform transition-shadow duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]
                  hover:translate-x-2 hover:shadow-[0_12px_32px_rgba(15,23,42,0.12)]
                  before:content-[''] before:absolute before:left-0 before:top-0 before:h-full
                  before:w-[4px] sm:before:w-[6px] before:bg-blue-800 before:rounded-l-xl
                "
              >
                {/* Icon - Responsive */}
                <div className="text-blue-800 text-2xl sm:text-3xl md:text-4xl leading-none flex-shrink-0">
                  {item.icon}
                </div>

                {/* Content */}
                <div>
                  <h3 className="text-base sm:text-lg md:text-xl font-bold text-blue-800 mb-1 sm:mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Dashboard;
