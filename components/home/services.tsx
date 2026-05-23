// components/home/services.tsx

import Image from "next/image";

const services = [
  {
    title: "German Language Mastery (A1 to C2)",
    description:
      "Speak fluent German like a native in just months. Expert trainers, small batches, flexible online/offline timings. Perfect foundation for your dream university in Germany.",
    image: "/home/service-1.png",
  },
  {
    title: "Crack TOEFL & IELTS in 30 Days",
    description:
      "Intensive coaching with personalised strategy, daily practice tests and proven techniques. Score the band you need for Germany, UK, USA or New Zealand admissions.",
    image: "/home/service-2.png",
  },
  {
    title: "Study Abroad in 5 Countries",
    description:
      "Germany (public unis almost free), UK, USA, New Zealand & more. Profile evaluation, university shortlisting, Uni-Assist, APS, visa & pre-departure support — 100% hand-holding.",
    image: "/home/service-3.png",
  },
  {
    title: "End-to-End Career Guidance",
    description:
      "SOP/LOR writing, scholarship applications, blocked account setup, part-time job guidance, post-arrival mentoring & tax advice in Germany. Your success is our mission.",
    image: "/home/service-4.png",
  },
];

export default function Services() {
  return (
    <section className="bg-[#f7f7f7] py-14">

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* ================= HEADING ================= */}
        <div className="mb-8">

          <h2 className="text-[30px] lg:text-[40px] leading-[1.1] font-bold text-[#1d1d1d]">

            Your Complete Journey
            <br />

            <span className="text-[#ff3131]">
              Starts Here
            </span>

          </h2>

          <p className="mt-5 text-[18px] lg:text-[18px] text-[#807E85]">
            Four powerful services. One trusted partner.
          </p>

        </div>

        {/* ================= CARDS ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {services.map((service, index) => (

            <div
              key={index}
              className="
                  group
                  rounded-[28px]
                  p-5
                  border
                  border-[#e7e7e7]
                  transition-all
                  duration-300
                  hover:bg-white
                  hover:-translate-y-2
                  hover:shadow-[0_20px_60px_rgba(0,0,0,0.08)]
                  "
                >

              {/* ================= IMAGE ================= */}
              <div className="relative w-full h-[260px] rounded-[24px] overflow-hidden">

                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

              </div>

              {/* ================= CONTENT ================= */}
              <div className="pt-7">

                <h3 className="text-[24px] leading-[1.2] font-bold text-[#1189B9]">
                  {service.title}
                </h3>

                <p className="mt-5 text-[16px] leading-[1.6] text-[#807E85]">
                  {service.description}
                </p>

                <button className="mt-7 text-[#1089c9] font-semibold text-[17px] transition-all duration-300 group-hover:translate-x-1">
                  Enquire Now →
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}