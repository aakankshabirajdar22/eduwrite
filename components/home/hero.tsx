// components/home/hero.tsx

import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-[#f5f5f5] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 min-h-[720px] grid lg:grid-cols-2 items-center gap-10">

        {/* ================= LEFT CONTENT ================= */}
        <div className="relative z-10 pt-10 lg:pt-0">

          {/* Small Heading */}
          <p className="text-[18px] lg:text-[24px] font-semibold mb-6 text-[#1d1d1d]">
            Dream. Discover.
            <span className="text-[#EC1C23]"> Conquer.</span>
          </p>

          {/* Main Heading */}
          <h1 className="text-[30px] sm:text-[30px] lg:text-[40px] leading-[1.1] font-bold text-[#1f1f2d] max-w-[700px]">
            Get into Your Dream University & Fly High with Eduwrite
          </h1>

          {/* Description */}
          <p className="mt-8 text-[13px] lg:text-[15px] leading-[1.6] text-[#807E85] max-w-[650px]">
            Germany’s top universities, world-class German language
            training & TOEFL/IELTS success — all under one roof in Pune.
            <br />
            15+ years | 15,000+ students | 250+ universities | 99% visa
            success.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-5 mt-12">

            <button className="bg-[#EC1C23] hover:bg-red-600 transition-all duration-300 text-white px-10 h-[62px] rounded-full text-[16px] font-semibold shadow-[0_10px_30px_rgba(255,49,49,0.35)]">
              Explore Programs
            </button>

            <button className="bg-white border border-[#ddd] hover:border-[#1089c9] transition-all duration-300 text-[#222] px-10 h-[62px] rounded-full text-[16px] font-semibold shadow-sm">
              Book Free Consultation
            </button>

          </div>

        </div>


        {/* ================= RIGHT SIDE ================= */}
        <div className="relative h-[720px] hidden lg:flex items-center justify-center">

          {/* Background Circle */}
          <div className="absolute w-[620px] h-[620px] border border-dashed border-[#ff3131] rounded-full opacity-70"></div>

          {/* Main Image */}
          <div className="relative z-10 w-[520px] h-[620px] rounded-[50px] overflow-hidden shadow-2xl">

            <Image
              src="/home/hero-image.png"
              alt="Hero Image"
              fill
              className="object-cover"
              priority
            />

          </div>

          {/* Floating Badge */}
          <div className="absolute top-[120px] left-[20px] w-[78px] h-[78px] rounded-full bg-[#1089c9] flex items-center justify-center shadow-2xl text-white text-3xl z-20">
            ✈
          </div>

          {/* Floating Badge */}
          <div className="absolute bottom-[90px] right-[10px] w-[84px] h-[84px] rounded-full bg-[#ff3131] flex items-center justify-center shadow-2xl text-white text-3xl z-20">
            🎓
          </div>

          {/* Floating Label */}
          <div className="absolute right-[-20px] bottom-[240px] bg-white px-8 py-4 rounded-full shadow-xl z-20">
            <p className="text-[15px] font-semibold text-[#444]">
              📍 Top Institutes
            </p>
          </div>

        </div>

      </div>

      {/* ================= STATS SECTION ================= */}

      <div className="relative z-20 max-w-6xl mx-auto px-6 lg:px-0 mt-10">

        <div className="bg-[#1189B905] rounded-[40px] px-8 lg:px-14 py-10">

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-y-10">

            {/* Item */}
            <div className="text-center border-r border-[#e3d7d7] last:border-r-0">
              <h3 className="text-[38px] font-bold text-[#1089c9]">
                15+
              </h3>

              <p className="mt-3 text-[16px] text-[#444] font-medium">
                Years Excellence
              </p>
            </div>

            {/* Item */}
            <div className="text-center border-r border-[#e3d7d7] last:border-r-0">
              <h3 className="text-[38px] font-bold text-[#1089c9]">
                15,000+
              </h3>

              <p className="mt-3 text-[16px] text-[#444] font-medium">
                Students Taught
              </p>
            </div>

            {/* Item */}
            <div className="text-center border-r border-[#e3d7d7] last:border-r-0">
              <h3 className="text-[38px] font-bold text-[#1089c9]">
                5,000+
              </h3>

              <p className="mt-3 text-[16px] text-[#444] font-medium">
                Successfully Consulted
              </p>
            </div>

            {/* Item */}
            <div className="text-center border-r border-[#e3d7d7] last:border-r-0">
              <h3 className="text-[38px] font-bold text-[#1089c9]">
                250+
              </h3>

              <p className="mt-3 text-[16px] text-[#444] font-medium">
                Universities Shortlisted
              </p>
            </div>

            {/* Item */}
            <div className="text-center">
              <h3 className="text-[38px] font-bold text-[#1089c9]">
                99%
              </h3>

              <p className="mt-3 text-[16px] text-[#444] font-medium">
                Visa Success Rate
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>


  );
}