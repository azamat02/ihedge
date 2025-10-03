import { useState } from 'react';

const faqData = [
  {
    question: "1. Who are the asset managers behind iHedge?",
    answer: (
      <>
        <p className="mb-[10px]">The iHedge investment team is a group of pragmatic, forward-looking traders and asset managers with deep experience in both traditional and crypto markets. With over 10 years of expertise — including navigating major bull runs, crashes, and structural shifts — the team applies a hands-on, dynamic approach to portfolio management.</p>
        <p>We blend data-driven decision making with real-time market awareness, executing active strategies across CEX and DEX. While we embrace automation, every trade is guided by human judgment and risk controls.</p>
      </>
    )
  },
  {
    question: "2. What's the minimum investment?",
    answer: null
  },
  {
    question: "3. What are the management and performance fees, and how are they charged?",
    answer: null
  },
  {
    question: "4. How often will my portfolio be updated?",
    answer: null
  },
  {
    question: "5. What are the risks?",
    answer: null
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full py-[80px]">
      <div className="flex gap-[60px] items-start">
        {/* Left side - FAQ text */}
        <div className="flex-shrink-0 mt-50">
          <h2
            className="font-['Poppins',_sans-serif] text-[400px] leading-[1.15] bg-clip-text bg-gradient-to-b from-[#c4cfe9] from-[40.07%] to-[rgba(196,207,233,0)] to-[100.01%]"
            style={{ WebkitTextFillColor: "transparent" }}
          >
            FAQ
          </h2>
        </div>

        {/* Right side - Accordion */}
        <div className="flex-1 flex flex-col gap-[10px]">
          {faqData.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-[16px] shadow-[0px_6px_80px_0px_rgba(176,188,205,0.2)]"
            >
              <button
                onClick={() => toggleAccordion(index)}
                className="w-full flex items-center justify-between gap-[10px] pl-[20px] pr-[5px] py-[5px] text-left"
              >
                <h3 className="flex-1 font-['Poppins',_sans-serif] font-medium text-[28px] leading-[1.25] text-[#000a12]">
                  {item.question}
                </h3>
                <div className="bg-[#f3f5fa] rounded-[11px] p-[23px] shadow-[inset_0px_0px_34px_0px_rgba(255,255,255,0.49)] flex-shrink-0">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className={`transition-transform ${openIndex === index ? 'rotate-[-90deg]' : 'rotate-90'}`}
                  >
                    <path d="M15.7001 10.4899L13.7301 8.51993L10.5201 5.30993C9.84005 4.63993 8.68005 5.11993 8.68005 6.07993V12.3099V17.9199C8.68005 18.8799 9.84005 19.3599 10.5201 18.6799L15.7001 13.4999C16.5301 12.6799 16.5301 11.3199 15.7001 10.4899Z" fill="#000A12"/>
                  </svg>
                </div>
              </button>
              {openIndex === index && item.answer && (
                <div className="px-[20px] pr-[80px] pb-[25px]">
                  <div className="font-['Poppins',_sans-serif] text-[20px] leading-[1.25] text-[#5d6172]">
                    {item.answer}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
