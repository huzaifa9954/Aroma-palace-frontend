import React from "react";
import { NavLink } from "react-router-dom";

import {
  FaWhatsapp,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaInstagram,
  FaFacebookF,
  FaShoppingBag,
  FaArrowUp,
} from "react-icons/fa";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative bg-[#080808] text-white
      border-t border-[#d4af37]/20
      overflow-hidden">

      {/* ===== AMBIENT GOLD HALO ===== */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2
          w-[1000px] h-[400px] rounded-full
          bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.10),transparent_70%)]
          blur-3xl"></div>

        {/* floating gold particles */}
        <div className="absolute top-[15%] left-[8%] w-1 h-1 rounded-full bg-[#d4af37]/40"></div>
        <div className="absolute top-[35%] right-[12%] w-[2px] h-[2px] rounded-full bg-[#d4af37]/30"></div>
        <div className="absolute bottom-[20%] left-[20%] w-[3px] h-[3px] rounded-full bg-[#d4af37]/25"></div>
        <div className="absolute top-[60%] right-[30%] w-1 h-1 rounded-full bg-[#d4af37]/40"></div>
      </div>

      {/* ===== TOP GOLD LINE ===== */}
      <div className="absolute top-0 left-0 right-0 h-[2px]
        bg-gradient-to-r from-transparent via-[#d4af37]/60 to-transparent"></div>

      {/* ===== TOP CORNER ACCENTS ===== */}
      <div className="pointer-events-none absolute top-4 left-4 w-8 h-8
        border-t border-l border-[#d4af37]/30"></div>
      <div className="pointer-events-none absolute top-4 right-4 w-8 h-8
        border-t border-r border-[#d4af37]/30"></div>


      {/* ================= TOP FOOTER ================= */}
      <div className="relative max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-10">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 py-16 lg:py-20">

          {/* ================= BRAND ================= */}
          <div className="lg:pr-10">

            <div className="group flex items-center gap-4 mb-6">

              {/* AP LOGO with rotating ring */}
              <div className="relative w-[54px] h-[54px] flex items-center justify-center">

                {/* Outer rotating dashed ring */}
                <div className="absolute inset-0 rounded-full
                  border border-dashed border-[#d4af37]/40
                  animate-[spin_25s_linear_infinite]"></div>

                {/* Inner circle */}
                <div className="absolute inset-[3px] rounded-full
                  border border-[#d4af37]/70
                  bg-gradient-to-br from-[#d4af37]/15 via-transparent to-[#d4af37]/5
                  shadow-[0_0_25px_rgba(212,175,55,0.25),inset_0_0_15px_rgba(212,175,55,0.1)]
                  transition-all duration-700
                  group-hover:shadow-[0_0_40px_rgba(212,175,55,0.55)]
                  group-hover:border-[#f5e7a3]"></div>

                {/* AP Text */}
                <span className="relative font-serif text-[17px] tracking-wider
                  bg-gradient-to-br from-[#f5e7a3] via-[#d4af37] to-[#b8860b]
                  bg-clip-text text-transparent
                  transition-transform duration-700
                  group-hover:scale-110">
                  AP
                </span>
              </div>

              <div>
                <h2 className="font-serif text-xl sm:text-2xl tracking-[0.22em]
                  bg-gradient-to-r from-[#f5e7a3] via-[#d4af37] to-[#b8860b]
                  bg-clip-text text-transparent
                  transition-all duration-700
                  group-hover:tracking-[0.26em]">
                  AROMA PALACE
                </h2>

                <div className="mt-2 flex items-center gap-2">
                  <span className="h-[1px] w-3 bg-[#d4af37]/60"></span>
                  <p className="text-[8px] uppercase tracking-[0.4em] text-stone-500 font-light">
                    Your Scent, Your Story
                  </p>
                </div>
              </div>

            </div>

            <p className="text-sm leading-7 text-stone-400/80 max-w-sm font-light">
              Discover fragrances that match your personality and tell your
              unique story. Premium scents, timeless elegance and a fragrance
              experience you will remember.
            </p>

            {/* SOCIAL ICONS */}
            <div className="flex items-center gap-3 mt-7">

              <a
                href="#"
                className="group relative w-10 h-10 rounded-full
                  border border-white/[0.08]
                  bg-white/[0.02]
                  backdrop-blur-sm
                  flex items-center justify-center
                  text-stone-400
                  hover:text-[#f5e7a3]
                  hover:border-[#d4af37]/60
                  hover:bg-[#d4af37]/[0.06]
                  hover:shadow-[0_0_20px_rgba(212,175,55,0.35)]
                  hover:-translate-y-1
                  transition-all duration-500"
              >
                <FaInstagram size={14} className="transition-transform duration-500 group-hover:scale-110" />
              </a>

              <a
                href="#"
                className="group relative w-10 h-10 rounded-full
                  border border-white/[0.08]
                  bg-white/[0.02]
                  backdrop-blur-sm
                  flex items-center justify-center
                  text-stone-400
                  hover:text-[#f5e7a3]
                  hover:border-[#d4af37]/60
                  hover:bg-[#d4af37]/[0.06]
                  hover:shadow-[0_0_20px_rgba(212,175,55,0.35)]
                  hover:-translate-y-1
                  transition-all duration-500"
              >
                <FaFacebookF size={13} className="transition-transform duration-500 group-hover:scale-110" />
              </a>

              <a
                href="https://wa.me/923479508909"
                target="_blank"
                rel="noreferrer"
                className="group relative w-10 h-10 rounded-full
                  border border-white/[0.08]
                  bg-white/[0.02]
                  backdrop-blur-sm
                  flex items-center justify-center
                  text-stone-400
                  hover:text-[#f5e7a3]
                  hover:border-[#d4af37]/60
                  hover:bg-[#d4af37]/[0.06]
                  hover:shadow-[0_0_20px_rgba(212,175,55,0.35)]
                  hover:-translate-y-1
                  transition-all duration-500"
              >
                <FaWhatsapp size={15} className="transition-transform duration-500 group-hover:scale-110" />
              </a>

            </div>

          </div>


          {/* ================= QUICK LINKS ================= */}
          <div>

            {/* Heading with gold accent */}
            <div className="mb-7">
              <h3 className="text-[#d4af37] text-[13px] font-light uppercase tracking-[0.3em]
                mb-3">
                Quick Links
              </h3>
              <div className="flex items-center gap-2">
                <span className="h-[1px] w-8 bg-gradient-to-r from-[#d4af37] to-transparent"></span>
                <span className="w-1 h-1 rounded-full bg-[#d4af37]/70"></span>
              </div>
            </div>

            <div className="flex flex-col gap-4">

              <NavLink
                to="/"
                className="group flex items-center gap-2
                  text-[13px] text-stone-400 font-light tracking-wide
                  hover:text-[#f5e7a3]
                  transition-all duration-500"
              >
                <span className="w-0 h-[1px] bg-[#d4af37]
                  transition-all duration-500
                  group-hover:w-4"></span>
                <span className="transition-transform duration-500 group-hover:translate-x-1">
                  Home
                </span>
              </NavLink>

              <NavLink
                to="/product"
                className="group flex items-center gap-2
                  text-[13px] text-stone-400 font-light tracking-wide
                  hover:text-[#f5e7a3]
                  transition-all duration-500"
              >
                <span className="w-0 h-[1px] bg-[#d4af37]
                  transition-all duration-500
                  group-hover:w-4"></span>
                <span className="transition-transform duration-500 group-hover:translate-x-1">
                  Products
                </span>
              </NavLink>

              <NavLink
                to="/cart"
                className="group flex items-center gap-2
                  text-[13px] text-stone-400 font-light tracking-wide
                  hover:text-[#f5e7a3]
                  transition-all duration-500"
              >
                <span className="w-0 h-[1px] bg-[#d4af37]
                  transition-all duration-500
                  group-hover:w-4"></span>
                <span className="transition-transform duration-500 group-hover:translate-x-1">
                  Shopping Cart
                </span>
              </NavLink>

              <NavLink
                to="/orders"
                className="group flex items-center gap-2
                  text-[13px] text-stone-400 font-light tracking-wide
                  hover:text-[#f5e7a3]
                  transition-all duration-500"
              >
                <span className="w-0 h-[1px] bg-[#d4af37]
                  transition-all duration-500
                  group-hover:w-4"></span>
                <span className="transition-transform duration-500 group-hover:translate-x-1">
                  My Orders
                </span>
              </NavLink>

              <NavLink
                to="/login"
                className="group flex items-center gap-2
                  text-[13px] text-stone-400 font-light tracking-wide
                  hover:text-[#f5e7a3]
                  transition-all duration-500"
              >
                <span className="w-0 h-[1px] bg-[#d4af37]
                  transition-all duration-500
                  group-hover:w-4"></span>
                <span className="transition-transform duration-500 group-hover:translate-x-1">
                  Login
                </span>
              </NavLink>

            </div>

          </div>


          {/* ================= CUSTOMER SERVICE ================= */}
          <div>

            <div className="mb-7">
              <h3 className="text-[#d4af37] text-[13px] font-light uppercase tracking-[0.3em]
                mb-3">
                Customer Care
              </h3>
              <div className="flex items-center gap-2">
                <span className="h-[1px] w-8 bg-gradient-to-r from-[#d4af37] to-transparent"></span>
                <span className="w-1 h-1 rounded-full bg-[#d4af37]/70"></span>
              </div>
            </div>

            <div className="flex flex-col gap-5">

              <p className="text-[13px] text-stone-400/90 leading-6 font-light">
                Need help with your order or fragrance selection?
              </p>

              {/* WhatsApp */}
              <a
                href="https://wa.me/923479508909"
                target="_blank"
                rel="noreferrer"
                className="group flex items-start gap-3 p-3 rounded-lg
                  border border-transparent
                  hover:border-[#d4af37]/20
                  hover:bg-[#d4af37]/[0.03]
                  transition-all duration-500"
              >
                <div className="relative flex items-center justify-center
                  w-9 h-9 rounded-full shrink-0
                  border border-[#d4af37]/30
                  bg-[#d4af37]/[0.05]
                  group-hover:border-[#d4af37]/70
                  group-hover:shadow-[0_0_15px_rgba(212,175,55,0.35)]
                  transition-all duration-500">
                  <FaWhatsapp className="text-[#d4af37]" size={14} />
                </div>

                <div>
                  <p className="text-[10px] text-stone-500 uppercase tracking-[0.25em] mb-1">
                    WhatsApp
                  </p>
                  <p className="text-[13px] text-stone-300 font-light
                    group-hover:text-[#f5e7a3] transition-colors duration-300">
                    0347 9508909
                  </p>
                </div>
              </a>

              {/* Call */}
              <a
                href="tel:03479508909"
                className="group flex items-start gap-3 p-3 rounded-lg
                  border border-transparent
                  hover:border-[#d4af37]/20
                  hover:bg-[#d4af37]/[0.03]
                  transition-all duration-500"
              >
                <div className="relative flex items-center justify-center
                  w-9 h-9 rounded-full shrink-0
                  border border-[#d4af37]/30
                  bg-[#d4af37]/[0.05]
                  group-hover:border-[#d4af37]/70
                  group-hover:shadow-[0_0_15px_rgba(212,175,55,0.35)]
                  transition-all duration-500">
                  <FaPhoneAlt className="text-[#d4af37]" size={12} />
                </div>

                <div>
                  <p className="text-[10px] text-stone-500 uppercase tracking-[0.25em] mb-1">
                    Call Us
                  </p>
                  <p className="text-[13px] text-stone-300 font-light
                    group-hover:text-[#f5e7a3] transition-colors duration-300">
                    0347 9508909
                  </p>
                </div>
              </a>

            </div>

          </div>


          {/* ================= LOCATION ================= */}
          <div>

            <div className="mb-7">
              <h3 className="text-[#d4af37] text-[13px] font-light uppercase tracking-[0.3em]
                mb-3">
                Visit Our Store
              </h3>
              <div className="flex items-center gap-2">
                <span className="h-[1px] w-8 bg-gradient-to-r from-[#d4af37] to-transparent"></span>
                <span className="w-1 h-1 rounded-full bg-[#d4af37]/70"></span>
              </div>
            </div>

            <div className="flex items-start gap-3">

              <div className="relative flex items-center justify-center
                w-9 h-9 rounded-full shrink-0
                border border-[#d4af37]/30
                bg-[#d4af37]/[0.05]">
                <FaMapMarkerAlt className="text-[#d4af37]" size={14} />
              </div>

              <p className="text-[13px] leading-7 text-stone-400 font-light">
                Swat Center,
                <br />
                Near Khyber CNG,
                <br />
                Qambar City Center,
                <br />
                Swat, Pakistan
              </p>

            </div>

            {/* MAP BUTTON */}
            <a
              href="https://www.google.com/maps/search/?api=1&query=Swat+Center+Near+Khyber+CNG+Qambar+Swat"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 mt-6
                px-5 py-2.5 rounded-full
                text-[11px] uppercase tracking-[0.25em] font-light
                text-[#d4af37]
                border border-[#d4af37]/40
                hover:bg-[#d4af37] hover:text-black
                hover:shadow-[0_0_25px_rgba(212,175,55,0.5)]
                transition-all duration-500"
            >
              <FaMapMarkerAlt size={11} className="transition-transform duration-500 group-hover:scale-110" />
              Get Directions
              <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
            </a>

          </div>

        </div>


        {/* ================= ORNATE DIVIDER ================= */}
        <div className="relative flex items-center justify-center gap-3">
          <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#d4af37]/25 to-[#d4af37]/40"></span>
          <span className="w-1.5 h-1.5 rotate-45 border border-[#d4af37]/60 bg-[#d4af37]/10"></span>
          <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#d4af37]/25 to-[#d4af37]/40"></span>
        </div>


        {/* ================= BOTTOM FOOTER ================= */}
        <div className="min-h-[85px] py-6 flex flex-col sm:flex-row items-center justify-between gap-4">

          <p className="text-[11px] text-stone-500 tracking-wider text-center sm:text-left font-light">
            © {new Date().getFullYear()}{" "}
            <span className="text-[#d4af37]/80">AROMA PALACE</span>. All Rights Reserved.
          </p>


          <div className="flex items-center gap-2 text-[11px] text-stone-500">

            <NavLink
              to="/privacy"
              className="relative tracking-wider font-light
                hover:text-[#d4af37]
                transition-colors duration-500
                group"
            >
              Privacy Policy
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#d4af37]
                transition-all duration-500 group-hover:w-full"></span>
            </NavLink>

            <span className="text-[#d4af37]/40">·</span>

            <NavLink
              to="/terms"
              className="relative tracking-wider font-light
                hover:text-[#d4af37]
                transition-colors duration-500
                group"
            >
              Terms & Conditions
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#d4af37]
                transition-all duration-500 group-hover:w-full"></span>
            </NavLink>

          </div>


          {/* BACK TO TOP */}
          <button
            onClick={scrollToTop}
            className="group relative w-11 h-11 rounded-full
              border border-[#d4af37]/40
              bg-[#d4af37]/[0.04]
              flex items-center justify-center
              text-[#d4af37]
              hover:bg-[#d4af37] hover:text-black
              hover:border-[#d4af37]
              hover:shadow-[0_0_30px_rgba(212,175,55,0.6)]
              hover:-translate-y-1
              transition-all duration-500"
            title="Back to top"
          >
            {/* pulse ring */}
            <span className="absolute inset-0 rounded-full
              border border-[#d4af37]/30
              group-hover:animate-ping"></span>

            <FaArrowUp size={13} className="relative transition-transform duration-500 group-hover:-translate-y-0.5" />
          </button>

        </div>

      </div>

    </footer>
  );
};

export default Footer;