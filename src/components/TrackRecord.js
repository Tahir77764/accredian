export default function TrackRecord() {
  const stats = [
    { number: "10K+", desc: "Professionals Trained For Exceptional Career Success" },
    { number: "200+", desc: "Sessions Delivered With Unmatched Learning Excellence" },
    { number: "5K+", desc: "Active Learners Engaged In Dynamic Courses" }
  ];
  return (
    <section className="py-12 md:py-16 bg-white md:bg-gray-50 flex-shrink-0">
      <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-2 text-slate-900">Our <span className="text-blue-600">Track Record</span></h2>
        <p className="text-gray-700 md:text-gray-500 mb-12 text-[15px] font-medium">The Numbers Behind <span className="text-blue-600">Our Success</span></p>
        
        <div className="flex flex-col md:flex-row justify-center gap-6 md:gap-12 md:divide-x divide-gray-200">
          {stats.map((stat, i) => (
            <div key={i} className="flex-1 px-4 md:px-6 py-2 flex flex-row md:flex-col items-center justify-start md:justify-center md:text-center text-left gap-4 md:gap-0 border-b border-gray-100 pb-6 md:border-b-0 md:pb-0">
              <div className="bg-[#e8f0fe] text-blue-600 text-lg md:text-2xl font-bold py-2 md:py-2 px-6 md:px-8 rounded-full md:mb-4 shrink-0 min-w-[100px] text-center">
                {stat.number}
              </div>
              <p className="text-[15px] md:text-sm font-semibold text-slate-900 md:text-gray-700 max-w-[200px] md:max-w-xs">{stat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
