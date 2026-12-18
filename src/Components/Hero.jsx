import React from "react";
import { NavLink } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import img01 from "../../public/shop.jpeg";

const Hero = () => {
  return (
    <section className="relative min-h-[calc(100vh-82px)] overflow-hidden bg-[#0a0908] text-white">

      {/* ================= BACKGROUND ================= */}

      <div className="absolute inset-0">

        {/* Soft Gold Glow */}
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-[#d4af37]/10 rounded-full blur-[130px]"></div>

        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-[#d4af37]/10 rounded-full blur-[130px]"></div>

        {/* Background Lines */}
        <div className="absolute inset-0 opacity-[0.04]">
          <div className="absolute left-[15%] top-0 h-full w-px bg-white"></div>
          <div className="absolute left-[50%] top-0 h-full w-px bg-white"></div>
          <div className="absolute left-[85%] top-0 h-full w-px bg-white"></div>
        </div>

      </div>


      {/* ================= CONTENT ================= */}

      <div className="relative z-10 max-w-[1400px] mx-auto min-h-[calc(100vh-82px)] px-6 sm:px-10 lg:px-16">

        <div className="min-h-[calc(100vh-82px)] grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-16">

          {/* ================= LEFT SIDE ================= */}

          <div className="max-w-3xl py-16 lg:py-20">

            {/* Small Heading */}
            <div className="flex items-center gap-3 mb-7">

              <span className="w-10 h-px bg-[#d4af37]"></span>

              <span className="text-[#d4af37] text-[10px] sm:text-xs uppercase tracking-[0.35em]">
                Luxury Fragrance Collection
              </span>

            </div>


            {/* Main Heading */}
            <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[75px] xl:text-[88px] leading-[0.95] tracking-tight">

              Your Scent.
              <br />

              <span className="text-[#d4af37] italic">
                Your Story.
              </span>

            </h1>


            {/* Description */}
            <p className="mt-7 max-w-xl text-sm sm:text-base md:text-lg leading-7 sm:leading-8 text-white/50">
              Discover a world of unforgettable fragrances crafted for those
              who believe that every scent tells a story. Find the fragrance
              that becomes uniquely yours.
            </p>


            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-4 mt-9">

              {/* SHOP NOW */}
              <NavLink
                to="/product"
                className="group inline-flex items-center gap-4 bg-[#d4af37] text-black px-7 sm:px-9 py-3.5 sm:py-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] hover:bg-[#e4c45a] transition-all duration-300"
              >

                <span>Shop Now</span>

                <FaArrowRight
                  size={12}
                  className="group-hover:translate-x-1 transition-transform duration-300"
                />

              </NavLink>


              {/* DISCOVER */}
              <NavLink
                to="/product"
                className="inline-flex items-center px-7 sm:px-9 py-3.5 sm:py-4 border border-white/15 text-xs sm:text-sm uppercase tracking-[0.15em] text-white/70 hover:text-[#d4af37] hover:border-[#d4af37]/50 transition-all duration-300"
              >
                Explore Collection
              </NavLink>

            </div>


            {/* Small Brand Details */}
            <div className="flex flex-wrap items-center gap-7 sm:gap-10 mt-12 pt-7 border-t border-white/[0.08]">

              <div>
                <p className="font-serif text-xl text-[#d4af37]">
                  Premium
                </p>

                <p className="text-[10px] uppercase tracking-widest text-white/35 mt-1">
                  Fragrances
                </p>
              </div>


              <div className="w-px h-8 bg-white/10"></div>


              <div>
                <p className="font-serif text-xl text-[#d4af37]">
                  Timeless
                </p>

                <p className="text-[10px] uppercase tracking-widest text-white/35 mt-1">
                  Elegance
                </p>
              </div>


              <div className="w-px h-8 bg-white/10 hidden sm:block"></div>


              <div>
                <p className="font-serif text-xl text-[#d4af37]">
                  Unforgettable
                </p>

                <p className="text-[10px] uppercase tracking-widest text-white/35 mt-1">
                  Scents
                </p>
              </div>

            </div>

          </div>


          {/* ================= RIGHT SIDE IMAGE ================= */}

          <div className="relative flex justify-center lg:justify-end items-center py-10 lg:py-0">

            {/* Gold Glow Behind Image */}
            <div className="absolute w-[280px] h-[280px] sm:w-[380px] sm:h-[380px] lg:w-[480px] lg:h-[480px] rounded-full bg-[#d4af37]/10 blur-[100px]"></div>


            {/* Image Container */}
            <div className="relative w-full max-w-[400px] sm:max-w-[450px] lg:max-w-[500px]">

              {/* Outer Decorative Frame */}
              <div className="absolute -inset-3 border border-[#d4af37]/20"></div>

              <div className="absolute -inset-6 border border-white/[0.04]"></div>


              {/* Image */}
              <img
                src={img01}
                alt="Aroma Palace Perfume Collection"
                className="relative w-full h-[400px] sm:h-[500px] lg:h-[570px] object-cover"
              />


              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10"></div>


              {/* Image Text */}
              <div className="absolute bottom-7 left-7 right-7">

                <p className="text-[9px] uppercase tracking-[0.35em] text-[#d4af37]">
                  AROMA PALACE
                </p>

                <h2 className="font-serif text-2xl sm:text-3xl mt-2">
                  The Art of Fragrance
                </h2>

              </div>

            </div>

          </div>

        </div>

      </div>


      {/* ================= SIDE BRAND MARK ================= */}

      <div className="hidden xl:flex absolute right-12 bottom-12 flex-col items-center gap-4">

        <span className="text-[9px] uppercase tracking-[0.35em] text-white/25 [writing-mode:vertical-rl]">
          AROMA PALACE
        </span>

        <span className="w-px h-16 bg-[#d4af37]/40"></span>

      </div>

    </section>
  );
};

export default Hero;

