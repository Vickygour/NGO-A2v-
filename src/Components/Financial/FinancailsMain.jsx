import React from 'react'
import { Banknote, Users2, Building2, Download } from 'lucide-react';
import img1 from '../../assets/Financial.jpg';

const FinancailsMain = () => {
     const stats = [
       {
         Icon: Banknote,
         value: '$2.5M+',
         label: 'Total Donations Received (till 2025)',
       },
       {
         Icon: Users2,
         value: '50,000+',
         label: 'Children & Families Supported',
       },
       { Icon: Building2, value: '120+', label: 'Community Projects Funded' },
     ];

     const reports = [
       { year: '2023 – 2024', href: '/reports/2023-24.pdf' },
       { year: '2022 – 2023', href: '/reports/2022-23.pdf' },
       { year: '2021 – 2022', href: '/reports/2021-22.pdf' },
     ];
  return (
    <>
      <section className="relative w-full min-h-[400px] lg:min-h-[450px] flex items-center justify-center overflow-hidden mt-20">
        {/* Background Image */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
      linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.4)),
      url('/team-photo.jpg')
    `,
            backgroundSize: 'cover',
            backgroundPosition: 'center center',
            backgroundRepeat: 'no-repeat',
          }}
        >
          {/* Fallback Background with same overlay */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-gray-700 to-gray-900 -z-10"
            style={{
              backgroundImage: `
        linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.4)),
        url('${img1}')
      `,
              backgroundSize: 'cover',
              backgroundPosition: 'center center',
              backgroundRepeat: 'no-repeat',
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
              Financials & Transparency
            </h1>

            {/* Subheading Quote */}
            <h2 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-normal text-white leading-relaxed max-w-4xl mx-auto drop-shadow-md">
              Accountability is at the heart of everything we do.
            </h2>
          </div>
        </div>
      </section>

      <section className="w-full bg-white py-14 md:py-20">
        <div className="max-w-6xl mx-auto px-5 md:px-6">
          {/* Header */}
          <h2 className="text-center text-3xl md:text-4xl font-thin text-blue-800">
            Building Trust Through Transparency
          </h2>
          <p className="mt-4 text-center text-slate-600 max-w-4xl mx-auto leading-relaxed">
            Helping People Foundation ensures that every contribution is used
            effectively to create real impact. We publish our financials and
            annual reports openly to maintain donor trust and organizational
            accountability.
          </p>

          {/* Stats row */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map(({ Icon, value, label }, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-7 md:p-8 shadow-[0_8px_24px_rgba(15,23,42,0.08)]
                         text-center transition-transform transition-shadow duration-300
                         hover:-translate-y-1.5 hover:shadow-[0_14px_36px_rgba(15,23,42,0.12)]"
              >
                <div className="flex justify-center mb-3">
                  <Icon size={28} className="text-blue-800" />
                </div>
                <div className="text-3xl md:text-4xl font-thin text-blue-800">
                  {value}
                </div>
                <div className="mt-2 text-slate-600">{label}</div>
              </div>
            ))}
          </div>

          {/* Reports title */}
          <h3 className="mt-12 md:mt-16 text-center text-3xl md:text-4xl font-thin text-blue-800">
            Annual Financial Reports
          </h3>

          {/* Reports list */}
          <div className="mt-8 space-y-5">
            {reports.map((r, i) => (
              <div
                key={i}
                className="flex items-center justify-between gap-4 bg-white rounded-2xl
                         border border-slate-200 p-5 md:p-6"
              >
                <span className="text-blue-900 text-lg md:text-xl font-semibold">
                  {r.year}
                </span>

                <a
                  href={r.href}
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-700
                           text-blue-700 px-4 py-2 text-sm md:text-base font-medium
                           hover:bg-blue-700 hover:text-white transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Download size={18} />
                  Download PDF
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-5 md:px-6 space-y-8 md:space-y-10">
          {/* Top White Card */}
          <div className="bg-white rounded-3xl shadow-[0_10px_28px_rgba(15,23,42,0.08)] px-6 md:px-10 py-10 md:py-12 text-center">
            <h2 className="text-3xl md:text-5xl font-thin text-blue-800">
              Our Commitment to Transparency
            </h2>
            <p className="mt-4 md:mt-6 text-slate-600 leading-relaxed max-w-4xl mx-auto">
              We follow strict financial guidelines and auditing processes to
              ensure every donation is utilized responsibly. Our financial
              records are independently audited and reports are made publicly
              available each year for donors, partners, and stakeholders to
              review.
            </p>
          </div>

          {/* Bottom Blue Banner */}
          <div className="bg-[#0f3ea3] text-white rounded-3xl px-6 md:px-10 py-10 md:py-12 text-center shadow-[0_10px_28px_rgba(15,23,42,0.12)]">
            <h3 className="text-2xl md:text-3xl font-thin">
              Support with Confidence
            </h3>
            <p className="mt-3 text-white/90 max-w-3xl mx-auto leading-relaxed">
              Your contribution is in safe hands — directly reaching those who
              need it most.
            </p>

            <div className="mt-6">
              <button
                type="button"
                className="inline-flex items-center justify-center bg-white text-[#0f3ea3]
                         rounded-xl px-5 py-3 text-sm md:text-base font-medium
                         shadow-[0_6px_18px_rgba(15,23,42,0.12)]
                         transition-all duration-200 hover:shadow-[0_10px_22px_rgba(15,23,42,0.16)]
                         hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-white/60"
              >
                Donate Now
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default FinancailsMain
