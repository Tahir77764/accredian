import { Lightbulb, Brain, Users, BarChart3, Settings, Globe, Banknote } from "lucide-react";

export default function DomainExpertise() {
  const domains = [
    { icon: <Lightbulb className="w-9 h-9 text-blue-600" strokeWidth={2.5} />, title: "Product & Innovation Hub" },
    { icon: <Brain className="w-9 h-9 text-blue-600" strokeWidth={2.5} />, title: "Gen-AI Mastery" },
    { icon: <Users className="w-9 h-9 text-blue-600" strokeWidth={2.5} />, title: "Leadership Elevation" },
    { icon: <BarChart3 className="w-9 h-9 text-blue-600" strokeWidth={2.5} />, title: "Tech & Data Insights" },
    { icon: <Settings className="w-9 h-9 text-blue-600" strokeWidth={2.5} />, title: "Operations Excellence" },
    { icon: <Globe className="w-9 h-9 text-blue-600" strokeWidth={2.5} />, title: "Digital Enterprise" },
    { icon: <Banknote className="w-9 h-9 text-blue-600" strokeWidth={2.5} />, title: "Fintech Innovation Lab" }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-10xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-8">
        <h2 className="text-[2rem] font-bold mb-3 text-slate-900 leading-tight">Our <span className="text-blue-600">Domain Expertise</span></h2>
        <p className="text-gray-700 mb-14 text-[15px] font-medium"><span className="text-blue-600">Specialized Programs</span> Designed to Fuel Innovation</p>

        <div className="grid grid-cols-2 md:flex md:flex-wrap md:justify-center gap-3 md:gap-6 max-w-6xl mx-auto px-2">
          {domains.map((domain, i) => (
            <div 
              key={i} 
              className={`bg-white rounded-xl shadow-md border border-gray-100 flex items-center justify-center md:flex-col md:w-[350px] md:h-[110px] p-2 md:p-0 transition-transform hover:-translate-y-1 hover:shadow-lg cursor-default select-none ${i === 6 ? 'col-span-2 w-[70%] sm:w-[50%] mx-auto' : 'w-full h-[70px] sm:h-[80px]'}`}
            >
              <div className="flex shrink-0 items-center justify-center mr-2 md:mr-0 md:mb-2 w-8 h-8 md:w-auto md:h-auto">
                <div className="scale-75 md:scale-100 origin-center">{domain.icon}</div>
              </div>
              <h3 className="font-bold text-slate-900 text-[11.5px] sm:text-[13px] md:text-[18px] leading-[1.2] text-center max-w-[100px] md:max-w-none">
                {domain.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
