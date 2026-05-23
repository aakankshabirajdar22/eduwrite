// components/home/recognition.tsx

import Image from "next/image";

const awards = [
  {
    image: "/home/award-1.png",
  },
  {
    image: "/home/award-2.png",
  },
  {
    image: "/home/award-3.png",
  },
  {
    image: "/home/award-4.png",
  },
];

export default function Recognition() {
  return (
    <section className="bg-[#f7f7f7] py-28 overflow-hidden">

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* ================= CONTAINER ================= */}
        <div className="
          bg-[#f5f8fa]
          rounded-[40px]
          py-24
          px-8
          lg:px-16
        ">

          {/* ================= HEADING ================= */}
          <div className="text-center mb-20">

            <h2 className="
              text-[46px]
              lg:text-[64px]
              font-bold
              text-[#1d1d1d]
              relative
              inline-block
            ">

              Recognition

              {/* Red Underline */}
              <span className="
                absolute
                left-1/2
                -translate-x-1/2
                bottom-[-12px]
                w-[160px]
                h-[4px]
                bg-[#ff1e2d]
                rounded-full
                rotate-[-5deg]
              "></span>

            </h2>

          </div>

          {/* ================= AWARDS GRID ================= */}
          <div className="
            grid
            grid-cols-2
            md:grid-cols-4
            gap-8
            lg:gap-12
            items-center
          ">

            {awards.map((award, index) => (

              <div
                key={index}
                className="
                  group
                  bg-white
                  border
                  border-[#e7e7e7]
                  rounded-[26px]
                  h-[230px]
                  flex
                  items-center
                  justify-center
                  p-8
                  transition-all
                  duration-300
                  hover:-translate-y-2
                  hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)]
                "
              >

                <div className="
                  relative
                  w-full
                  h-[100px]
                  transition-transform
                  duration-500
                  group-hover:scale-105
                ">

                  <Image
                    src={award.image}
                    alt="Award"
                    fill
                    className="object-contain"
                  />

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
}