import React from 'react';
import img1 from '../../assets/Helping-People-foundation.jpg';
import img2 from '../../assets/Profile.jpg';
import img3 from '../../assets/Helping-People-foundation.jpg';
import { Link } from 'react-router-dom';
export default function AboutTop() {
     const stats = [
       { number: '5000', label: 'Children Educated' },
       { number: '1200', label: 'Women Empowered' },
       { number: '150', label: 'Events Organized' },
       { number: '10000', label: 'Lives Impacted' },
     ];
     const timelineData = [
       {
         year: '2015',
         description:
           'Foundation established with the vision to support underprivileged children.',
       },
       {
         year: '2017',
         description:
           'Started girl child scholarship program, helping 200+ students.',
       },
       {
         year: '2020',
         description:
           'Launched women empowerment workshops & skill development programs.',
       },
       {
         year: '2023',
         description:
           'Reached milestone of 10,000 lives impacted through our initiatives.',
       },
     ];
  return (
    <>
      <section className="relative w-full min-h-[400px] lg:min-h-[450px] flex items-center justify-center overflow-hidden mt-20">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/team-photo.jpg')`,
            backgroundPosition: 'center center',
          }}
        >
          {/* Strong Dark Overlay - यह काम करेगा */}
          <div className="absolute inset-0 bg-black opacity-60"></div>

          {/* Fallback Background - should be behind */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-gray-700 to-gray-900 -z-10"
            style={{
              backgroundImage: `url(${img1})`,
            }}
          />
        </div>

        {/* Dark Overlay */}
        <div className="absolute inset-0  bg-opacity-50" />

        {/* Content Container */}
        <div className="relative z-10 w-full max-w-6xl px-6 lg:px-8 text-center">
          <div className="space-y-6 lg:space-y-8">
            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight tracking-tight drop-shadow-lg">
              About Us
            </h1>

            {/* Subheading Quote */}
            <h2 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-normal text-white leading-relaxed max-w-4xl mx-auto drop-shadow-md">
              "Serving Humanity, One Step at a Time"
            </h2>
          </div>
        </div>
      </section>

      <section className="relative bg-gray-50 py-10 overflow-hidden">
        {/* Background Decorative Shapes */}
        <div className="absolute inset-0">
          {/* Primary Left Shape */}
          <div
            className="absolute top-1/2 left-0 transform -translate-y-1/2 -translate-x-1/2"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(224, 247, 250, 0.8) 0%, rgba(224, 247, 250, 0.4) 50%, transparent 100%)',
              width: '600px',
              height: '400px',
              borderRadius: '50%',
            }}
          />
        </div>

        {/* Content Container */}
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            {/* Centered Heading */}
            <h1 className="text-[48px]  font-bold text-blue-900 mb-12 lg:mb-4 tracking-tight">
              <span className="block">About Helping People Foundation</span>
            </h1>

            {/* Text Content Block */}
            <div className="max-w-5xl mx-auto space-y-4 text-left">
              {/* Paragraph 1 */}
              <p className="text-[18px]  text-gray-700 leading-relaxed font-light">
                The Helping People Foundation is a non-profit organization
                dedicated to bringing meaningful change to society. We work
                relentlessly to support children, women, and marginalized
                communities by providing access to education, healthcare, and
                sustainable development opportunities.
              </p>

              {/* Paragraph 2 */}
              <p className="text-xl  text-gray-700 leading-relaxed font-light">
                Our approach is rooted in compassion, transparency, and a belief
                that together we can create a world where no one is left behind.
                We organize awareness programs, cultural activities,
                scholarships, and social drives to uplift those in need.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative bg-white">
        {/* Top Blue Strip */}
        <div className="w-full h-2 bg-blue-700"></div>

        {/* Content Container */}
        <div className="py-16 lg:py-20">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Left - Image */}
              <div className="order-1 lg:order-1 flex justify-center lg:justify-start">
                <img
                  src={img2}
                  alt="Mr. Rajeev Kumar"
                  className="w-80 lg:w-96 h-auto rounded-3xl shadow-2xl object-cover"
                  style={{ aspectRatio: '3/4' }}
                />
              </div>

              {/* Right - Content */}
              <div className="order-2 lg:order-2 space-y-6">
                {/* Heading */}
                <div>
                  <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-blue-700 mb-2">
                    Mr. Rajeev Kumar
                  </h1>
                  <p className="text-xl lg:text-2xl font-medium italic text-blue-700">
                    (Founder & Director)
                  </p>
                </div>

                {/* Paragraphs */}
                <div className="space-y-6">
                  <p className="text-lg text-gray-600 leading-relaxed">
                    Mr. Rajeev Kumar is the visionary Founder & Director of{' '}
                    <strong className="text-gray-800">
                      Helping People Foundation
                    </strong>
                    . With a deep passion for social service, he has dedicated
                    his life to supporting underprivileged children, empowering
                    women, and uplifting communities through education and
                    social initiatives.
                  </p>

                  <p className="text-lg text-gray-600 leading-relaxed">
                    Under his leadership, the foundation has become a trusted
                    name in providing scholarships, sponsoring girl child
                    marriages, organizing cultural programs, and ensuring that
                    the underprivileged have access to opportunities for a
                    better life.
                  </p>
                </div>

                {/* Quote */}
                <div className="pt-4">
                  <p className="text-xl italic text-gray-400 mb-4">
                    "True service to humanity is the greatest form of worship."
                  </p>
                  <p className="text-lg font-semibold text-gray-700">
                    Rajeev Kumar
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Blue Strip */}
        <div className="w-full h-2 bg-blue-700"></div>
      </section>

      <section className="relative bg-orange-50 py-16 lg:py-20 overflow-hidden">
        {/* Decorative Background Shapes */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Large Yellow Circle - Top Left */}
          <div className="absolute top-10 left-10 w-32 h-32 lg:w-48 lg:h-48 bg-yellow-200 rounded-full opacity-60" />

          {/* Peach Hexagon Shape - Mid Left */}
          <div
            className="absolute top-1/3 left-20 w-24 h-24 lg:w-36 lg:h-36 bg-red-200 opacity-50"
            style={{
              clipPath:
                'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)',
            }}
          />

          {/* Mint Green Circle - Lower Left */}
          <div className="absolute bottom-20 left-16 w-20 h-20 lg:w-28 lg:h-28 bg-green-200 rounded-full opacity-70" />

          {/* Light Blue Angular Shape - Background */}
          <div
            className="absolute top-1/4 left-0 w-40 h-40 lg:w-64 lg:h-64 bg-blue-200 opacity-40"
            style={{
              clipPath: 'polygon(0 0, 80% 0, 100% 60%, 60% 100%, 0 80%)',
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
          {/* Target Icon */}
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 relative">
              <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                  <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl  font-bold text-blue-800 text-center mb-12 lg:mb-16">
            Our Mission & Vision
          </h1>

          {/* Mission & Vision Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
            {/* Mission Card */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="bg-blue-800 py-3">
                <h2 className="text-white text-xl font-bold text-center">
                  Mission:
                </h2>
              </div>
              <div className="bg-slate-50 p-6">
                <p className="text-gray-600 text-base  leading-relaxed">
                  To uplift underprivileged communities by providing education,
                  healthcare, and empowerment opportunities that enable them to
                  live with dignity.
                </p>
              </div>
            </div>

            {/* Vision Card */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="bg-blue-800 py-3">
                <h2 className="text-white text-xl font-bold text-center">
                  Vision:
                </h2>
              </div>
              <div className="bg-slate-50 p-6">
                <p className="text-gray-600 text-base  leading-relaxed">
                  A society where every child receives education, every woman
                  feels empowered, and every family has access to a better
                  quality of life.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Section - Core Values */}
      <section className="relative h-80 lg:h-96 flex items-center justify-center">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${img1})`,
          }}
        />

        {/* Dark Blue Overlay */}
        {/* Core Values Section */}
        <section className="relative h-64 lg:h-80 xl:h-96 flex items-center justify-center">
          {/* Background Image - Red Fort */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('${img2}')`,
            }}
          />

          {/* Dark Blue Overlay - Exact same as reference */}
          {/* Blue Overlay - Full Viewport Width */}
          <div
            className="absolute inset-0"
            style={{
              backgroundColor: 'rgba(30, 58, 138, 0.75)',
              width: '100vw',
              left: '50%',
              transform: 'translateX(-50%)',
            }}
          />

          {/* Content */}
          <div className="relative z-10 text-center w-full px-6">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-6 lg:mb-8">
              Our Core Values
            </h2>
            <p className="text-lg sm:text-xl lg:text-2xl xl:text-3xl text-white font-normal leading-relaxed">
              Compassion | Integrity | Transparency | Empowerment |
              Inclusiveness
            </p>
          </div>
        </section>
      </section>

      <section className="relative bg-white py-20 lg:py-24 overflow-hidden">
        {/* Decorative Background Shapes - Right Side */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Large Pink Circle - Top Right */}
          <div className="absolute top-20 right-16 w-48 h-48 lg:w-64 lg:h-64 bg-rose-200 rounded-full opacity-40" />

          {/* Peach Rectangle - Mid Right */}
          <div className="absolute top-1/3 right-24 w-32 h-20 lg:w-40 lg:h-24 bg-orange-200 opacity-50 transform rotate-12" />

          {/* Mint Circle - Lower Right */}
          <div className="absolute bottom-1/3 right-20 w-28 h-28 lg:w-36 lg:h-36 bg-emerald-200 rounded-full opacity-60" />

          {/* Light Blue Large Oval - Background Right */}
          <div className="absolute top-1/2 right-8 w-56 h-40 lg:w-72 lg:h-48 bg-blue-200 opacity-30 rounded-full transform -rotate-12" />

          {/* Additional Small Shapes */}
          <div className="absolute top-2/3 right-32 w-16 h-16 bg-yellow-200 opacity-50 transform rotate-45" />
          <div className="absolute bottom-20 right-40 w-20 h-20 bg-purple-200 rounded-full opacity-40" />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
          {/* Section Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-blue-800 text-center mb-16 lg:mb-20">
            Our Journey
          </h1>

          {/* Timeline Container */}
          <div className="max-w-4xl">
            <div className="relative">
              {/* Vertical Timeline Line */}
              <div className="absolute left-6 top-0 bottom-0 w-1 bg-blue-600"></div>

              {/* Timeline Items */}
              <div className="space-y-16 lg:space-y-20">
                {timelineData.map((item, index) => (
                  <div key={index} className="relative flex items-start">
                    {/* Timeline Dot */}
                    <div className="absolute left-4 w-5 h-5 bg-blue-600 rounded-full border-4 border-white shadow-md"></div>

                    {/* Content */}
                    <div className="ml-16 lg:ml-20">
                      <h3 className="text-2xl lg:text-3xl font-bold text-blue-800 mb-3">
                        {item.year}
                      </h3>
                      <p className="text-lg lg:text-xl text-gray-600 leading-relaxed max-w-2xl">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="relative py-20 lg:py-24 overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #F0FDFF 0%, #E6FFFA 100%)',
        }}
      >
        {/* Decorative Background Shapes */}
        <div className="absolute inset-0 pointer-events-none opacity-40">
          {/* Large Blue Circle - Top Right */}
          <div className="absolute top-20 right-16 w-44 h-44 lg:w-56 lg:h-56 bg-cyan-200 rounded-full opacity-50" />

          {/* Pink Circle - Mid Left */}
          <div className="absolute top-1/3 left-20 w-36 h-36 lg:w-44 lg:h-44 bg-rose-200 rounded-full opacity-60" />

          {/* Purple Circle - Top Left */}
          <div className="absolute top-16 left-16 w-28 h-28 lg:w-36 lg:h-36 bg-purple-200 rounded-full opacity-50" />

          {/* Green Circle - Bottom Right */}
          <div className="absolute bottom-32 right-12 w-48 h-48 lg:w-60 lg:h-60 bg-emerald-200 rounded-full opacity-40" />

          {/* Triangle Shapes */}
          <div
            className="absolute top-1/2 right-1/3 w-20 h-20 bg-pink-200 opacity-40 transform rotate-45"
            style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}
          />

          {/* Polygon Shape - Bottom Left */}
          <div
            className="absolute bottom-20 left-24 w-32 h-24 bg-blue-200 opacity-30 transform -rotate-12"
            style={{
              clipPath: 'polygon(0% 0%, 75% 0%, 100% 50%, 75% 100%, 0% 75%)',
            }}
          />

          {/* Additional Small Circles */}
          <div className="absolute top-3/4 left-1/2 w-16 h-16 bg-yellow-200 rounded-full opacity-50" />
          <div className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-indigo-200 rounded-full opacity-40" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          {/* Impact Numbers Section */}
          <div className="text-center mb-20 lg:mb-24">
            {/* Main Heading */}
            <h1 className="text-4xl  font-bold text-blue-800 mb-16 lg:mb-20">
              Our Impact in Numbers
            </h1>

            {/* Statistics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 ">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl  font-bold text-blue-800 mb-3">
                    {stat.number}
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

            <Link to="/donate">
              <button className="inline-flex items-center px-4 py-2 bg-blue-800 hover:bg-blue-900 text-white font-semibold text-lg rounded-lg transition-colors duration-200 shadow-lg hover:shadow-xl transform hover:scale-[1.02]">
                Donate Now
              </button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
