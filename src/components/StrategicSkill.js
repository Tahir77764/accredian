import Image from "next/image";
import { MonitorCheck, MonitorX, GraduationCap, Briefcase } from "lucide-react";

export default function StrategicSkill() {
  const items = [
    { icon: <MonitorCheck className="w-10 h-10 text-white" strokeWidth={2} />, title: "Tech Professionals", desc: "Enhance expertise, embrace tech, drive innovation." },
    { icon: <MonitorX className="w-10 h-10 text-white" strokeWidth={2} />, title: "Non-Tech Professionals", desc: "Adapt digitally, collaborate in tech environments." },
    { icon: <GraduationCap className="w-10 h-10 text-white" strokeWidth={2} />, title: "Emerging Professionals", desc: "Develop powerful skills for rapid career growth." },
    { icon: <Briefcase className="w-10 h-10 text-white" strokeWidth={2} />, title: "Senior Professionals", desc: "Strengthen leadership, enhance strategic decisions." }
  ];

  return (
    <div className="bg-white md:bg-gray-50 pb-20">
      <section className="bg-blue-600 text-white rounded-none md:rounded-xl w-full md:max-w-7xl mx-auto px-6 md:px-16 pt-12 flex flex-col lg:flex-row relative flex-wrap">

        <div className="lg:w-1/2 z-10 flex flex-col justify-between relative h-full">
          <div className="mb-8 lg:mb-0">
            <p className="text-white text-lg mb-2">Who Should Join?</p>
            <h2 className="text-3xl md:text-[2rem] font-bold leading-tight max-w-[450px]">Strategic Skill Enhancement</h2>
          </div>

          <div className="hidden md:block relative mt-8 h-[250px] md:h-[350px] w-full max-w-[400px]">
            <Image
              src="/imagehuman.png"
              alt="Professionals"
              fill
              className="object-contain object-bottom"
              priority
            />
          </div>
        </div>

        <div className="lg:w-1/2 z-10 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 pb-10 pt-4 pr-4">
          {items.map((item, i) => (
            <div key={i} className="flex flex-col">
              <div className="mb-4">
                {item.icon}
              </div>
              <h3 className="text-[1.15rem] font-bold mb-2">{item.title}</h3>
              <p className="text-white text-xs leading-relaxed max-w-[220px]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
