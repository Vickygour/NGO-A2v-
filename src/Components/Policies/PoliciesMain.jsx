import React from 'react';
import img1 from '../../assets/Financial.jpg';

const PoliciesMain = () => {
  const policies = [
    {
      title: 'Child Protection Policy',
      desc: 'We are committed to safeguarding children from all forms of abuse and exploitation. Every staff member and volunteer must adhere to strict child protection standards.',
    },
    {
      title: 'Financial Accountability',
      desc: 'All donations are carefully tracked and independently audited to ensure responsible use. We publish annual reports openly to maintain transparency.',
    },
    {
      title: 'Anti-Discrimination Policy',
      desc: 'We provide equal opportunities regardless of gender, religion, caste, or economic status. Inclusion and fairness guide all our activities.',
    },
    {
      title: 'Volunteer Code of Conduct',
      desc: 'All volunteers are expected to uphold integrity, respect, and compassion. Misconduct of any kind is not tolerated.',
    },
    {
      title: 'Data Privacy Policy',
      desc: 'We respect the privacy of our donors, beneficiaries, and partners. Personal information is never misused or shared without consent.',
    },
    {
      title: 'Environmental Responsibility',
      desc: 'We are dedicated to eco-friendly practices, minimizing waste, and ensuring sustainability in every project we undertake.',
    },
  ];

  return (
    <>
      {/* Hero Section - Responsive */}
      <section className="relative w-full min-h-[300px] sm:min-h-[350px] md:min-h-[400px] lg:min-h-[450px] xl:min-h-[500px] flex items-center justify-center overflow-hidden mt-20">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/team-photo.jpg')`,
            backgroundPosition: 'center center',
          }}
        >
          {/* Dark Overlay - Main Image */}
          <div
            className="absolute inset-0"
            style={{
              backgroundColor: 'rgba(0, 0, 0, 0.6)',
              zIndex: 3,
            }}
          ></div>

          {/* Fallback Background */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-gray-700 to-gray-900 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url('${img1}')`,
              zIndex: 2,
            }}
          />

          {/* Dark Overlay - Fallback Image */}
          <div
            className="absolute inset-0"
            style={{
              backgroundColor: 'rgba(0, 0, 0, 0.6)',
              zIndex: 2,
            }}
          ></div>
        </div>

        {/* Content Container - Responsive */}
        <div className="relative z-10 w-full max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-4 sm:space-y-6 lg:space-y-8">
            {/* Main Heading - Responsive Typography */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight tracking-tight drop-shadow-lg">
              Policies & Guidelines
            </h1>
            {/* Subtitle - Responsive Typography */}
            <h5 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-thin text-white leading-tight tracking-tight drop-shadow-lg px-2">
              Transparency, accountability, and protection - the core principles
              that guide our work
            </h5>
          </div>
        </div>
      </section>

      {/* Quote Section - Responsive (Updated Content) */}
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
            Building Trust Through Transparency
          </h1>

          {/* Description - Responsive Typography */}
          <h5 className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed">
            At Helping People Foundation, we believe in maintaining the highest
            standards of ethics, transparency, and accountability. Our policies
            ensure that every action we take is guided by principles of
            integrity, respect, and responsibility towards the communities we
            serve.
          </h5>
        </div>
      </div>

      {/* Policies Grid Section - Responsive */}
      <section className="w-full bg-white py-10 sm:py-12 md:py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-5 md:px-6">
          {/* Header - Responsive */}
          <h2 className="text-center text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-thin text-blue-900 mb-3 sm:mb-4">
            Our Policies & Guidelines
          </h2>
          <p className="text-center text-gray-600 max-w-4xl mx-auto leading-relaxed text-sm sm:text-base md:text-lg px-2">
            Transparency, accountability, and protection are the guiding
            principles of the Helping People Foundation. These policies ensure
            that our work is ethical, inclusive, and responsible.
          </p>

          {/* Responsive Grid - Mobile First Approach */}
          <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {policies.map((policy, i) => (
              <div
                key={i}
                className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-7 shadow-[0_8px_24px_rgba(15,23,42,0.08)]
                         transition-transform transition-shadow duration-400
                         hover:-translate-y-1.5 hover:shadow-[0_14px_36px_rgba(15,23,42,0.12)]"
              >
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-blue-800 mb-2 sm:mb-3">
                  {policy.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                  {policy.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Responsive */}
      <section className="w-full py-8 sm:py-10 md:py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-5 md:px-6">
          <div className="bg-[#0f3ea3] text-white rounded-2xl sm:rounded-3xl px-4 sm:px-6 md:px-10 py-8 sm:py-10 md:py-12 lg:py-16 text-center shadow-[0_10px_28px_rgba(15,23,42,0.12)]">
            {/* CTA Heading - Responsive */}
            <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-thin mb-3 sm:mb-4">
              Stand With Us
            </h3>

            {/* CTA Description - Responsive */}
            <p className="text-white/80 max-w-4xl mx-auto leading-relaxed text-sm sm:text-base md:text-lg px-2">
              By following strong policies and ethical practices, we build a
              safe and transparent future. Join us in this mission.
            </p>

            {/* CTA Button - Responsive */}
            <div className="mt-4 sm:mt-6">
              <button
                type="button"
                className="inline-flex items-center justify-center bg-white text-[#0f3ea3]
                         rounded-lg sm:rounded-xl px-4 sm:px-5 py-2.5 sm:py-3 text-sm sm:text-base font-medium
                         shadow-[0_6px_18px_rgba(15,23,42,0.12)]
                         transition-all duration-200 hover:shadow-[0_10px_22px_rgba(15,23,42,0.16)]
                         hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-white/60"
              >
                Get Involved
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default PoliciesMain;
