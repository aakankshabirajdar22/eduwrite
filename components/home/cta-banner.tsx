// components/home/cta-banner.tsx

import Image from "next/image";

export default function CTABanner() {
  return (
    <section className="bg-[#f7f7f7] py-28 overflow-hidden">

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* ================= CONTAINER ================= */}
        <div className="
          relative
          bg-[#1089c9]
          rounded-[40px]
          overflow-hidden
          min-h-[420px]
          px-10
          lg:px-16
          flex
          items-center
        ">

          {/* ================= LEFT CONTENT ================= */}
          <div className="relative z-20 max-w-[520px]">

            {/* Heading */}
            <h2 className="
              text-[48px]
              lg:text-[72px]
              leading-[1.1]
              font-bold
              text-white
            ">

              Start Your Dream
              <br />

              Journey with{" "}

              <span className="relative inline-block">

                Eduwrite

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

            {/* Subtitle */}
            <p className="
              mt-8
              text-[20px]
              text-white/85
              leading-[1.8]
            ">

              Language • Coaching • Germany, UK, USA, NZ & More

            </p>

            {/* ================= BUTTONS ================= */}
            <div className="mt-12 flex flex-wrap items-center gap-5">

              {/* CTA Button */}
              <button className="
                group
                relative
                overflow-hidden
                h-[68px]
                px-10
                rounded-full
                border
                border-white
                text-white
                text-[18px]
                font-semibold
                transition-all
                duration-300
                hover:text-[#1089c9]
              ">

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

                  Contact Us →

                </span>

              </button>

              {/* Social Icons */}
              <div className="flex items-center gap-4">

                {["f", "◎", "◉"].map((icon, index) => (

                  <button
                    key={index}
                    className="
                      w-[54px]
                      h-[54px]
                      rounded-full
                      bg-white/20
                      backdrop-blur-sm
                      flex
                      items-center
                      justify-center
                      text-white
                      text-[22px]
                      border
                      border-white/20
                      transition-all
                      duration-300
                      hover:bg-white
                      hover:text-[#1089c9]
                      hover:-translate-y-1
                    "
                  >

                    {icon}

                  </button>

                ))}

              </div>

            </div>

          </div>

          {/* ================= RIGHT IMAGE ================= */}
          <div className="
            absolute
            right-0
            bottom-0
            h-full
            w-full
            lg:w-[55%]
            z-10
          ">

            <div className="
              relative
              w-full
              h-full
            ">

              <Image
                src="/home/cta-student.png"
                alt="Student"
                fill
                className="object-contain object-bottom"
              />

            </div>

          </div>

          {/* ================= DOTTED DECORATIONS ================= */}

          {/* Left Red Dots */}
          <div className="
            absolute
            left-[-10px]
            bottom-[-10px]
            grid
            grid-cols-3
            gap-3
            z-0
          ">

            {[...Array(12)].map((_, i) => (
              <div
                key={i}
                className="
                  w-[8px]
                  h-[8px]
                  rotate-45
                  bg-[#ff3131]
                "
              ></div>
            ))}

          </div>

          {/* Right Blue Dots */}
          <div className="
            absolute
            right-[20px]
            top-[20px]
            grid
            grid-cols-3
            gap-3
            z-0
          ">

            {[...Array(12)].map((_, i) => (
              <div
                key={i}
                className="
                  w-[8px]
                  h-[8px]
                  rotate-45
                  bg-[#8ed6ff]
                "
              ></div>
            ))}

          </div>

          {/* Airplane Path */}
          <div className="
            absolute
            top-[80px]
            right-[260px]
            w-[240px]
            h-[240px]
            border
            border-dashed
            border-white/40
            rounded-full
            z-0
          "></div>

          <div className="
            absolute
            bottom-[40px]
            right-[120px]
            w-[180px]
            h-[180px]
            border
            border-dashed
            border-white/30
            rounded-full
            z-0
          "></div>

        </div>

      </div>

    </section>
  );
}