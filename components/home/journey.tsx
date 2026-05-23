// components/home/journey.tsx

const steps = [
  {
    number: "01",
    title: "Profile Evaluation & Counselling",
    description:
      "We understand your goals and shortlist the best universities & courses.",
    icon: "👥",
  },
  {
    number: "02",
    title: "Application & Documentation",
    description:
      "SOP, LOR, APS Certificate, Uni-Assist — everything prepared to German standards.",
    icon: "📝",
  },
  {
    number: "03",
    title: "Visa & Finance Guidance",
    description:
      "Blocked account opening, education loan, premium visa lounge & interview preparation.",
    icon: "🚗",
  },
  {
    number: "04",
    title: "Pre & Post Arrival Support",
    description:
      "Accommodation, part-time jobs (14€/h), internships, city registration & lifelong mentoring.",
    icon: "💼",
  },
];

export default function Journey() {
  return (
    <section className="bg-[#f7f7f7] py-28 overflow-hidden">

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* ================= HEADING ================= */}
        <div className="mb-24">

          <h2 className="text-[42px] lg:text-[64px] leading-[1.1] font-bold text-[#1d1d1d]">

            Your 4-Step
            <br />

            Journey to{" "}

            <span className="text-[#ff3131] relative inline-block">

              Success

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

        {/* ================= TIMELINE ================= */}
        <div className="relative">

          {/* CENTER LINE */}
          <div className="
            hidden
            lg:block
            absolute
            left-1/2
            top-0
            -translate-x-1/2
            w-[4px]
            h-full
            bg-[#e6eef2]
          ">

            {/* Active Blue Line */}
            <div className="
              absolute
              top-0
              left-0
              w-full
              h-[220px]
              bg-[#1089c9]
              rounded-full
            "></div>

          </div>

          {/* ================= STEPS ================= */}
          <div className="space-y-24">

            {steps.map((step, index) => {

              const isLeft = index % 2 === 0;

              return (

                <div
                  key={index}
                  className={`
                    relative
                    flex
                    items-center
                    ${
                      isLeft
                        ? "lg:justify-start"
                        : "lg:justify-end"
                    }
                  `}
                >

                  {/* ================= CARD ================= */}
                  <div
                    className="
                      relative
                      group
                      w-full
                      lg:w-[470px]
                      bg-[#f2f6f8]
                      border
                      border-[#e5e5e5]
                      rounded-[30px]
                      p-10
                      transition-all
                      duration-300
                      hover:-translate-y-2
                      hover:shadow-[0_20px_60px_rgba(0,0,0,0.08)]
                    "
                  >

                    {/* Step Number */}
                    <h3 className="text-[48px] font-bold text-[#ff1e2d] leading-none">

                      {step.number}

                    </h3>

                    {/* Title */}
                    <h4 className="mt-5 text-[28px] leading-[1.3] font-bold text-[#1089c9]">

                      {step.title}

                    </h4>

                    {/* Description */}
                    <p className="mt-5 text-[17px] leading-[1.9] text-[#666]">

                      {step.description}

                    </p>

                    {/* Button */}
                    <button className="
                      mt-8
                      h-[50px]
                      px-7
                      rounded-full
                      border
                      border-[#d9e8f1]
                      text-[#1089c9]
                      text-[15px]
                      font-semibold
                      transition-all
                      duration-300
                      hover:bg-[#1089c9]
                      hover:text-white
                    ">

                      Book Consultation Now →

                    </button>

                  </div>

                  {/* ================= CENTER ICON ================= */}
                  <div className="
                    hidden
                    lg:flex
                    absolute
                    left-1/2
                    top-1/2
                    -translate-x-1/2
                    -translate-y-1/2
                    items-center
                    justify-center
                    z-20
                  ">

                    <div className="
                      relative
                      w-[110px]
                      h-[110px]
                      rounded-full
                      bg-[#ff1e2d]
                      flex
                      items-center
                      justify-center
                      text-white
                      text-[46px]
                      shadow-[0_20px_50px_rgba(255,30,45,0.35)]
                    ">

                      {/* Left Pointer */}
                      <div className="
                        absolute
                        left-[-18px]
                        top-1/2
                        -translate-y-1/2
                        w-0
                        h-0
                        border-t-[14px]
                        border-b-[14px]
                        border-r-[22px]
                        border-t-transparent
                        border-b-transparent
                        border-r-[#ff1e2d]
                      "></div>

                      {step.icon}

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