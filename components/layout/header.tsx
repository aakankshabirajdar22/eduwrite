// components/layout/header.tsx

import Image from "next/image";
import Link from "next/link";

const navItems = [
  "Home",
  "About Us",
  "Programs",
  "Services",
  "Success Stories",
];

export default function Header() {
  return (
    <header className="w-full bg-white border-b border-[#ececec] sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-[92px] flex items-center justify-between">

        {/* ================= LOGO ================= */}
        <Link href="/" className="flex items-center">

          <Image
            src="/logo.png"
            alt="Eduwrite Logo"
            width={220}
            height={70}
            priority
            className="object-contain"
          />

        </Link>

        {/* ================= NAVIGATION ================= */}
        <nav className="hidden lg:flex items-center gap-12">

          {navItems.map((item, index) => (

            <Link
              key={item}
              href="#"
              className={`
                relative
                text-[15px]
                font-semibold
                transition-all
                duration-300
                ${
                  index === 0
                    ? "text-[#1d1d1d]"
                    : "text-[#777] hover:text-[#ff3131]"
                }
              `}
            >

              {item}

              {/* Hover Underline */}
              <span className="
                absolute
                left-0
                -bottom-2
                w-0
                h-[2px]
                bg-[#ff3131]
                transition-all
                duration-300
                group-hover:w-full
              "></span>

            </Link>

          ))}

        </nav>

        {/* ================= CTA BUTTON ================= */}
        <button className="
          group
          relative
          overflow-hidden
          bg-[#1089c9]
          text-white
          px-10
          h-[56px]
          rounded-full
          text-[15px]
          font-semibold
          transition-all
          duration-300
          hover:shadow-[0_15px_35px_rgba(16,137,201,0.35)]
        ">

          {/* Hover Layer */}
          <span className="
            absolute
            inset-0
            bg-[#EC1C23]
            translate-y-full
            group-hover:translate-y-0
            transition-transform
            duration-300
          "></span>

          {/* Text */}
          <span className="relative z-10">
            Contact Us
          </span>

        </button>

      </div>

    </header>
  );
}