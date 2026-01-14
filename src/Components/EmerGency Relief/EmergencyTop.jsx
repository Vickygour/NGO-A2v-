import React from 'react'
import img1 from '../../assets/CovidHelp.jpg';
import img2 from '../../assets/NaturalDisaster.jpg';
import img3 from '../../assets/01-NGO.jpg';
import img4 from '../../assets/WhatsApp-Image-2025-08-25-at-07.49.55_c90bf10a.jpg';

const EmergencyTop = () => {

     const bullets = [
       {
         label: 'Volunteer',
         text: 'Share your time, skills, and energy in relief activities.',
       },
       {
         label: 'Donate',
         text: 'Your contributions fund medical supplies, food kits, emergency shelter, and disaster response.',
       },
       {
         label: 'Spread Awareness',
         text: 'Help us reach more people in need and encourage your community to get involved.',
       },
       {
         label: 'Collaborate',
         text: 'Partner with local businesses, NGOs, and community groups to expand our impact.',
       },
     ];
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
              zIndex: 1,
            }}
          ></div>

          {/* Fallback Background */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-gray-700 to-gray-900"
            style={{
              backgroundImage: `url('${img4}')`,
              zIndex: 0,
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

      <section className="w-full bg-[#f5f8ff] py-14 md:py-20">
        <div className="max-w-6xl mx-auto px-5 md:px-6">
          {/* Row 1: Image Left, Text Right */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* Image */}
            <div className="rounded-2xl shadow-[0_12px_28px_rgba(15,23,42,0.08)] overflow-hidden">
              <img
                src={img1} /* replace with your image */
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
                src={img2} /* replace with your image */
                alt="Disaster response team on field"
                className="w-full h-full max-h-[380px] object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-[#f5f8ff] py-14 md:py-20">
        <div className="max-w-6xl mx-auto px-5 md:px-6">
          {/* Row: Image left, Text right */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* Image */}
            <div className="rounded-2xl overflow-hidden ">
              <img
                src={img3} /* replace with your image */
                alt="Year-round support"
                className="w-full h-full max-h-[460px] object-contain rounded-2xl"
              />
            </div>

            {/* Text Block */}
            <div>
              <h3 className="text-2xl md:text-3xl font-extrabold text-blue-800 leading-snug mb-3">
                Year-Round Support for
                <br />
                Underprivileged Families
              </h3>
              <p className="text-gray-700 leading-8">
                Emergency relief is ongoing. We regularly provide food kits,
                health support for women, children, and the elderly, educational
                assistance, and clean water & sanitation supplies. Our programs
                ensure families in need can survive and thrive despite
                hardships.
              </p>
            </div>
          </div>

          {/* How You Can Help */}
          <div className="mt-12 md:mt-16">
            <h4 className="text-center text-2xl md:text-3xl font-extrabold text-blue-800">
              How You Can Help
            </h4>

            <ul className="mt-6 md:mt-8 space-y-3 md:space-y-4 max-w-4xl mx-auto text-left">
              {bullets.map((b, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-gray-800 leading-relaxed"
                >
                  <span className="text-orange-500 text-xl md:text-2xl mt-0.5">
                    ✓
                  </span>
                  <span className="text-base md:text-lg">
                    <strong className="text-gray-900">{b.label}:</strong>{' '}
                    {b.text}
                  </span>
                </li>
              ))}
            </ul>

            {/* Callout */}
            <p className="text-center text-blue-800 font-semibold text-sm md:text-base mt-6 md:mt-8">
              Every contribution matters. Join us in helping those in
              emergencies, because no emergency should go unattended.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export default EmergencyTop
