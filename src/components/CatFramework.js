import Image from "next/image";

export default function CatFramework() {
  return (
    <section className="py-0 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-8">
        <h2 className="text-[2rem] font-bold mb-3 text-slate-900 leading-tight">The <span className="text-blue-600">CAT Framework</span></h2>
        <p className="text-gray-700 mb-16 text-[15px] font-medium">Our Proven Approach to <span className="text-blue-600">Learning Excellence</span></p>

        <div className="relative w-full max-w-5xl mx-auto h-[350px] md:h-[450px]">
          <Image
            src="/catV2.svg"
            alt="The CAT Framework"
            fill
            className="object-contain"
          />
        </div>
      </div>
    </section>
  );
}
