// components/home/testimonials.tsx

import Image from "next/image";

const testimonials = [
  {
    name: "Hannah Schmitt",
    role: "Student/Job/Lorem Ipsum",
    image: "/home/testimonial-1.png",
    review:
      "My experience at Eduwrite is very good. The knowledge given by mam is very helpful to me & very interactive. They solve all the doubt related to the topic. It is a great experience.",
  },
  {
    name: "Hannah Schmitt",
    role: "Student/Job/Lorem Ipsum",
    image: "/home/testimonial-2.png",
    review:
      "I not just learned German better but also I enjoyed every session as it was an experience learning German in EDUWRITE. All German seekers I personally advice you to join Eduwrite.",
  },
  {
    name: "Hannah Schmitt",
    role: "Student/Job/Lorem Ipsum",
    image: "/home/testimonial-3.png",
    review:
      "Good teaching skills, teaching experience is more, notes given in class are more than sufficient for the preparation of exam, good speaking and listening practice is taken.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-[#f7f7f7] py-28 overflow-hidden">

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* ================= HEADING ================= */}
        <div className="text-center mb-24">

          <h2 className="text-[46px] lg:text-[64px] leading-[1.1] font-bold text-[#1d1d1d]">

            Our{" "}

            <span className="text-[#ff1e2d] relative inline-block">

              Testimonials

              {/* Underline */}
              <span className="
                absolute
                left-0
                bottom-[-10px]
                w-full
                h-[4px]
                bg-[#FFD84D]
                rounded-full
                rotate-[-2deg]
              "></span>

            </span>

          </h2>

        </div>

        {/* ================= CARDS ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {testimonials.map((testimonial, index) => (

            <div
              key={index}
              className="
                relative
                group
                bg-transparent
                border
                border-[#e3e3e3]
                rounded-[32px]
                px-8
                pt-20
                pb-12
                text-center
                transition-all
                duration-300
                hover:bg-white
                hover:-translate-y-2
                hover:shadow-[0_20px_60px_rgba(0,0,0,0.08)]
              "
            >

              {/* ================= IMAGE ================= */}
              <div className="
                absolute
                left-1/2
                top-[-40px]
                -translate-x-1/2
              ">

                <div className="
                  relative
                  w-[92px]
                  h-[92px]
                  rounded-full
                  overflow-hidden
                  border-[5px]
                  border-white
                  shadow-lg
                ">

                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="
                      object-cover
                      transition-transform
                      duration-500
                      group-hover:scale-110
                    "
                  />

                </div>

              </div>

              {/* ================= NAME ================= */}
              <h3 className="text-[34px] font-bold text-[#333]">

                {testimonial.name}

              </h3>

              {/* ================= ROLE ================= */}
              <p className="mt-2 text-[18px] text-[#666]">

                {testimonial.role}

              </p>

              {/* ================= REVIEW ================= */}
              <p className="
                mt-8
                text-[18px]
                leading-[1.9]
                text-[#444]
              ">

                {testimonial.review}

              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}