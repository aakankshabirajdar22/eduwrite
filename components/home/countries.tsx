// components/home/countries.tsx

import Image from "next/image";

const countries = [
  {
    title: "Germany",
    image: "/home/country-1.png",
    points: [
      "Low or zero tuition",
      "World-class public universities",
      "20 hrs/week part-time jobs allowed",
      "Blocked account made easy",
    ],
    large: true,
  },
  {
    title: "United Kingdom",
    image: "/home/country-2.png",
    points: [
      "Prestigious degrees",
      "Scholarships for Indian students",
      "2-year post-study work visa",
    ],
  },
  {
    title: "United States",
    image: "/home/country-3.png",
    points: [
      "Top-ranked universities",
      "STEM OPT extension",
      "Global career boost",
    ],
  },
  {
    title: "New Zealand",
    image: "/home/country-4.png",
    points: [
      "High quality of life",
      "Work rights during studies",
      "Peaceful & safe environment",
    ],
  },
];

export default function Countries() {
  return (
    <section className="bg-[#f7f7f7] py-16">

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* ================= HEADING ================= */}
        <div className="mb-16">

          <h2 className="text-[30px] lg:text-[40px] leading-[1.6] font-bold text-[#1d1d1d]">

            Study in the{" "}

            <span className="text-[#1089c9]">
              World’s
            </span>

            <br />

            <span className="text-[#1089c9]">
              Best
            </span>{" "}

            Countries

          </h2>

        </div>

        {/* ================= GRID ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[320px]">

          {/* ================= COUNTRY CARDS ================= */}
          {countries.map((country, index) => (

            <div
              key={index}
              className={`
                group
                relative
                overflow-hidden
                rounded-[34px]
                ${country.large
                  ? "lg:col-span-2 row-span-1"
                  : ""
                }
              `}
            >

              {/* IMAGE */}
              <div className="absolute inset-0">

                <Image
                  src={country.image}
                  alt={country.title}
                  fill
                  className="
                    object-cover
                    transition-transform
                    duration-700
                    group-hover:scale-110
                  "
                />

              </div>

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#00344f] via-[#00344f]/60 to-transparent"></div>

              {/* CONTENT */}
              <div className="relative z-10 h-full flex flex-col justify-end p-8">

                <h3 className="text-[24px] font-bold text-white mb-3">
                  {country.title}
                </h3>

                <div className="space-y-3">

                  {country.points.map((point, i) => (

                    <div
                      key={i}
                      className="flex items-start gap-3 text-white/95 text-[16px]"
                    >

                      <span className="mt-[2px]">
                        ☑
                      </span>

                      <p>{point}</p>

                    </div>

                  ))}

                  <button className="mt-4 text-white font-semibold text-[18px] transition-all duration-300 group-hover:translate-x-1">

                    Enquire Now →

                  </button>

                </div>



              </div>

            </div>

          ))}

          {/* ================= EXTRA CARD ================= */}
          <div className="bg-white border-2 border-[#ff3131] rounded-[34px] p-8 flex flex-col justify-between">

            <div>

              <div className="
                  w-[68px]
                  h-[68px]
                  rounded-full
                  bg-[#ffe9e9]
                  flex
                  items-center
                  justify-center
                ">

                <Image
                  src="/home/country.svg"
                  alt="Country Icon"
                  width={34}
                  height={34}
                  className="object-contain"
                />

              </div>

              <h3 className="mt-4 text-[20px] leading-[1.2] font-bold text-[#1d1d1d]">

                More Countries Coming Soon

              </h3>

              <p className="mt-2 text-[14px] leading-[1.6] text-[#666]">

                Looking for something else? Ask our experts about Australia and Canada or any other Country as an options tailored for your profile.

              </p>

            </div>

            <button className="mt-10 text-[#ff3131] font-semibold text-[18px] hover:translate-x-1 transition-all duration-300">

              Enquire Now →

            </button>

          </div>

        </div>

      </div>

    </section>
  );
}