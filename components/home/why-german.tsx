// components/home/why-german.tsx

import Image from "next/image";

const reasons = [
  {
    title: "Most spoken language in Europe",
    description: "120 million native speakers worldwide",
    icon: "👥",
  },
  {
    title: "375,000+ international students every year",
    description: "(34,000+ from India)",
    icon: "🎓",
  },
  {
    title: "Public universities with almost zero tuition",
    description: "+ generous scholarships",
    icon: "🏛️",
  },
  {
    title: "Earn while you learn",
    description:
      "20 hrs/week at 14€/hour + mandatory 6-month internships (2–3 lakhs stipend)",
    icon: "💶",
  },
];

export default function WhyGerman() {
  return (
    <section className="bg-[#f7f7f7] py-28 overflow-hidden">

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* ================= LEFT SIDE ================= */}
          <div>

            {/* Heading */}
            <div className="mb-16">

              <h2 className="text-[46px] lg:text-[68px] leading-[1.05] font-bold text-[#1d1d1d]">

                Why Learn
                <br />

                <span className="text-[#ff1e2d] relative inline-block">

                  German?

                  {/* Yellow underline */}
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

              <p className="mt-7 text-[20px] text-[#777]">
                Four powerful services. One trusted partner.
              </p>

            </div>

            {/* ================= REASONS ================= */}
            <div className="space-y-7">

              {reasons.map((reason, index) => (

                <div
                  key={index}
                  className="
                    group
                    flex
                    items-center
                    gap-7
                    p-7
                    rounded-[34px]
                    border
                    border-transparent
                    transition-all
                    duration-300
                    hover:border-[#d9d9d9]
                    hover:bg-white
                    hover:shadow-[0_15px_40px_rgba(0,0,0,0.05)]
                  "
                >

                  {/* Icon */}
                  <div className="
                    w-[92px]
                    h-[92px]
                    rounded-[28px]
                    bg-[#1089c9]
                    flex
                    items-center
                    justify-center
                    text-white
                    text-[42px]
                    shrink-0
                    transition-all
                    duration-300
                    group-hover:bg-[#ff1e2d]
                    group-hover:rotate-6
                  ">

                    {reason.icon}

                  </div>

                  {/* Content */}
                  <div>

                    <h3 className="
                      text-[36px]
                      leading-[1.2]
                      font-bold
                      text-[#1d1d1d]
                    ">

                      {reason.title}

                    </h3>

                    <p className="
                      mt-3
                      text-[20px]
                      leading-[1.7]
                      text-[#777]
                    ">

                      {reason.description}

                    </p>

                  </div>

                </div>

              ))}

            </div>

          </div>

          {/* ================= RIGHT SIDE ================= */}
          <div className="relative">

            {/* Yellow Pattern */}
            <div className="
              absolute
              top-[-20px]
              right-[-20px]
              w-[180px]
              h-[180px]
              opacity-70
              z-0
            ">

              <div className="
                grid
                grid-cols-8
                gap-3
              ">

                {[...Array(64)].map((_, i) => (
                  <div
                    key={i}
                    className="
                      w-[6px]
                      h-[6px]
                      rounded-full
                      bg-[#FFD84D]
                    "
                  ></div>
                ))}

              </div>

            </div>

            {/* Main Image */}
            <div className="
              relative
              z-10
              w-full
              h-[760px]
              rounded-[40px]
              overflow-hidden
              shadow-[0_25px_70px_rgba(0,0,0,0.12)]
            ">

              <Image
                src="/home/why-german.png"
                alt="Why Learn German"
                fill
                className="
                  object-cover
                  transition-transform
                  duration-700
                  hover:scale-105
                "
              />

            </div>

            {/* Floating Tag */}
            <div className="
              absolute
              top-[60px]
              right-[-20px]
              z-20
              bg-white
              rounded-full
              shadow-xl
              px-7
              py-4
              flex
              items-center
              gap-4
            ">

              {/* Icon */}
              <div className="
                w-[46px]
                h-[46px]
                rounded-full
                bg-[#ff7a1a]
                flex
                items-center
                justify-center
                text-white
                text-[20px]
              ">

                📍

              </div>

              {/* Text */}
              <p className="
                text-[18px]
                font-semibold
                text-[#222]
              ">

                Learn with Excellence

              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}