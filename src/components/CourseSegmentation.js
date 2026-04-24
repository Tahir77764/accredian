"use client";

import Image from "next/image";
import { useState, useRef } from "react";

export default function CourseSegmentation() {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef(null);

  const courses = [
    { title: "Program Specific", desc: "Certificate, Executive, Post Graduate Certificate", image: "/project-management-v2.webp" },
    { title: "Industry Specific", desc: "IT, Healthcare, Retail, Finance, Education, Manufacturing", image: "/digital-transformation-v2.webp" },
    { title: "Topic Specific", desc: "Machine Learning, Design, Analytics, Cybersecurity, Cloud", image: "/data-science-v2.webp" },
    { title: "Level Specific", desc: "Senior Leadership, Mid-Career Professionals, Early Career", image: "/senior-management-v2.webp" }
  ];

  const handleScroll = () => {
    if (scrollRef.current) {
      const scrollPosition = scrollRef.current.scrollLeft;
      const width = scrollRef.current.clientWidth;
      const index = Math.round(scrollPosition / width);
      if (index !== activeIndex && index >= 0 && index < courses.length) {
        setActiveIndex(index);
      }
    }
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold mb-2">Tailored <span className="text-primary">Course Segmentation</span></h2>
        <p className="text-gray-500 mb-12">Explore <span className="text-primary cursor-pointer hover:underline">Custom-fit Courses</span> Designed to Address Every Professional Focus</p>

        <div 
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex overflow-x-auto snap-x snap-mandatory md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 pb-6" 
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
           {courses.map((course, i) => (
             <div key={i} className="min-w-[85vw] mx-[7.5vw] md:mx-0 md:min-w-0 snap-center bg-white rounded-xl overflow-hidden shadow-[0_4px_20px_-4px_rgba(0,0,0,0.1)] border border-gray-100 group flex flex-col h-full shrink-0">
                <div className="relative h-56 md:h-48 w-full overflow-hidden">
                    <Image 
                      src={course.image}
                      alt={course.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                </div>
                <div className="p-8 flex flex-col items-center justify-center text-center pb-12 bg-white mb-2">
                  <h3 className="font-bold text-blue-600 text-2xl md:text-xl">{course.title}</h3>
                  <p className="hidden md:block text-sm text-gray-600 leading-relaxed max-w-[200px] mt-3">{course.desc}</p>
                </div>
             </div>
           ))}
        </div>

        {/* Syncing Interactive Dots */}
        <div className="flex md:hidden justify-center gap-2 mt-4">
           {courses.map((_, i) => (
              <button 
                key={i} 
                className={`w-2.5 h-2.5 rounded-full transition-colors ${i === activeIndex ? 'bg-blue-600' : 'bg-gray-300'}`}
                aria-label={`Go to slide ${i + 1}`}
              />
           ))}
        </div>
      </div>
    </section>
  );
}
