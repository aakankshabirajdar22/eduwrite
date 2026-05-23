// components/home/faq.tsx

"use client";

import { useState } from "react";

const faqs = [
  {
    question: "What is the Blocked Account requirement for Germany?",
    answer:
      "€11,904 (approx. ₹12 Lakhs) for one academic year. We guide you step-by-step with the best banks and zero hassle.",
  },
  {
    question: "Can I do part-time jobs while studying in Germany?",
    answer:
      "Yes! Minimum wage is 14€ per hour. You can work up to 20 hours/week and earn ₹1,01,586 per month on average.",
  },
  {
    question: "Is IELTS or TOEFL mandatory?",
    answer:
      "Required only for English-taught programs. We help you crack it in 30 days with personalised coaching.",
  },
  {
    question:
      "What is the difference between Public and Private universities?",
    answer:
      "Public = almost free tuition (only €150–350/semester). Private = higher fees but smaller classes. We match the best fit for your budget & goals.",
  },
  {
    question: "How long does a German language course take?",
    answer:
      "A1 to B1 in 4–6 months, B2 in 8–10 months. Flexible batches available.",
  },
];

export default function FAQ() {

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-[#f7f7f7] py-28 overflow-hidden">

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="grid lg:grid-cols-[380px_1fr] gap-16 items-start">

          {/* ================= LEFT SIDE ================= */}
          <div>

            <div className="
              inline-block
              border-[4px]
              border-[#1089c9]
              px-8
              py-8
              relative
            ">

              <h2 className="
                text-[44px]
                lg:text-[58px]
                leading-[1.1]
                font-bold
                text-[#1d1d1d]
              ">

                Got Questions?
                <br />

                We Have Clear
                <br />

                <span className="text-[#1089c9] relative inline-block">

                  Answers

                  {/* Yellow Underline */}
                  <span className="
                    absolute
                    left-0
                    bottom-[-10px]
                    w-full
                    h-[4px]
                    bg-[#FFD84D]
                    rounded-full
                    rotate-[-3deg]
                  "></span>

                </span>

              </h2>

            </div>

          </div>

          {/* ================= FAQS ================= */}
          <div className="space-y-6">

            {faqs.map((faq, index) => {

              const isOpen = openIndex === index;

              return (

                <div
                  key={index}
                  className="
                    bg-white
                    border
                    border-[#eeeeee]
                    rounded-[20px]
                    overflow-hidden
                    transition-all
                    duration-300
                    hover:shadow-[0_10px_40px_rgba(0,0,0,0.05)]
                  "
                >

                  {/* ================= QUESTION ================= */}
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="
                      w-full
                      flex
                      items-center
                      justify-between
                      gap-5
                      px-8
                      py-7
                      text-left
                    "
                  >

                    <h3 className="
                      text-[24px]
                      leading-[1.4]
                      font-bold
                      text-[#1d1d1d]
                    ">

                      {faq.question}

                    </h3>

                    {/* Icon */}
                    <div className="
                      text-[#ff1e2d]
                      text-[30px]
                      font-bold
                      transition-transform
                      duration-300
                    ">

                      {isOpen ? "−" : "+"}

                    </div>

                  </button>

                  {/* ================= ANSWER ================= */}
                  <div
                    className={`
                      grid
                      transition-all
                      duration-300
                      ${
                        isOpen
                          ? "grid-rows-[1fr]"
                          : "grid-rows-[0fr]"
                      }
                    `}
                  >

                    <div className="overflow-hidden">

                      <div className="px-8 pb-8">

                        <p className="
                          text-[18px]
                          leading-[1.9]
                          text-[#666]
                        ">

                          {faq.answer}

                        </p>

                      </div>

                    </div>

                  </div>

                </div>

              );
            })}

          </div>

        </div>

      </div>

    </section>
  );
}