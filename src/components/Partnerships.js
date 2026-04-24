import Image from "next/image";

export default function Partnerships() {
  const partners = [
    { name: "Reliance", src: "/rel.png", styles: "h-20 sm:h-24 w-32 sm:w-40" },
    { name: "HCL", src: "/hcl.png", styles: "h-20 sm:h-24 w-44 sm:w-52" },
    { name: "IBM", src: "/ibm.png", styles: "h-20 sm:h-24 w-40 sm:w-48" },
    { name: "CRIF", src: "/crif.png", styles: "h-16 sm:h-20 w-28 sm:w-36" },
    { name: "ADP", src: "/adp.svg", styles: "h-16 sm:h-20 w-24 sm:w-28" },
    { name: "BAYER", src: "/bayer.svg", styles: "h-20 sm:h-24 w-20 sm:w-24" }
  ];

  // Duplicated array to allow seamless continuous marquee looping
  const duplicatedPartners = [...partners, ...partners];

  return (
    <section className="py-16 md:py-20 bg-gray-50 overflow-hidden">
      <style>{`
        @keyframes marquee-rtl {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee-mobile {
          animation: marquee-rtl 25s linear infinite;
        }
        @media (min-width: 768px) {
          .animate-marquee-mobile {
            animation: none !important;
            transform: none !important;
          }
        }
      `}</style>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-4 md:pt-8">
        <h2 className="text-2xl md:text-3xl font-bold mb-2 text-slate-900">Our Proven <span className="text-blue-600">Partnerships</span></h2>
        <p className="text-gray-600 md:text-gray-500 mb-12 md:mb-16">Successful Collaborations With the <span className="text-blue-600">Industry's Best</span></p>

        {/* Marquee Outer Track */}
        <div className="relative w-full overflow-hidden max-w-[100vw] -mx-4 px-4 md:mx-0 md:px-0">
          {/* Marquee Inner Flex */}
          <div className="flex flex-nowrap w-max animate-marquee-mobile md:w-auto md:flex-wrap md:justify-center items-center gap-12 sm:gap-14 lg:gap-16">
            {duplicatedPartners.map((p, i) => (
              <div 
                key={i} 
                className={`relative flex-shrink-0 flex items-center justify-center ${p.styles} ${i >= partners.length ? 'md:hidden' : ''}`}
              >
                <Image
                  src={p.src}
                  alt={p.name}
                  fill
                  sizes="(max-width: 968px) 120px, 160px"
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
