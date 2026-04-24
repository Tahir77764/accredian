import Image from "next/image";
import hero from "../../public/hero.png"

export default function Hero({ onEnquireClick }) {
  return (
    <div className="w-full lg:max-w-[1600px] lg:w-[85%] mx-auto lg:mt-12 lg:mb-10">
      <div className="bg-[#eef4fb] rounded-none lg:rounded-[32px] flex flex-col-reverse lg:flex-row relative lg:shadow-[0_0_60px_rgba(0,0,0,0.12)] lg:border border-gray-100 transition-all">

        {/* TEXT SECTION */}
        <div className="px-5 pt-6 pb-8 lg:p-16 lg:w-[60%] xl:w-1/2 flex flex-col justify-center text-center lg:text-left">

          {/* HEADING */}
          <h1 className="text-[24px] leading-snug lg:text-[3.2rem] font-bold text-black mb-4 lg:mb-6">
            Next-Gen{" "}
            <span className="text-blue-600">Expertise</span>
            <br className="lg:hidden" />
            <span className="hidden lg:inline"> </span>For Your{" "}
            <span className="text-blue-600">Enterprise</span>
          </h1>

          {/* SUBTEXT */}
          <p className="text-[14px] lg:text-xl text-gray-700 mb-6 lg:mb-8 max-w-[300px] lg:max-w-none mx-auto lg:mx-0">
            Cultivate high-performance teams through expert learning.
          </p>

          {/* FEATURES */}
          <div className="grid grid-cols-2 gap-y-4 gap-x-3 lg:flex lg:flex-wrap lg:gap-5 mb-6 lg:mb-8 max-w-[320px] mx-auto lg:max-w-none">

            {[
              "Tailored Solutions",
              "Industry Insights",
              "Expert Guidance",
              "Measurable Impact",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center text-[13px] lg:text-sm font-medium text-black lg:text-slate-700"
              >
                <svg
                  className="w-5 h-5 text-green-600 mr-2 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                {item}
              </div>
            ))}
          </div>

          {/* BUTTON */}
          <button 
            onClick={onEnquireClick}
            className="bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg w-full lg:w-fit px-8 text-[15px] shadow-md transition mx-auto lg:mx-0 block lg:inline-block"
          >
            Enquire Now
          </button>
        </div>

        {/* IMAGE SECTION */}
        <div className="w-full lg:w-[40%] xl:w-1/2 flex items-end justify-center mt-4 lg:mt-0 relative overflow-hidden lg:overflow-visible">
          <Image
            src={hero}
            alt="Professionals"
            width={850}
            height={650}
            priority
            className="w-[90%] sm:w-[80%] md:w-[70%] lg:w-full h-auto object-contain object-bottom scale-[1.02] lg:scale-105"
          />
        </div>

      </div>
    </div>
  );
}