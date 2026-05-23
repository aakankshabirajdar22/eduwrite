// components/layout/footer.tsx

import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[#f7f7f7] border-t border-[#e7e7e7]">

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20">

        {/* ================= TOP SECTION ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* ================= LOGO + DESCRIPTION ================= */}
          <div>

            {/* Logo */}
            <Link href="/" className="flex items-center">

              <Image
                src="/logo.png"
                alt="Eduwrite Logo"
                width={180}
                height={60}
                priority
                className="object-contain"
              />

            </Link>

            {/* Description */}
            <p className="
              mt-6
              text-[16px]
              leading-[1.7]
              font-medium
              text-[#7b7b7b]
              max-w-[260px]
            ">

              Get into Your Dream University & Fly High with Eduwrite

            </p>

          </div>

          {/* ================= COMPANY ================= */}
          <div>

            <h3 className="
              text-[22px]
              font-bold
              text-[#1d1d1d]
              mb-6
            ">

              Company

            </h3>

            <div className="flex flex-col gap-4">

              {["About", "Career", "Programs", "Services"].map((item) => (

                <Link
                  key={item}
                  href="#"
                  className="
                    text-[15px]
                    text-[#555]
                    hover:text-[#ff3131]
                    transition-all
                    duration-300
                  "
                >

                  {item}

                </Link>

              ))}

            </div>

          </div>

          {/* ================= CONTACT ================= */}
          <div>

            <h3 className="
              text-[22px]
              font-bold
              text-[#1d1d1d]
              mb-6
            ">

              Contact

            </h3>

            <div className="flex flex-col gap-4">

              <Link
                href="#"
                className="
                  text-[15px]
                  text-[#555]
                  hover:text-[#ff3131]
                  transition-all
                  duration-300
                "
              >

                Why Eduwrite?

              </Link>

              <Link
                href="#"
                className="
                  text-[15px]
                  text-[#555]
                  hover:text-[#ff3131]
                  transition-all
                  duration-300
                "
              >

                FAQ’s

              </Link>

            </div>

          </div>

          {/* ================= ADDRESS ================= */}
          <div>

            <h3 className="
              text-[22px]
              font-bold
              text-[#1d1d1d]
              mb-6
            ">

              Meet Us

            </h3>

            <div className="space-y-4">

              <p className="text-[15px] text-[#555]">
                +91-90967 99597
              </p>

              <p className="text-[15px] text-[#555]">
                +91-86690 33027
              </p>

              <p className="
                text-[15px]
                leading-[1.8]
                text-[#555]
                max-w-[260px]
              ">

                Pushkaraj Society, Telephone Exchange Road,
                Behind PICT College, Dhankawadi, Pune,
                Maharashtra, India – 411043

              </p>

            </div>

          </div>

        </div>

        {/* ================= BOTTOM ================= */}
        <div className="
          border-t
          border-[#e4e4e4]
          mt-14
          pt-6
          text-center
        ">

          <p className="text-[13px] text-[#666]">

            © 2026 INDIPATH LABS | All Rights Reserved | Created by EnovixWeb

          </p>

        </div>

      </div>

    </footer>
  );
}