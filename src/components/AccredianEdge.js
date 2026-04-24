import Image from "next/image";

export default function AccredianEdge() {
  return (
    <section className="py-5 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold mb-2">The <span className="text-primary">Accredian Edge</span></h2>
        <p className="text-gray-500 mb-16">Key Aspects of <span className="text-primary">Our Strategic Training</span></p>

        <div className="relative w-full overflow-hidden flex justify-center flex-col items-center">
          {/* Desktop Image */}
          <Image
            src="/accredian-edge-usp-v3.svg"
            alt="The Accredian Edge Process"
            width={1500}
            height={500}
            className="hidden md:block object-contain w-full h-auto max-w-5xl"
            priority
          />
          {/* Mobile Image */}
          <Image
            src="/accredian-edge-usp-mobile.svg"
            alt="The Accredian Edge Process (Mobile)"
            width={800}
            height={800}
            className="block md:hidden object-contain w-full h-auto"
            priority
          />
        </div>
      </div>
    </section>
  );
}
