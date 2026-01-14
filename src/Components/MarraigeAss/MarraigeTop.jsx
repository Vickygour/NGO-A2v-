import React from 'react';

import img1 from '../../assets/Marriage-Assistance-for-Underprivileged-Women.jpg';


const MarraigeTop = () => {


  const items = [
    {
      icon: '💰',
      label: 'Donating:',
      text: 'Fund weddings and help underprivileged brides',
    },
    {
      icon: '🤝',
      label: 'Volunteering:',
      text: 'Assist in organizing weddings or mentoring families',
    },
    {
      icon: '📣',
      label: 'Spreading Awareness:',
      text: 'Help us reach more women who need assistance',
    },
  ];

  return (
    <>
      {/* Hero Section - Responsive */}
      <section className="relative w-full min-h-[300px] sm:min-h-[350px] md:min-h-[400px] lg:min-h-[450px] xl:min-h-[500px] flex items-center justify-center overflow-hidden mt-16 sm:mt-20">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/team-photo.jpg')`,
            backgroundPosition: 'center center',
          }}
        >
          {/* Dark Overlay - Responsive */}
          <div
            className="absolute inset-0"
            style={{
              backgroundColor: 'rgba(0, 0, 0, 0.6)',
              zIndex: 1,
            }}
          ></div>

          {/* Fallback Background */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-gray-700 to-gray-900"
            style={{
              backgroundImage: `url('${img1}')`,
              zIndex: 0,
            }}
          />
        </div>

        {/* Content Container - Responsive */}
        <div className="relative z-10 w-full max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-4 sm:space-y-6 lg:space-y-8">
            {/* Main Heading - Responsive Typography */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight tracking-tight drop-shadow-lg">
              Marriage Assistance for Underprivileged Women
            </h1>
          </div>
        </div>
      </section>

      {/* Quote Section - Responsive */}
      <div className="min-h-[200px] sm:min-h-[250px] md:min-h-[300px] lg:min-h-[320px] bg-gradient-to-br from-blue-50 to-blue-100 relative overflow-hidden flex items-center justify-center py-8 sm:py-12">
        {/* Background Geometric Shapes - Responsive */}
        <div className="absolute inset-0">
          {/* Large circle - responsive sizes */}
          <div className="absolute top-0 right-0 w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 bg-blue-200 rounded-full opacity-30 transform translate-x-1/4 -translate-y-1/4"></div>

          {/* Medium circle - responsive */}
          <div className="absolute top-1/3 right-4 sm:right-6 md:right-10 w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 bg-white rounded-full opacity-40"></div>

          {/* Small circle - responsive */}
          <div className="absolute bottom-10 sm:bottom-16 md:bottom-20 right-1/4 w-16 h-16 sm:w-24 sm:h-24 md:w-32 md:h-32 bg-blue-300 rounded-full opacity-25"></div>

          {/* Extra large background circle - responsive */}
          <div className="absolute top-1/4 right-0 w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] md:w-[500px] md:h-[500px] lg:w-[600px] lg:h-[600px] bg-gradient-to-br from-blue-100 to-transparent rounded-full opacity-20 transform translate-x-1/3"></div>

          {/* Left side circles for balance - responsive */}
          <div className="absolute top-10 sm:top-16 md:top-20 left-4 sm:left-6 md:left-10 w-24 h-24 sm:w-36 sm:h-36 md:w-48 md:h-48 bg-blue-100 rounded-full opacity-25"></div>
          <div className="absolute bottom-16 sm:bottom-24 md:bottom-32 left-8 sm:left-12 md:left-20 w-12 h-12 sm:w-18 sm:h-18 md:w-24 md:h-24 bg-white rounded-full opacity-30"></div>
        </div>

        {/* Main Content Container - Responsive */}
        <div className="relative z-10 text-center px-4 sm:px-6 md:px-8 max-w-xs sm:max-w-2xl md:max-w-3xl lg:max-w-4xl mx-auto">
          {/* Main Quote Text - Responsive Typography */}
          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-blue-800 leading-tight mb-6 sm:mb-8 lg:mb-10">
            Empowering Dreams, One Marriage at a Time
          </h1>

          {/* Description - Responsive Typography */}
          <h5 className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed">
            At Helping People Foundation, we believe every woman deserves a
            beautiful and dignified wedding, regardless of her financial
            situation. Many underprivileged women face social and economic
            barriers that prevent them from celebrating their special day. Our
            Marriage Assistance Program is dedicated to bringing joy, dignity,
            and hope to these women and their families.
          </h5>
        </div>
      </div>

      {/* Our Mission Section - Responsive */}
      <section className="bg-gray-100 py-12 sm:py-16 lg:py-20 px-4 sm:px-6 md:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Header Section - Responsive */}
          <div className="text-center mb-12 sm:mb-16">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-blue-600 mb-3 sm:mb-4">
              Our Mission
            </h1>
            <div className="w-16 sm:w-20 h-1 sm:h-1.5 bg-orange-500 mx-auto"></div>
          </div>

          {/* Mission Statement Paragraph - Responsive */}
          <div className="text-center mb-12 sm:mb-16">
            <p className="text-gray-700 text-base sm:text-lg lg:text-xl leading-relaxed max-w-4xl mx-auto font-medium">
              Our mission is to provide financial and emotional support to
              underprivileged women so they can celebrate their marriages with
              dignity and happiness. By supporting these weddings, we aim to:
            </p>
          </div>

          {/* Centered Goals List - Responsive */}
          <div className="flex justify-center">
            <div className="space-y-6 sm:space-y-8">
              {/* Goal 1 */}
              <div className="flex items-center gap-4 sm:gap-6">
                <div className="text-blue-600 text-xl sm:text-2xl font-bold">
                  ✓
                </div>
                <p className="text-gray-700 text-base sm:text-lg lg:text-xl font-medium">
                  Reduce social inequality
                </p>
              </div>

              {/* Goal 2 */}
              <div className="flex items-center gap-4 sm:gap-6">
                <div className="text-blue-600 text-xl sm:text-2xl font-bold">
                  ✓
                </div>
                <p className="text-gray-700 text-base sm:text-lg lg:text-xl font-medium">
                  Strengthen family bonds
                </p>
              </div>

              {/* Goal 3 */}
              <div className="flex items-center gap-4 sm:gap-6">
                <div className="text-blue-600 text-xl sm:text-2xl font-bold">
                  ✓
                </div>
                <p className="text-gray-700 text-base sm:text-lg lg:text-xl font-medium">
                  Create joyful and memorable beginnings for women in their new
                  life
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section - Responsive */}
      <section
        className="relative min-h-[50vh] sm:min-h-[60vh] md:min-h-[70vh] lg:min-h-[80vh] flex items-center justify-center text-center overflow-hidden"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.35)), url('https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'scroll', // Changed from 'fixed' for better mobile performance
        }}
      >
        {/* Content - Responsive */}
        <div className="px-4 sm:px-6 lg:px-8 max-w-7xl w-full">
          {/* Main Heading - Responsive Typography */}
          <h1 className="text-white font-extrabold leading-tight tracking-tight text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl mb-6 sm:mb-8">
            Our Impact & How You Can Help
          </h1>

          {/* Semi-transparent dark strip - Responsive */}
          <div className="mx-auto max-w-xs sm:max-w-2xl md:max-w-3xl lg:max-w-4xl xl:max-w-5xl bg-black/40 rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8">
            <p className="text-white/90 text-sm sm:text-base md:text-lg leading-relaxed text-left mb-2 sm:mb-3">
              <span className="font-semibold">
                Over the years, Helping People Foundation
              </span>
              <span>
                {' '}
                has supported hundreds of women in celebrating their weddings.
              </span>
            </p>
            <p className="text-white/90 text-sm sm:text-base md:text-lg leading-relaxed text-left">
              Each wedding we assist is a step towards equality, dignity, and
              hope. Our success lies in the happiness of the women and families
              we serve.
            </p>
          </div>
        </div>

        {/* Optional bottom fade for readability */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 sm:h-16 md:h-20 lg:h-24 bg-gradient-to-t from-black/40 to-transparent" />
      </section>

      {/* How You Can Help Section - Responsive */}
      <section className="w-full bg-[#f7faff] py-12 sm:py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-4">
          {/* Heading - Responsive */}
          <div className="text-center mb-6 sm:mb-8 md:mb-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-blue-800">
              How You Can Help
            </h2>
            <div className="w-12 sm:w-16 h-1 sm:h-1.5 bg-orange-500 rounded-full mx-auto mt-2 sm:mt-3"></div>
          </div>

          {/* Help Cards - Responsive */}
          <div className="space-y-4 sm:space-y-5 md:space-y-6">
            {items.map((item, idx) => (
              <div
                key={idx}
                className="mx-auto w-full sm:w-[95%] md:w-[92%] bg-white rounded-2xl sm:rounded-full shadow-[0_8px_24px_rgba(30,64,175,0.08)] p-4 sm:p-5"
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 md:gap-5">
                  <span className="text-2xl sm:text-3xl flex-shrink-0">
                    {item.icon}
                  </span>
                  <p className="text-gray-800 text-sm sm:text-base md:text-lg leading-relaxed">
                    <span className="font-semibold text-black mr-1">
                      {item.label}
                    </span>
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Quote - Responsive */}
          <p className="text-center italic text-blue-800 text-base sm:text-lg md:text-xl mt-8 sm:mt-10 md:mt-12 px-2">
            "Every woman deserves to start her married life with hope,
            happiness, and dignity."
          </p>

          {/* Closing Line - Responsive */}
          <p className="text-center text-gray-600 text-sm sm:text-base md:text-lg mt-3 sm:mt-4 px-2">
            Join us in bringing smiles, joy, and dignity to women who deserve a
            beautiful start to their married life.
          </p>
        </div>
      </section>
    </>
  );
};

export default MarraigeTop;
