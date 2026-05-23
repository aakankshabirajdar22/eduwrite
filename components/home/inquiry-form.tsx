// components/home/inquiry-form.tsx

"use client";

import Image from "next/image";
import { useState } from "react";

export default function InquiryForm() {

  const [focusedField, setFocusedField] = useState("");

  const inputClass = (field: string) =>
    `
    w-full
    h-[64px]
    rounded-[14px]
    bg-transparent
    border
    px-5
    text-white
    placeholder:text-white/70
    outline-none
    transition-all
    duration-300
    ${
      focusedField === field
        ? "border-[#FFD84D] shadow-[0_0_0_3px_rgba(255,216,77,0.15)]"
        : "border-white/50"
    }
  `;

  return (
    <section className="bg-[#1089c9] rounded-[40px] py-16">

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* ================= CONTAINER ================= */}
        <div className="p-8 lg:p-14">

          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* ================= IMAGE ================= */}
            <div className="relative w-full h-[650px] rounded-[34px] overflow-hidden">

              <Image
                src="/home/inquiry-image.jpg"
                alt="Students"
                fill
                className="object-cover"
              />

            </div>

            {/* ================= FORM ================= */}
            <div>

              {/* Heading */}
              <div className="mb-10">

               <h2 className="
                text-[28px]
                lg:text-[42px]
                leading-[1.2]
                font-bold
                text-white
                whitespace-nowrap
              ">

                  Let Our Team reach out to you

                </h2>

                <div className="w-[180px] h-[3px] bg-white rounded-full mt-3"></div>

              </div>

              {/* FORM */}
              <form className="space-y-7">

                {/* Row 1 */}
                <div className="grid md:grid-cols-2 gap-5">

                  <div>
                    <label className="block text-white text-[14px] mb-3">
                      First Name
                    </label>

                    <input
                      type="text"
                      placeholder="James So"
                      onFocus={() => setFocusedField("firstName")}
                      onBlur={() => setFocusedField("")}
                      className={inputClass("firstName")}
                    />
                  </div>

                  <div>
                    <label className="block text-white text-[14px] mb-3">
                      Last Name
                    </label>

                    <input
                      type="text"
                      onFocus={() => setFocusedField("lastName")}
                      onBlur={() => setFocusedField("")}
                      className={inputClass("lastName")}
                    />
                  </div>

                </div>

                {/* Row 2 */}
                <div className="grid md:grid-cols-2 gap-5">

                  <div>
                    <label className="block text-white text-[14px] mb-3">
                      Email ID
                    </label>

                    <input
                      type="email"
                      onFocus={() => setFocusedField("email")}
                      onBlur={() => setFocusedField("")}
                      className={inputClass("email")}
                    />
                  </div>

                  <div>
                    <label className="block text-white text-[14px] mb-3">
                      Mobile Number
                    </label>

                    <input
                      type="text"
                      onFocus={() => setFocusedField("mobile")}
                      onBlur={() => setFocusedField("")}
                      className={inputClass("mobile")}
                    />
                  </div>

                </div>

                {/* Row 3 */}
                <div className="grid md:grid-cols-2 gap-5">

                  <div>
                    <label className="block text-white text-[14px] mb-3">
                      Your preferred study destination
                    </label>

                    <select
                      onFocus={() => setFocusedField("destination")}
                      onBlur={() => setFocusedField("")}
                      className={inputClass("destination")}
                    >
                      <option className="text-black">
                        Select Destination
                      </option>

                      <option className="text-black">
                        Germany
                      </option>

                      <option className="text-black">
                        UK
                      </option>

                      <option className="text-black">
                        USA
                      </option>

                    </select>
                  </div>

                  <div>
                    <label className="block text-white text-[14px] mb-3">
                      Course
                    </label>

                    <select
                      onFocus={() => setFocusedField("course")}
                      onBlur={() => setFocusedField("")}
                      className={inputClass("course")}
                    >
                      <option className="text-black">
                        Select Course
                      </option>

                      <option className="text-black">
                        IELTS
                      </option>

                      <option className="text-black">
                        TOEFL
                      </option>

                      <option className="text-black">
                        German Language
                      </option>

                    </select>
                  </div>

                </div>

                {/* Row 4 */}
                <div className="grid md:grid-cols-2 gap-5">

                  <div>
                    <label className="block text-white text-[14px] mb-3">
                      When do you plan to study?
                    </label>

                    <select
                      onFocus={() => setFocusedField("month")}
                      onBlur={() => setFocusedField("")}
                      className={inputClass("month")}
                    >
                      <option className="text-black">
                        Select Month
                      </option>

                      <option className="text-black">
                        January
                      </option>

                      <option className="text-black">
                        February
                      </option>

                    </select>
                  </div>

                  <div>
                    <label className="block text-white text-[14px] mb-3">
                      Your preferred year
                    </label>

                    <select
                      onFocus={() => setFocusedField("year")}
                      onBlur={() => setFocusedField("")}
                      className={inputClass("year")}
                    >
                      <option className="text-black">
                        Select Year
                      </option>

                      <option className="text-black">
                        2026
                      </option>

                      <option className="text-black">
                        2027
                      </option>

                    </select>
                  </div>

                </div>

                {/* Checkbox */}
                <div className="flex items-start gap-3 pt-2">

                  <input
                    type="checkbox"
                    className="mt-1 w-[18px] h-[18px]"
                  />

                  <p className="text-white/90 text-[14px] leading-[1.7]">

                    I consent to receiving Calls, WhatsApp, Email and Google RCS from Eduwrite to assist with this enquiry.

                  </p>

                </div>

                {/* Button */}
                <div className="pt-5">

                  <button
                    type="submit"
                    className="
                      group
                      relative
                      overflow-hidden
                      border
                      border-white
                      text-white
                      px-10
                      h-[66px]
                      rounded-full
                      font-semibold
                      text-[17px]
                      transition-all
                      duration-300
                      hover:text-[#1089c9]
                    "
                  >

                    {/* Hover BG */}
                    <span className="
                      absolute
                      inset-0
                      bg-white
                      translate-y-full
                      group-hover:translate-y-0
                      transition-transform
                      duration-300
                    "></span>

                    {/* Text */}
                    <span className="relative z-10">
                      Submit your Requirement Now →
                    </span>

                  </button>

                </div>

              </form>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}