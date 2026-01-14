import React from 'react'
import img1 from '../../assets/Screenshot Asd.png';

const DonateMain = () => {
     const items = [
       {
         icon: '📘',
         title: 'Education for children',
         text: 'books, uniforms, and opportunities to dream big.',
       },
       {
         icon: '🩺',
         title: 'Healthcare for families',
         text: 'life-saving medicines and medical care.',
       },
       {
         icon: '👩',
         title: 'Women Empowerment',
         text: 'skill training for independence and dignity.',
       },
       {
         icon: '🍲',
         title: 'Food & shelter',
         text: 'Nourishing meals and safe spaces for the needy.',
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
          {/* Dark Overlay */}
          <div
            className="absolute inset-0"
            style={{
              backgroundColor: 'rgba(0, 0, 0, 0.6)',
              zIndex: 3,
            }}
          ></div>

          {/* Fallback Background */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-gray-700 to-gray-900"
            style={{
              backgroundImage: `
        linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.4)),
        url('https://plus.unsplash.com/premium_photo-1661946559786-fcfd73b340b1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjF8fGRvbmF0ZXxlbnwwfHwwfHx8MA%3D%3D')
      `,
              backgroundSize: 'cover',
              backgroundPosition: 'center center',
              backgroundRepeat: 'no-repeat',
              zIndex: 2,
            }}
          />
        </div>

        {/* Dark Overlay */}
        <div className="absolute inset-0  bg-opacity-50" />

        {/* Content Container */}
        <div className="relative z-10 w-full max-w-6xl px-6 lg:px-8 text-center">
          <div className="space-y-6 lg:space-y-8">
            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-thin text-white leading-tight tracking-tight drop-shadow-lg">
              Donate
            </h1>

            {/* Subheading Quote */}
            <h2 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-normal text-white leading-relaxed max-w-4xl mx-auto drop-shadow-md">
              Your small step can bring a big change in someone’s life.
            </h2>
          </div>
        </div>
      </section>

      <section className="w-full bg-white py-14 md:py-20">
        <div className="max-w-6xl mx-auto px-5 md:px-6">
          {/* Block 1: Header */}
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-thin text-blue-800">
              Donate & Change a Life
            </h1>
            <p className="mt-5 text-gray-600 text-lg md:text-xl leading-relaxed">
              Your kindness can become someone’s reason to smile. Every rupee
              you contribute is not just money—it is hope, dignity, and
              opportunity for someone in need.
            </p>
          </div>

          {/* Block 2: Why Donate */}
          <div className="mt-14 md:mt-16 text-center">
            <h2 className="text-3xl md:text-5xl font-thin text-blue-800">
              Why Donate?
            </h2>
            <p className="mt-4 text-gray-600">
              At Helping People Foundation, your support directly impacts lives:
            </p>

            {/* 4 items */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
              {items.map((it, idx) => (
                <div key={idx} className="flex flex-col items-center">
                  <div className="text-blue-800 text-5xl mb-4">{it.icon}</div>
                  <h3 className="text-lg md:text-xl font-bold text-blue-800 mb-2">
                    {it.title}
                  </h3>
                  <p className="text-gray-600 max-w-xs leading-relaxed">
                    {it.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-white py-14 md:py-20">
        <div className="max-w-6xl mx-auto px-5 md:px-6">
          {/* Main Heading */}
          <h2 className="text-center text-4xl md:text-5xl font-thin text-blue-800">
            Mode of Payment
          </h2>

          {/* Two Columns */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Left: Bank Details */}
            <div>
              <h3 className="text-2xl md:text-3xl font-thin text-blue-800 mb-6">
                Donate via Bank Transfer
              </h3>
              <ul className="space-y-3 text-gray-900 text-lg leading-relaxed">
                <li>
                  <span className="font-semibold">Bank Name:</span> Punjab
                  National Bank
                </li>
                <li>
                  <span className="font-semibold">Branch:</span> Nangloi, Delhi
                </li>
                <li>
                  <span className="font-semibold">IFSC Code:</span> PUNB0307300
                </li>
                <li>
                  <span className="font-semibold">Account No:</span> 3073002100035741
                </li>
                <li>
                  <span className="font-semibold">Branch Address:</span>{' '}
                  Nangloi, Delhi – 110041
                </li>
              </ul>
            </div>

            {/* Right: QR Image Card */}
            <div>
              <h3 className="text-2xl md:text-3xl font-thin text-blue-800 mb-6">
                Donate via Bank Transfer
              </h3>
              <div className="flex justify-center">
                <img
                  src={img1}
                  alt="UPI/QR for donations"
                  className="rounded-xl shadow-[0_12px_28px_rgba(15,23,42,0.08)] w-[220px] h-auto"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default DonateMain
