"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function FAQ({ onEnquireClick }) {
  const [activeTab, setActiveTab] = useState("About the Course");
  const [openIndex, setOpenIndex] = useState(null);

  const faqData = {
    "About the Course": [
      {
        question: "What types of corporate training programs does Accredian offer?",
        answer: "We offer a wide range of programs including Data Science, AI, Product Management, and Business Analytics tailored for corporate needs."
      },
      {
        question: "What domain specializations are available?",
        answer: "Our specializations cover Healthcare, BFSI, Retail, Manufacturing, and IT/ITES sectors."
      }
    ],
    "About the Delivery": [
      {
        question: "Can the courses be customized for specific industries or teams?",
        answer: "Yes, our programs are highly customizable and can be tailored to meet the specific strategic objectives of your organization."
      },
      {
        question: "Who are the instructors for these programs?",
        answer: "Our instructors are industry veterans and domain experts with extensive practical experience in their respective fields."
      },
      {
        question: "What formats are the programs delivered in?",
        answer: "Programs can be delivered online, offline, or in a hybrid format depending on your organizational requirements."
      }
    ],
    "Miscellaneous": [
      {
        question: "What is the ideal team size for corporate training?",
        answer: "Our programs are flexible and can cater to teams of any size, from small groups to large organizational cohorts."
      },
      {
        question: "How do we get started with Accredian?",
        answer: "Simply click the 'Enquire Now' button or contact our corporate training team to schedule an initial consultation."
      }
    ]
  };

  const tabs = Object.keys(faqData);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setOpenIndex(null); // Reset open question when switching tabs
  };

  const toggleQuestion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-[2rem] font-bold mb-12 text-slate-900 leading-tight text-center md:text-left md:ml-4">Frequently Asked <span className="text-blue-600">Questions</span></h2>

        <div className="flex flex-col md:flex-row gap-10">
          <div className="md:w-1/3 flex flex-col gap-3 px-4 md:px-0">
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => handleTabChange(tab)}
                className={`text-center md:text-center w-full px-6 py-4 font-bold border border-gray-100 rounded-lg transition-all ${activeTab === tab
                  ? "bg-white text-blue-600 shadow-md"
                  : "bg-white text-gray-500 shadow-sm hover:text-gray-800"
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="md:w-2/3 flex flex-col gap-6 pt-2 px-4 md:px-0">
            {faqData[activeTab].map((item, i) => {
              const isOpen = openIndex === i;
              return (
                <div key={i} className="border-b border-gray-200">
                  <div
                    className="flex justify-between items-center cursor-pointer pb-4 group"
                    onClick={() => toggleQuestion(i)}
                  >
                    <h3 className={`font-bold transition-colors text-sm md:text-base ${isOpen ? 'text-blue-600' : 'text-slate-800 group-hover:text-blue-600'}`}>
                      {item.question}
                    </h3>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-gray-400 shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-400 group-hover:text-blue-500 shrink-0" />
                    )}
                  </div>
                  {isOpen && (
                    <div className="pb-6 pt-2 pr-8 text-[13px] md:text-sm text-slate-800 font-medium">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex justify-center mt-16">
          <button
            onClick={onEnquireClick}
            className="bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg w-full lg:w-fit px-8 text-[15px] shadow-md transition mx-auto lg:mx-0 block lg:inline-block"
          >
            Enquire Now
          </button>
        </div>
      </div>
    </section>
  );
}
