"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronRight, Headset } from "lucide-react";

export default function Testimonials({ onEnquireClick }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      logo: "/adp.svg",
      alt: "ADP",
      width: 60,
      height: 30,
      text: "We would like to thank Accredian for the wonderful support and the beautiful journey. The team turned our vision into reality with unparalleled dedication, service, and expertise throughout the entire process."
    },
    {
      logo: "/bayer.svg",
      alt: "Bayer",
      width: 40,
      height: 40,
      text: "Accredian's commitment to excellence is unmatched. They consistently go the extra mile to ensure our needs are met and exceeded, providing reliable support and high-quality service every step of the way."
    },
    {
      logo: "/rel.png",
      alt: "Reliance",
      width: 70,
      height: 40,
      text: "Choosing Accredian for the learning & development of our employees was a beneficial decision. The value derived from the course is immense & their support team is always there to help our employees."
    }
  ];

  // We show 2 items at a time, so max pages is length - 1
  const pages = testimonials.length - 1;

  const currentItems = index => {
    return [testimonials[index], testimonials[index + 1]];
  };

  return (
    <section className="py-10 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-[2rem] font-bold mb-3 text-slate-900 leading-tight border-t border-gray-200 pt-20">Testimonials from <span className="text-blue-600">Our Partners</span></h2>
        <p className="text-gray-700 mb-16 text-[15px] font-medium">What <span className="text-blue-600">Our Clients</span> Are Saying</p>

        <div className="flex flex-col md:flex-row gap-6 mb-8 mt-4 md:overflow-hidden relative min-h-[300px] md:min-h-[220px]">
          {testimonials.map((item, i) => {
            const desktopIndex = Math.min(activeIndex, pages);
            const isDesktopVisible = i === desktopIndex || i === desktopIndex + 1;
            const isMobileVisible = i === activeIndex;

            return (
              <div
                key={i}
                className={`w-full md:w-1/2 p-8 sm:p-10 bg-white border border-gray-200 rounded-2xl md:rounded-xl text-left shadow-sm flex-col justify-start
                  ${isMobileVisible ? 'flex' : 'hidden'}
                  ${isDesktopVisible ? 'md:flex' : 'md:hidden'}
                `}
              >
                <div className="h-12 mb-6 flex items-center">
                  <Image src={item.logo} alt={item.alt} width={item.width + 10} height={item.height + 10} className="object-contain" />
                </div>
                <p className="text-slate-700 font-medium md:font-normal md:text-gray-600 text-[15px] md:text-sm leading-relaxed">&quot;{item.text}&quot;</p>
              </div>
            );
          })}
        </div>

        {/* Mobile Navigation Dots (3 dots) */}
        <div className="flex md:hidden justify-center gap-2 mb-20">
          {testimonials.map((_, i) => (
            <button
              key={`m-${i}`}
              onClick={() => setActiveIndex(i)}
              className={`w-2.5 h-2.5 rounded-full cursor-pointer transition-colors ${activeIndex === i ? 'bg-blue-600' : 'bg-gray-300'}`}
              aria-label={`Go to slide ${i + 1}`}
            ></button>
          ))}
        </div>

        {/* Desktop Navigation Dots (2 dots) */}
        <div className="hidden md:flex justify-center gap-2 mb-20">
          {[...Array(pages)].map((_, i) => (
            <button
              key={`d-${i}`}
              onClick={() => setActiveIndex(i)}
              className={`w-2 h-2 rounded-full cursor-pointer transition-colors ${Math.min(activeIndex, pages) === i ? 'bg-blue-600' : 'bg-gray-300 hover:bg-gray-400'}`}
              aria-label={`Go to slide ${i + 1}`}
            ></button>
          ))}
        </div>

        <div className="bg-blue-600 rounded-[32px] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between text-left relative overflow-hidden">
          <div className="flex flex-col sm:flex-row items-center gap-8 relative z-10">
            <div className="bg-white p-4 rounded-3xl w-20 h-20 flex items-center justify-center shrink-0">
              <Headset className="w-10 h-10 text-blue-600" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">Want to Learn More About Our Training Solutions?</h2>
              <p className="text-blue-100">Get Expert Guidance for Your Team&apos;s Success!</p>
            </div>
          </div>
          <button
            onClick={onEnquireClick}
            className="bg-white hover:bg-blue-600 text-blue-600 hover:text-white py-3 rounded-lg w-full lg:w-fit px-8 text-[15px] shadow-md transition mx-auto lg:mx-0 block lg:inline-block"
          >
            Contact Us
          </button>
        </div>
      </div>
    </section>
  );
}
