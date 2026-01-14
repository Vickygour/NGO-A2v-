import React from 'react';

const Education = () => {
  const impactStats = [
    {
      icon: '🏫',
      text: 'Children from poor backgrounds get admissions in good schools.',
    },
    {
      icon: '🎓',
      text: 'Bright students secure scholarships and internships.',
    },
    {
      icon: '👥',
      text: 'Families feel empowered as their children succeed in education.',
    },
    {
      icon: '❤️',
      text: 'Communities grow stronger with education and hope.',
    },
  ];

  return (
    <>
      {/* Hero Section - Responsive */}
      <section className="relative w-full min-h-[300px] sm:min-h-[350px] md:min-h-[400px] lg:min-h-[450px] flex items-center justify-center overflow-hidden md:mt-20 sm:mt-20">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/team-photo.jpg')`,
            backgroundPosition: 'center center',
          }}
        >
          {/* Multi-layer professional overlay */}
          <div className="absolute inset-0 bg-black opacity-40"></div>
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(0, 0, 0, 0.3) 100%)',
            }}
          ></div>

          {/* Fallback Background */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-gray-700 to-gray-900 -z-10"
            style={{
              backgroundImage: `url('https://helpingpeoplefoundation.com/wp-content/uploads/2025/09/497111045_3847355075528118_914978481138129552_n.jpg')`,
            }}
          />
        </div>

        {/* Content Container */}
        <div className="relative z-10 w-full max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-4 sm:space-y-6 lg:space-y-8">
            {/* Main Heading - Responsive Text Sizes */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight tracking-tight drop-shadow-lg">
              Education Support
            </h1>
          </div>
        </div>
      </section>

      {/* Quote Section - Responsive */}
      <div className="min-h-[150px] sm:min-h-[180px] md:min-h-[200px] bg-gradient-to-br from-blue-50 to-blue-100 relative overflow-hidden flex items-center justify-center py-8 sm:py-12">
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
          <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-blue-800 leading-tight">
            "Every Child Deserves The Chance To Learn, Grow, And Achieve Their
            Dreams – Regardless Of Their Financial Background."
          </h1>
        </div>
      </div>

      {/* Mission Card Section - Responsive */}
      <section className="relative h-[350px] sm:h-[400px] md:h-[450px] lg:h-[500px] overflow-hidden">
        {/* Background Image Layer */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')",
            filter: 'blur(1px) brightness(0.7)',
          }}
        />

        {/* Subtle overlay */}
        <div className="absolute inset-0 bg-blue-900/30" />

        {/* Content - Responsive */}
        <div className="relative z-20 h-full flex items-center justify-center px-4 sm:px-6">
          <div className="max-w-sm sm:max-w-2xl md:max-w-3xl lg:max-w-4xl w-full">
            {/* Mission Card - Responsive */}
            <div className="bg-blue-600/40 backdrop-blur-lg rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 shadow-2xl border border-white/20">
              {/* Header - Responsive */}
              <div className="bg-white/95 backdrop-blur-sm rounded-lg sm:rounded-xl px-3 sm:px-4 py-2 mb-4 sm:mb-6 text-center shadow-md">
                <h2 className="text-blue-800 text-lg sm:text-xl lg:text-2xl xl:text-3xl font-bold">
                  Our Mission in Education
                </h2>
              </div>

              {/* Content - Responsive Typography */}
              <div className="text-white space-y-3 sm:space-y-4 text-sm sm:text-base lg:text-lg leading-relaxed">
                <p>
                  At{' '}
                  <strong className="text-yellow-200">
                    Helping People Foundation
                  </strong>
                  , we believe that{' '}
                  <strong className="text-yellow-200">
                    education is the strongest tool to break the cycle of
                    poverty
                  </strong>
                  . Unfortunately, many bright and talented children are unable
                  to continue their studies due to financial hardships.
                </p>

                <p>
                  That's where we step in – to make sure that{' '}
                  <strong className="text-yellow-200">
                    no child is left behind because of money
                  </strong>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Cards Grid Section - Responsive */}
      <section className="bg-gray-50 py-12 sm:py-16 lg:py-20 px-4 sm:px-6 relative">
        {/* Optional Abstract Graphic - Responsive */}
        <div className="absolute top-0 left-0 w-20 h-20 sm:w-28 sm:h-28 md:w-32 md:h-32 opacity-20">
          <div className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 bg-orange-200 rounded-full absolute top-2 sm:top-4 left-2 sm:left-4"></div>
          <div className="w-8 h-2 sm:w-12 sm:h-3 md:w-16 md:h-4 bg-orange-300 rounded-full absolute top-4 sm:top-6 md:top-8 left-6 sm:left-8 md:left-12 rotate-45"></div>
        </div>

        {/* Container */}
        <div className="max-w-7xl mx-auto relative z-10">
          {/* Main Heading - Responsive */}
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-blue-800 mb-3 sm:mb-4 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3">
              <span className="text-3xl sm:text-4xl lg:text-5xl">🎓</span>
              <span>Our Mission in Education</span>
            </h2>
          </div>

          {/* Responsive Grid Cards - Mobile First Approach */}
          <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 max-w-6xl mx-auto">
            {/* Card 1: School Admissions */}
            <div className="bg-orange-300 rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-start gap-3 sm:gap-4 mb-3 sm:mb-4">
                <span className="text-2xl sm:text-3xl">📘</span>
                <h3 className="text-lg sm:text-xl font-bold text-white leading-tight">
                  School Admissions for Underprivileged Children
                </h3>
              </div>
              <p className="text-gray-900 leading-relaxed text-sm sm:text-base">
                We help financially challenged children secure admissions in
                reputed schools so they can study in the right environment and
                receive quality education.
              </p>
            </div>

            {/* Card 2: Scholarships */}
            <div className="bg-orange-300 rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-start gap-3 sm:gap-4 mb-3 sm:mb-4">
                <span className="text-2xl sm:text-3xl">🎓</span>
                <h3 className="text-lg sm:text-xl font-bold text-white leading-tight">
                  Scholarships & Mentorship
                </h3>
              </div>
              <p className="text-gray-900 leading-relaxed text-sm sm:text-base">
                We provide{' '}
                <strong>scholarships and mentorship opportunities</strong> for
                students who show exceptional talent and dedication towards
                their studies.
              </p>
            </div>

            {/* Card 3: Internship & Career */}
            <div className="bg-orange-300 rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-start gap-3 sm:gap-4 mb-3 sm:mb-4">
                <span className="text-2xl sm:text-3xl">💼</span>
                <h3 className="text-lg sm:text-xl font-bold text-white leading-tight">
                  Internship & Career Guidance
                </h3>
              </div>
              <p className="text-gray-900 leading-relaxed text-sm sm:text-base">
                For meritorious students, we also arrange{' '}
                <strong>internship opportunities</strong> in schools, colleges,
                and organizations so they gain practical knowledge and shape
                their future.
              </p>
            </div>

            {/* Card 4: Volunteering */}
            <div className="bg-orange-300 rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-start gap-3 sm:gap-4 mb-3 sm:mb-4">
                <span className="text-2xl sm:text-3xl">🤝</span>
                <h3 className="text-lg sm:text-xl font-bold text-white leading-tight">
                  Volunteering & Teaching Support
                </h3>
              </div>
              <p className="text-gray-900 leading-relaxed text-sm sm:text-base">
                Our team and volunteers regularly visit schools and communities
                to <strong>personally teach and mentor children</strong>,
                ensuring they don't feel left out and get extra academic
                support.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-gray-50">
        {/* Impact We Create Section - Responsive */}
        <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto">
            {/* Header - Responsive */}
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-blue-800 mb-4">
                Impact We Create
              </h2>
              <div className="w-24 sm:w-32 h-1 bg-blue-600 mx-auto"></div>
            </div>

            {/* Impact Stats Grid - Mobile First Responsive */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-12 sm:mb-16">
              {impactStats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg p-6 sm:p-8 text-center shadow-md hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="text-3xl sm:text-4xl mb-4 sm:mb-6 text-blue-600">
                    {stat.icon}
                  </div>
                  <p className="text-gray-800 text-sm sm:text-base leading-relaxed">
                    {stat.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Be a Part of Change CTA Section - Responsive */}
        <section className="bg-gradient-to-r from-blue-700 to-blue-800 py-12 sm:py-16 lg:py-20 px-4 sm:px-6 mx-4 sm:mx-6 mb-12 sm:mb-16 rounded-b-2xl sm:rounded-b-3xl">
          <div className="max-w-6xl mx-auto text-center">
            {/* Main Heading - Responsive */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 sm:mb-8">
              Be a Part of Change
            </h2>

            {/* Description - Responsive */}
            <p className="text-white text-base sm:text-lg lg:text-xl leading-relaxed mb-8 sm:mb-12 max-w-4xl mx-auto px-2">
              Your support can help us reach{' '}
              <strong>more children in need</strong>. Together, we can build a
              future where{' '}
              <strong>
                every child has the right to education, dignity, and opportunity
              </strong>
              .
            </p>

            {/* Action Buttons - Responsive Stack */}
            <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6">
              <button className="bg-white text-blue-700 font-semibold px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base rounded-lg hover:bg-gray-100 transition-colors duration-300 shadow-lg cursor-pointer">
                Donate Now
              </button>
              <button className="bg-white text-blue-700 font-semibold px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base rounded-lg hover:bg-gray-100 transition-colors duration-300 shadow-lg cursor-pointer">
                Sponsor a Child
              </button>
              <button className="bg-white text-blue-700 font-semibold px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base rounded-lg hover:bg-gray-100 transition-colors duration-300 shadow-lg cursor-pointer">
                Volunteer with Us
              </button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Education;
