"use client";
import corporateMeeting from "../../public/business-v2.webp";
import { useState } from "react";
import { X, ChevronDown } from "lucide-react";
import Image from "next/image";

export default function EnquireModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    candidates: "",
    location: ""
  });
  const [selectedDomain, setSelectedDomain] = useState("");
  const [isDomainOpen, setIsDomainOpen] = useState(false);
  const [selectedMode, setSelectedMode] = useState("");
  const [isModeOpen, setIsModeOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: null, message: "" });

  const domains = [
    "Product Management",
    "CFO",
    "Data Science",
    "Artificial Intelligence",
    "Human Resource",
    "Strategy & Leadership",
    "General Management"
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: null, message: "" });

    try {
      const response = await fetch("/api/enquire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          domain: selectedDomain,
          mode: selectedMode
        }),
      });

      const result = await response.json();
      if (result.success) {
        setStatus({ type: "success", message: "Your enquiry hasn been sent successfully!" });
        // Close modal after delay
        setTimeout(() => {
          onClose();
          setStatus({ type: null, message: "" });
          setFormData({ name: "", email: "", phone: "", company: "", candidates: "", location: "" });
          setSelectedDomain("");
          setSelectedMode("");
        }, 2000);
      } else {
        throw new Error(result.message);
      }
    } catch (error) {
      setStatus({ type: "error", message: "Something went wrong. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-8">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-5xl bg-white rounded-2xl md:rounded-[32px] overflow-hidden shadow-2xl flex flex-col md:flex-row animate-in fade-in zoom-in duration-300">

        {/* Left Side Image (Desktop Only) */}
        <div className="hidden md:block md:w-[45%] relative min-h-[600px]">
          <Image
            src={corporateMeeting}
            alt="Enquiry"
            fill
            className="object-cover"
          />
        </div>

        {/* Right Side Form */}
        <div className="flex-1 p-6 md:p-10 relative flex flex-col">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-8">Enquire Now</h2>

          <form className="space-y-5" onSubmit={handleSubmit}>
            {/* Name */}
            <div className="relative">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                placeholder="Enter Name"
                className="w-full border-b border-gray-300 py-3 focus:border-blue-600 outline-none transition-colors text-slate-800 placeholder:text-gray-400 font-medium"
              />
            </div>

            {/* Email */}
            <div className="relative">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                placeholder="Enter Email"
                className="w-full border-b border-gray-300 py-3 focus:border-blue-600 outline-none transition-colors text-slate-800 placeholder:text-gray-400 font-medium"
              />
            </div>

            {/* Phone */}
            <div className="relative flex items-center border-b border-gray-300 focus-within:border-blue-600 transition-colors">
              <div className="flex items-center gap-1.5 pr-3 cursor-pointer">
                <Image src="/india-flag.png" alt="India" width={24} height={16} className="rounded-sm" />
                <ChevronDown className="w-3 h-3 text-gray-400" />
                <span className="text-slate-800 font-medium ml-1">+91</span>
              </div>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                required
                className="flex-1 py-3 outline-none text-slate-800 placeholder:text-gray-400 font-medium"
                placeholder="Enter Phone Number"
              />
            </div>

            {/* Company */}
            <div className="relative">
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleInputChange}
                required
                placeholder="Enter company name"
                className="w-full border-b border-gray-300 py-3 focus:border-blue-600 outline-none transition-colors text-slate-800 placeholder:text-gray-400 font-medium"
              />
            </div>

            {/* Domain Dropdown */}
            <div className="relative">
              <div
                onClick={() => {
                  setIsDomainOpen(!isDomainOpen);
                  setIsModeOpen(false);
                }}
                className="relative border-b border-gray-300 py-3 flex justify-between items-center cursor-pointer hover:border-gray-400 transition-colors"
              >
                <span className={`${selectedDomain ? 'text-slate-900' : 'text-gray-400'} font-medium`}>
                  {selectedDomain || "Select Domain"}
                </span>
                <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${isDomainOpen ? 'rotate-180' : ''}`} />
              </div>

              {isDomainOpen && (
                <div className="absolute left-0 right-0 top-full bg-white border border-gray-100 shadow-2xl rounded-b-xl overflow-y-auto z-[110] animate-in slide-in-from-top-2 duration-200 max-h-[220px] scrollbar-thin scrollbar-thumb-gray-200">
                  {domains.map((domain) => (
                    <div
                      key={domain}
                      onClick={() => {
                        setSelectedDomain(domain);
                        setIsDomainOpen(false);
                      }}
                      className={`px-6 py-3 cursor-pointer transition-colors text-[15px] font-medium 
                        ${selectedDomain === domain ? 'bg-blue-600 text-white' : 'text-slate-900 hover:bg-blue-50'}
                      `}
                    >
                      {domain}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Candidates */}
            <div className="relative">
              <input
                type="number"
                name="candidates"
                value={formData.candidates}
                onChange={handleInputChange}
                required
                placeholder="Enter No. of candidates"
                className="w-full border-b border-gray-300 py-3 focus:border-blue-600 outline-none transition-colors text-slate-800 placeholder:text-gray-400 font-medium"
              />
            </div>

            {/* Mode Dropdown */}
            <div className="relative">
              <div
                onClick={() => {
                  setIsModeOpen(!isModeOpen);
                  setIsDomainOpen(false);
                }}
                className="relative border-b border-gray-300 py-3 flex justify-between items-center cursor-pointer hover:border-gray-400 transition-colors"
              >
                <span className={`${selectedMode ? 'text-slate-900' : 'text-gray-400'} font-medium`}>
                  {selectedMode || "Select Mode of Delivery *"}
                </span>
                <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${isModeOpen ? 'rotate-180' : ''}`} />
              </div>

              {isModeOpen && (
                <div className="absolute left-0 right-0 top-full bg-white border border-gray-100 shadow-2xl rounded-b-xl overflow-hidden z-[110] animate-in slide-in-from-top-2 duration-200">
                  {["Online", "Offline"].map((mode) => (
                    <div
                      key={mode}
                      onClick={() => {
                        setSelectedMode(mode);
                        setIsModeOpen(false);
                      }}
                      className={`px-6 py-3 cursor-pointer transition-colors text-[15px] font-medium 
                        ${selectedMode === mode ? 'bg-blue-600 text-white' : 'text-slate-900 hover:bg-blue-50'}
                      `}
                    >
                      {mode}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Location */}
            <div className="relative">
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                required
                placeholder="Eg: Gurgoan, Delhi, India"
                className="w-full border-b border-gray-300 py-3 focus:border-blue-600 outline-none transition-colors text-slate-800 placeholder:text-gray-400 font-medium"
              />
            </div>

            {/* Status Messages */}
            {status.message && (
              <p className={`text-sm font-semibold mt-2 ${status.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>
                {status.message}
              </p>
            )}

            {/* Submit */}
            <button 
              type="submit"
              disabled={isSubmitting}
              className={`w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl shadow-lg transition-all transform active:scale-[0.98] mt-2 flex items-center justify-center
                ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}
              `}
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing...
                </>
              ) : "Submit"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
