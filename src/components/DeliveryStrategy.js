import { TrendingUp, Monitor, MonitorPlay } from "lucide-react";

export default function DeliveryStrategy({ onEnquireClick }) {
  const steps = [
    { num: "1", icon: <TrendingUp className="w-7 h-7 text-white" strokeWidth={2} />, title: "Skill Gap Analysis", desc: "Assess team skill gaps and developmental needs." },
    { num: "2", icon: <Monitor className="w-7 h-7 text-white" strokeWidth={2} />, title: "Customized Training Plan", desc: "Create a tailored roadmap addressing organizational goals." },
    { num: "3", icon: <MonitorPlay className="w-7 h-7 text-white" strokeWidth={2} />, title: "Flexible Program Delivery", desc: "Deliver adaptable programs aligned with industry and organizational needs." }
  ];

  return (
    <section className="py-0 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-8">
        <h2 className="text-[2rem] font-bold mb-3 text-slate-900 leading-tight">How We <span className="text-blue-600">Deliver Results</span> That Matter?</h2>
        <p className="text-gray-700 mb-16 text-[15px] font-medium">A Structured Three-Step Approach to <span className="text-blue-600">Skill Development</span></p>

        <div className="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-6 max-w-5xl mx-auto pb-10">
          {steps.map((step, i) => (
            <div key={i} className="flex-1 w-[90%] md:w-[320px] bg-[#f4f8ff] rounded-[14px] pt-8 pb-6 px-4 md:p-8 border border-blue-200 flex flex-col items-center relative min-h-[160px] md:min-h-[260px] shadow-sm">
              {/* Number Badge */}
              <div className="absolute top-4 left-4 w-[28px] h-[28px] rounded-full border border-blue-400 text-slate-800 flex items-center justify-center font-bold text-[14px] bg-white">
                {step.num}
              </div>

              {/* Icon */}
              <div className="w-[64px] h-[64px] md:w-[72px] md:h-[72px] bg-blue-600 rounded-full flex items-center justify-center mb-4 md:mb-6 shadow-md mt-1">
                {step.icon}
              </div>

              <h3 className="font-semibold text-slate-900 text-[16px] md:font-bold md:text-lg mb-0 md:mb-3">{step.title}</h3>
              <p className="hidden md:block text-sm text-gray-500 leading-relaxed px-2">{step.desc}</p>

              {/* Side decorators (thick blue bars) */}
              <div className="block w-1.5 h-[64px] bg-blue-600 absolute -left-[2px] top-1/2 transform -translate-y-1/2 rounded-r-sm"></div>
              <div className="block w-1.5 h-[64px] bg-blue-600 absolute -right-[2px] top-1/2 transform -translate-y-1/2 rounded-l-sm"></div>
            </div>
          ))}
        </div>


      </div>
    </section>
  );
}
