'use client';
import React, { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import {
  Facebook,
  Twitter,
  Youtube,
  MapPin,
  Phone,
  Mail,
  Clock,
} from 'lucide-react';

const Contact = () => {
  const form = useRef();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(''); // success, error, or ''

  // EmailJS Configuration - Replace these with your actual values
  const EMAILJS_CONFIG = {
    SERVICE_ID: 'service_7g5y646', // Your Service ID from screenshot
    TEMPLATE_ID: 'template_4xnpocd', // You need to create this template
    PUBLIC_KEY: 'KKbgejhPNe_cx73na', // Get this from EmailJS dashboard
  };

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
      {/* Header Section */}
      <section className="relative bg-gradient-to-br from-white to-gray-50 py-16 lg:py-20 overflow-hidden mt-20">
        {/* Background Geometric Design */}
        <div className="absolute inset-0">
          {/* Main gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-teal-100/40" />

          {/* Geometric shapes - Right side */}
          <div className="absolute top-0 right-0 w-full h-full">
            {/* Large curved shape */}
            <div className="absolute top-0 right-0 w-2/3 h-full">
              <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-teal-200/30 via-cyan-100/20 to-transparent transform rotate-12 scale-110 origin-top-right" />
            </div>

            {/* Diagonal stripes pattern */}
            <div className="absolute top-0 right-0 w-1/2 h-full overflow-hidden">
              <div className="absolute inset-0">
                {/* Multiple diagonal lines */}
                {Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={i}
                    className="absolute bg-gradient-to-r from-teal-200/20 to-cyan-200/30"
                    style={{
                      width: '200%',
                      height: '60px',
                      transform: `rotate(45deg) translateX(${
                        i * 120 - 300
                      }px) translateY(${i * 80 - 200}px)`,
                      transformOrigin: 'center',
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Subtle overlay pattern */}
            <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-radial from-teal-100/20 via-cyan-50/10 to-transparent rounded-full" />
            <div className="absolute bottom-32 right-32 w-64 h-64 bg-gradient-radial from-blue-100/15 via-teal-50/10 to-transparent rounded-full" />
          </div>
        </div>

        {/* Content */}
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            {/* Small label */}
            <p className="text-blue-600 font-medium text-sm mb-4 tracking-wide">
              Contact-Us
            </p>

            {/* Main heading */}
            <h2 className="text-4xl lg:text-6xl font-bold text-blue-900 leading-tight mb-6">
              Have a question, want to collaborate, or need support?
            </h2>

            {/* Description */}
            <p className="text-lg text-gray-600 leading-relaxed max-w-2xl">
              Helping People Foundation is always here to listen. You can reach
              out to us directly through the following details:
            </p>
          </div>
        </div>
      </section>

      {/* Contact Details & Form Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            {/* LEFT COLUMN - Contact Information */}
            <div className="space-y-8">
              {/* Founder & Director Section */}
              <div className="pb-6 border-b border-gray-200">
                <h3 className="text-xl font-semibold text-blue-700 mb-3">
                  Founder & Director:
                </h3>
                <div className="space-y-2">
                  <p className="text-gray-700 font-medium">Mr. Rajeev Kumar</p>
                  <a
                    href="mailto:rajeevbharti0007@gmail.com"
                    className="text-blue-600 hover:text-blue-800 hover:underline transition-colors inline-flex items-center gap-2"
                  >
                    <Mail className="w-4 h-4" />
                    rajeevbharti0007@gmail.com
                  </a>
                </div>
              </div>

              {/* Mobile Section */}
              <div className="pb-6 border-b border-gray-200">
                <h3 className="text-xl font-semibold text-blue-700 mb-3">
                  Mobile
                </h3>
                <p className="text-gray-500 text-sm mb-4 leading-relaxed">
                  Interested in pretium nisl, ullamcorper enim morbi volutpat?
                  Drop us a line:
                </p>
                <a
                  href="tel:+917011473463"
                  className="text-blue-600 font-semibold hover:text-blue-800 transition-colors inline-flex items-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  +91 9999166123
                </a>
              </div>

              {/* Social Media Section */}
              <div>
                <h3 className="text-xl font-semibold text-blue-700 mb-4">
                  Keep in touch
                </h3>
                <div className="flex space-x-6">
                  <a
                    href="https://www.facebook.com/rajeevbharti0007?mibextid=ZbWKwL"
                    className="text-gray-600 hover:text-blue-600 transition-colors transform hover:scale-110"
                    aria-label="Facebook"
                  >
                    <Facebook className="w-6 h-6" />
                  </a>
                  <a
                    href="https://www.youtube.com/@helpingpeoplefoundation3206"
                    className="text-gray-600 hover:text-red-600 transition-colors transform hover:scale-110"
                    aria-label="YouTube"
                  >
                    <Youtube className="w-6 h-6" />
                  </a>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN - Contact Form */}
            <div className="bg-gray-50 p-8 rounded-xl">
              {/* Status Messages */}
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

              <form ref={form} onSubmit={handleSubmit} className="space-y-6">
                {/* Name Fields - First & Last */}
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

                {/* Email Field */}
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

                {/* Message Field */}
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

                {/* Submit Button */}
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

          {/* Bottom Section - Address, Hours, Phone */}
          <div className="border-t border-gray-200 pt-12">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              {/* Address */}
              <div className="space-y-4">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mb-4">
                  <MapPin className="w-6 h-6 text-blue-600" />
                </div>
                <h4 className="text-lg font-semibold text-blue-700 mb-3">
                  Address
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  Moon light Apartment, 120, Pocket 14,
                  <br />
                  Sector 20, Rohini, Delhi, 110086
                </p>
                <a
                  href="https://www.google.com/maps/place/Helping+People+Foundation/@28.7405962,77.1032071,17z/data=!3m1!4b1!4m6!3m5!1s0x390d01be8e2aca27:0x6a77f57a3cf4e27b!8m2!3d28.7405962!4d77.105782!16s%2Fg%2F11p64sxrq1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium transition-colors"
                >
                  <MapPin className="w-4 h-4 mr-2" />
                  Get directions
                </a>
              </div>

              {/* Work Hours */}
              <div className="space-y-4">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mb-4">
                  <Clock className="w-6 h-6 text-blue-600" />
                </div>
                <h4 className="text-lg font-semibold text-blue-700 mb-3">
                  Work hours
                </h4>
                <div className="text-gray-600 text-sm space-y-2">
                  <p>
                    <span className="font-medium">Mon-Thu:</span> 9:00-4:00
                  </p>
                  <p>
                    <span className="font-medium">Fri-Sat:</span> 9:00-3:00
                  </p>
                  <p>
                    <span className="font-medium">Sun:</span> Closed
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="space-y-4">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mb-4">
                  <Phone className="w-6 h-6 text-blue-600" />
                </div>
                <h4 className="text-lg font-semibold text-blue-700 mb-3">
                  Phone
                </h4>
                <a
                  href="tel:+917011473463"
                  className="text-gray-600 hover:text-blue-600 transition-colors text-sm font-medium"
                >
                  +91 9999166123
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-full mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Find Us on the Map
            </h2>
            <p className="text-gray-600">
              Visit our office or get directions to reach us easily
            </p>
          </div>

          <div className="bg-white rounded-xl overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3500.8537641387706!2d77.1032071!3d28.7405962!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d01be8e2aca27%3A0x6a77f57a3cf4e27b!2sHelping%20People%20Foundation!5e0!3m2!1sen!2sin!4v1695375000000!5m2!1sen!2sin"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Helping People Foundation Location"
              className="w-full h-[450px]"
            />
          </div>

          {/* Map Info Cards */}
          <div className="grid md:grid-cols-2 gap-6 mt-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-blue-600" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Office Address
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Moon light Apartment, 120, Pocket 14, Sector 20, Rohini,
                    Delhi, 110086
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <Phone className="w-5 h-5 text-green-600" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Contact Info
                  </h3>
                  <p className="text-gray-600 text-sm mb-1">
                    <a href="tel:+917011473463" className="hover:text-blue-600">
                      +91 9999166123
                    </a>
                  </p>
                  <p className="text-gray-600 text-sm">
                    <a
                      href="mailto:rajeevbharti0007@gmail.com"
                      className="hover:text-blue-600"
                    >
                      rajeevbharti0007@gmail.com
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
