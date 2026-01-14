import React from 'react'
import img1 from '../../assets/IMG-20250911-WA0029.jpg';

 const cards = [
   {
     icon: '🎉',
     title: 'Cultural Events & Festivals',
     desc: 'Organizing traditional festivals, music, and dance programs to celebrate local heritage.',
   },
   {
     icon: '🎨',
     title: 'Workshops & Training',
     desc: 'Skill-building sessions for artisans, youth, and women in arts, crafts, and leadership.',
   },
   {
     icon: '🌱',
     title: 'Community Projects',
     desc: 'Health drives, cleanliness campaigns, tree plantation, and other social welfare activities.',
   },
   {
     icon: '🎓',
     title: 'Youth & Women Empowerment',
     desc: 'Encouraging participation in community development through volunteer programs, mentorship, and training.',
   },
 ];

 const bullets = [
   'Promote local traditions, arts, and crafts',
   'Encourage social responsibility and civic engagement',
   'Foster unity, cooperation, and mutual respect among community members',
   'Provide platforms for youth and women to express creativity and leadership',
 ];

const Cultural = () => {
  return (
    <>
      <section className="relative w-full min-h-[400px] lg:min-h-[500px] flex items-center justify-center overflow-hidden mt-20">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/team-photo.jpg')`,
            backgroundPosition: 'center center',
          }}
        >
          {/* Dark Overlay - यह guaranteed काम करेगा */}
          <div
            className="absolute inset-0"
            style={{
              backgroundColor: 'rgba(0, 0, 0, 0.6)',
              zIndex: 2,
            }}
          ></div>

          {/* Fallback Background */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-gray-700 to-gray-900"
            style={{
              backgroundImage: `url('${img1}')`,
              zIndex: 1,
            }}
          />
        </div>

        {/* Dark Overlay */}
        <div className="absolute inset-0  bg-opacity-50" />

        {/* Content Container */}
        <div className="relative z-10 w-full max-w-6xl px-6 lg:px-8 text-center">
          <div className="space-y-6 lg:space-y-8">
            {/* Main Heading */}
            <h1 className="text-5xl  font-bold text-white leading-tight tracking-tight drop-shadow-lg">
              Cultural & Community Development
            </h1>
          </div>
        </div>
      </section>
      <div className="min-h-[320px] bg-gradient-to-br from-blue-50 to-blue-100 relative overflow-hidden flex items-center justify-center">
        {/* Background Geometric Shapes */}
        <div className="absolute inset-0">
          {/* Large circle - top right */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200 rounded-full opacity-30 transform translate-x-1/4 -translate-y-1/4"></div>

          {/* Medium circle - middle right */}
          <div className="absolute top-1/3 right-10 w-64 h-64 bg-white rounded-full opacity-40"></div>

          {/* Small circle - bottom right */}
          <div className="absolute bottom-20 right-1/4 w-32 h-32 bg-blue-300 rounded-full opacity-25"></div>

          {/* Extra large background circle */}
          <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-gradient-to-br from-blue-100 to-transparent rounded-full opacity-20 transform translate-x-1/3"></div>

          {/* Left side circles for balance */}
          <div className="absolute top-20 left-10 w-48 h-48 bg-blue-100 rounded-full opacity-25"></div>
          <div className="absolute bottom-32 left-20 w-24 h-24 bg-white rounded-full opacity-30"></div>
        </div>

        {/* Main Content Container - Perfectly Centered */}
        <div className="relative z-10 text-center px-8 max-w-4xl mx-auto">
          {/* Main Quote Text - Center में */}
          <h1 className="text-4xl font-bold text-blue-800 leading-tight mb-10">
            Cultural & Community Development
          </h1>

          <h5 className="text-[#868686]">
            At Helping People Foundation, we believe that a community thrives
            when its culture is celebrated, preserved, and shared. Our Cultural
            & Community Development Program focuses on empowering local
            communities, promoting traditional arts, and creating opportunities
            for social cohesion and growth
          </h5>
        </div>
      </div>

      <section className="bg-white">
        {/* Our Mission */}
        <div className="max-w-6xl mx-auto px-6 pt-12 md:pt-16">
          <h2 className="text-3xl md:text-4xl font-thin text-blue-800 text-center">
            Our Mission
          </h2>

          <ul className="mt-6 md:mt-8 space-y-3 md:space-y-4 max-w-4xl mx-auto text-left">
            {bullets.map((b, i) => (
              <li
                key={i}
                className="flex items-start gap-3 text-gray-800 leading-relaxed"
              >
                <span className="text-orange-500 text-xl md:text-2xl mt-0.5">
                  ✓
                </span>
                <span className="text-base md:text-lg">{b}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Programs & Activities */}
        <div className="max-w-6xl mx-auto px-6 pt-12 md:pt-16 pb-12 md:pb-16">
          <h3 className="text-3xl md:text-4xl font-thin text-blue-800 text-center">
            Programs & Activities
          </h3>

          <div className="mt-8 md:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {cards.map((c, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl shadow-[0_8px_24px_rgba(15,23,42,0.08)] p-6 md:p-8 text-center  hover:-translate-y-1 hover:shadow-[0_16px_32px_rgba(15,23,42,0.10)] transition-transform transition-shadow duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:duration-800
"
              >
                <div className="text-4xl mb-4">{c.icon}</div>
                <h4 className="text-lg md:text-xl font-bold text-blue-800 mb-2 leading-snug">
                  {c.title}
                </h4>
                <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                  {c.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Quote */}
          <p className="text-center italic text-blue-800 text-base md:text-lg mt-10 md:mt-12">
            "A vibrant culture and a strong community are the cornerstones of a
            prosperous society."
          </p>

          {/* Closing line */}
          <p className="text-center text-gray-700 text-sm md:text-base mt-3">
            Join us in preserving heritage, empowering communities, and building
            a future where culture thrives and everyone contributes to the
            common good.
          </p>
        </div>
      </section>
    </>
  );
}

export default Cultural
