'use client';
import React, { useEffect, useRef, useState } from 'react';
import {
  Handshake,
  DollarSign,
  Package,
  UserCheck,
  Megaphone,
  Users2,
  BookOpen,
  Venus
} from 'lucide-react';
import img1 from '../../assets/Agencyy.jpg';
import { Link } from 'react-router-dom';

/* -------- Counter Hook (0 se animate) -------- */
function useCountUp(target = 0, duration = 1500) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          run();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();

    function run() {
      const start = performance.now();
      const from = 0;
      const to = Number(String(target).replace(/[^0-9.]/g, '')) || 0;
      const step = (now) => {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
        const current = Math.floor(from + (to - from) * eased);
        setValue(current);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
  }, [target, duration]);

  return { ref, value };
}

const formatNumber = (n) => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');

/* ---------------- Component ------------------ */
const PartnerMain = () => {
  const cards = [
    {
      Icon: Users2,
      number: '50,000',
      subtitle: 'People Reached',
      back: 'Through healthcare initiatives and awareness programs.',
    },
    {
      Icon: BookOpen,
      number: '10,000',
      subtitle: 'Children Educated',
      back: 'Scholarships, remedial education, and learning support.',
    },
    {
      Icon: Venus,
      number: '200',
      subtitle: 'Women Empowered',
      back: 'Leadership programs and livelihood opportunities.',
    },
  ];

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

  const items = [
    {
      title: 'Proven Impact',
      desc: 'We have impacted thousands of lives through education, healthcare, and livelihood programs.',
    },
    {
      title: 'Transparency',
      desc: 'We ensure accountability in every step with clear reports and results.',
    },
    {
      title: 'Shared Vision',
      desc: 'Align your CSR goals or personal values with our initiatives for greater change.',
    },
    {
      title: 'Sustainable Change',
      desc: 'Our programs are built for long-term results, not just short-term relief.',
    },
  ];

  return (
    <>
      {/* Hero Section - Responsive */}
      <section className="relative w-full min-h-[300px] sm:min-h-[350px] md:min-h-[400px] lg:min-h-[450px] xl:min-h-[500px] flex items-center justify-center overflow-hidden mt-25">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('${img1}')`,
            backgroundPosition: 'center center',
          }}
        >
          {/* Dark Overlay */}
          <div
            className="absolute inset-0"
            style={{
              backgroundColor: 'rgba(0, 0, 0, 0.6)',
              zIndex: 2,
            }}
          ></div>

          {/* Fallback Background */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-gray-700 to-gray-900 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url('')`,
              zIndex: 1,
            }}
          />
        </div>

        <div className="absolute inset-0 bg-black/40" />

        <div className="relative z-10 w-full max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-4 sm:space-y-6 lg:space-y-8">
            {/* Hero Title - Responsive Typography */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight tracking-tight drop-shadow-lg">
              Partner with Us to Create Lasting Impact
            </h1>

            {/* Hero Subtitle - Responsive Typography */}
            <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl font-normal text-white leading-relaxed max-w-4xl mx-auto drop-shadow-md px-2">
              Together, we can empower communities and transform lives. Your
              support enables us to extend our reach, implement sustainable
              solutions, and bring positive change where it is needed the most.
            </h2>
          </div>
        </div>
      </section>

      {/* Why Collaborate Section - Responsive */}
      <div className="min-h-[200px] sm:min-h-[250px] md:min-h-[300px] lg:min-h-[320px] bg-gradient-to-br from-blue-50 to-blue-100 relative overflow-hidden flex items-center justify-center py-8 sm:py-12">
        {/* Background Geometric Shapes - Responsive */}
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 bg-blue-200 rounded-full opacity-30 translate-x-1/4 -translate-y-1/4" />
          <div className="absolute top-1/3 right-4 sm:right-6 md:right-10 w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 bg-white rounded-full opacity-40" />
          <div className="absolute bottom-10 sm:bottom-16 md:bottom-20 right-1/4 w-16 h-16 sm:w-24 sm:h-24 md:w-32 md:h-32 bg-blue-300 rounded-full opacity-25" />
          <div className="absolute top-1/4 right-0 w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] md:w-[500px] md:h-[500px] lg:w-[600px] lg:h-[600px] bg-gradient-to-br from-blue-100 to-transparent rounded-full opacity-20 translate-x-1/3" />
          <div className="absolute top-10 sm:top-16 md:top-20 left-4 sm:left-6 md:left-10 w-24 h-24 sm:w-36 sm:h-36 md:w-48 md:h-48 bg-blue-100 rounded-full opacity-25" />
          <div className="absolute bottom-16 sm:bottom-24 md:bottom-32 left-8 sm:left-12 md:left-20 w-12 h-12 sm:w-18 sm:h-18 md:w-24 md:h-24 bg-white rounded-full opacity-30" />
        </div>

        <section className="w-full bg-white py-10 sm:py-12 md:py-16 lg:py-20 relative z-10">
          <div className="max-w-6xl mx-auto px-4 sm:px-5 md:px-6">
            {/* Section Title - Responsive */}
            <h2 className="text-center text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-thin text-blue-800 mb-8 sm:mb-10">
              Why Collaborate With Our NGO?
            </h2>

            {/* Responsive Grid - Mobile First */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
              {items.map((item, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl shadow-[0_8px_24px_rgba(15,23,42,0.08)] p-4 sm:p-6 md:p-8 text-center
                             transition-transform transition-shadow duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]
                             hover:-translate-y-2 hover:shadow-[0_16px_40px_rgba(15,23,42,0.12)]"
                >
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-blue-800 mb-2 sm:mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Partnership Ways Section - Responsive */}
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

      {/* Impact Flip Cards Section - Responsive */}
      <section
        className="relative w-full min-h-[300px] sm:min-h-[350px] md:min-h-[400px] lg:min-h-[420px] py-12 sm:py-14 md:py-16"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.35)), url('https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'scroll', // Better mobile performance
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-5 md:px-6">
          {/* Section Title - Responsive */}
          <h2 className="text-center text-white text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-thin mb-8 sm:mb-10">
            Your Partnership Creates Real Impact
          </h2>

          {/* Impact Cards Grid - Mobile First */}
          <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {cards.map((c, i) => {
              const { ref, value } = useCountUp(
                Number(String(c.number).replace(/[^0-9.]/g, '')),
                1600,
              );
              const { Icon } = c;

              return (
                <div key={i} className="[perspective:1200px]">
                  {/* Hover trigger on parent via group */}
                  <div className="group relative h-40 sm:h-44 md:h-48 lg:h-50 w-full">
                    {/* Inner that rotates */}
                    <div
                      className="absolute inset-0 [transform-style:preserve-3d]
                       transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)]
                       will-change-transform
                       group-hover:[transform:rotateY(180deg)]"
                    >
                      {/* Front */}
                      <div
                        className="absolute inset-0 bg-white rounded-xl sm:rounded-2xl shadow-xl
                         flex flex-col items-center justify-center text-center
                         [backface-visibility:hidden] [transform:translateZ(0)] p-4 sm:p-6"
                        ref={ref}
                      >
                        <div className="text-blue-800 mb-2 sm:mb-3">
                          <Icon
                            size={
                              window.innerWidth < 640
                                ? 40
                                : window.innerWidth < 768
                                ? 48
                                : 56
                            }
                            strokeWidth={2.2}
                          />
                        </div>

                        {/* Animated number - Responsive */}
                        <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-blue-900">
                          {formatNumber(value)}
                        </div>

                        {/* Subtitle - Responsive */}
                        <div className="text-gray-600 mt-1 sm:mt-2 text-sm sm:text-base lg:text-lg">
                          {c.subtitle}
                        </div>
                      </div>

                      {/* Back */}
                      <div
                        className="absolute inset-0 rounded-xl sm:rounded-2xl bg-blue-800 text-white
                         flex items-center justify-center p-4 sm:p-6 text-center
                         [transform:rotateY(180deg)_translateZ(0)]
                         [backface-visibility:hidden]"
                      >
                        <p className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold leading-relaxed">
                          {c.back}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section - Responsive */}
      <section className="w-full py-8 sm:py-10 md:py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-5 md:px-6">
          <div className="bg-[#0f3ea3] text-white rounded-2xl sm:rounded-3xl px-4 sm:px-6 md:px-10 py-8 sm:py-10 md:py-14 text-center shadow-[0_8px_24px_rgba(15,23,42,0.12)]">
            {/* CTA Text - Responsive */}
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed px-2">
              Partner with us today and become a part of a mission that uplifts
              lives, nurtures communities, and builds a brighter future.
            </p>

            {/* CTA Button - Responsive */}
            <div className="mt-4 sm:mt-6">
              <Link to="/contact">
                <button
                  type="button"
                  className="inline-flex items-center justify-center bg-white text-[#0f3ea3]
                         rounded-lg sm:rounded-xl px-4 sm:px-5 py-2.5 sm:py-3 text-sm sm:text-base font-medium
                         shadow-[0_6px_18px_rgba(15,23,42,0.12)]
                         transition-all duration-200 hover:shadow-[0_10px_22px_rgba(15,23,42,0.16)]
                         hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-white/60"
                >
                  Lets Talk
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default PartnerMain;
