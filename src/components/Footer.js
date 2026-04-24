import Image from "next/image";

export default function Footer({ onEnquireClick }) {
  return (
    <footer className="bg-gray-50 max-md:bg-[#1f1f1f] pt-12 md:pt-16">
      <div className="max-w-6xl mx-auto px-6 sm:px-6 lg:px-8">

        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
          <div className="flex flex-col gap-6 md:gap-4">
            <Image
              src="/logo.webp"
              alt="Accredian Logo"
              width={140}
              height={40}
              className="object-contain max-md:brightness-0 max-md:invert max-md:w-[150px]"
            />
            <div className="flex items-center gap-5 text-gray-700 max-md:text-white">
              <a href="https://www.facebook.com/accredianlearn" className="hover:text-blue-600 transition-colors">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              <a href="https://in.linkedin.com/school/accredianedu/" className="hover:text-blue-600 transition-colors">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </a>
              <a href="https://x.com/accredianedu" className="hover:text-blue-600 transition-colors">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
              </a>
              <a href="https://www.instagram.com/accredian_edu" className="hover:text-blue-600 transition-colors">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="https://www.youtube.com/channel/UCE0L_4ADPU2iyKnDJ0xRzyA" className="hover:text-blue-600 transition-colors">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
              </a>
            </div>
          </div>

          <div className="flex flex-col items-start md:items-end gap-3 max-md:mt-4">
            <button
              onClick={onEnquireClick}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-6 rounded-md shadow-sm transition-colors text-[15px]"
            >
              Enquire Now
            </button>
            <p className="text-gray-600 max-md:text-white font-medium text-[15px]">Speak with our Advisor</p>
          </div>
        </div>

        {/* Middle Section */}
        <div className="border-t border-gray-300 max-md:border-[#383a3f] pt-8 pb-10 flex flex-col md:flex-row justify-between gap-8 md:gap-10">
          <div className="md:w-1/2 flex flex-col gap-4">
            <h3 className="text-[17px] font-bold text-slate-900 max-md:text-white max-md:font-medium mb-1">Accredian</h3>
            <a href="#" className="text-gray-600 max-md:text-white max-md:font-medium hover:text-blue-600 text-[15px] transition-colors">About</a>
            <a href="#" className="text-gray-600 max-md:text-white max-md:font-medium hover:text-blue-600 text-[15px] transition-colors">Blog</a>
            <a href="#" className="text-gray-600 max-md:text-white max-md:font-medium hover:text-blue-600 text-[15px] transition-colors">Why Accredian</a>
          </div>

          <div className="md:w-1/2 flex flex-col gap-4">
            <h3 className="text-[17px] font-bold text-slate-900 max-md:text-white max-md:font-medium mb-1">Contact Us</h3>
            <p className="text-gray-600 max-md:text-white max-md:font-medium text-[15px]">
              Email us: <a href="mailto:enterprise@accredian.com" className="text-blue-600 hover:underline">enterprise@accredian.com</a>
            </p>
            <p className="text-gray-600 max-md:text-white max-md:font-medium text-[15px] leading-relaxed max-w-[400px]">
              Office Address: 4th Floor, 250, Phase IV, Udyog Vihar, Sector 18, Gurugram, Haryana
            </p>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-300 max-md:border-[#383a3f] py-8 text-center">
          <p className="text-gray-600 max-md:text-white font-medium text-[15px] max-md:px-4 leading-relaxed">
            © 2026 Accredian A Brand of FullStack Education Pvt Ltd. All Rights Reserved
          </p>
        </div>

      </div>
    </footer>
  );
}
