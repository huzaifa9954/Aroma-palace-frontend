import React, { useState } from "react";
import { NavLink } from "react-router-dom";

import {
  FaShoppingBag,
  FaBars,
  FaTimes,
  FaSignInAlt,
  FaUserPlus,
  FaSignOutAlt,
} from "react-icons/fa";

import { useAuth } from "../stores/UserContex";
import { useCart } from "../stores/CartContexAPI";

const Navbar = () => {
  const { totalItem } = useCart();

  // Authentication state
  const { isLogined, role } = useAuth();

  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const desktopLink = ({ isActive }) =>
    `group relative flex items-center gap-2 
    text-[11px] xl:text-[12px] font-light uppercase tracking-[0.3em] 
    transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] 
    after:absolute after:left-0 after:-bottom-2 
    after:h-[1px] 
    after:bg-gradient-to-r after:from-transparent after:via-[#d4af37] after:to-transparent 
    after:transition-all after:duration-700 after:ease-[cubic-bezier(0.4,0,0.2,1)] 
    ${
      isActive
        ? "text-[#d4af37] after:w-full"
        : "text-stone-400 hover:text-[#f5e7a3] after:w-0 hover:after:w-full"
    }`;

  return (
    <nav
      className="sticky top-0 z-50 w-full 
      bg-[#080808]/95 
      backdrop-blur-2xl 
      text-white 
      border-b border-[#d4af37]/20 
      shadow-[0_10px_50px_rgba(0,0,0,0.8)] 
      overflow-hidden"
    >

      {/* ================= AMBIENT GOLD HALO ================= */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        <div
          className="absolute -top-32 left-1/2 -translate-x-1/2 
          w-[900px] h-[300px] rounded-full 
          bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.15),transparent_70%)] 
          blur-2xl"
        ></div>

        {/* Tiny sparkles */}
        <div className="absolute top-2 left-[15%] w-1 h-1 rounded-full bg-[#d4af37]/40"></div>

        <div className="absolute top-6 left-[35%] w-[3px] h-[3px] rounded-full bg-[#d4af37]/30"></div>

        <div className="absolute top-3 right-[28%] w-1 h-1 rounded-full bg-[#d4af37]/40"></div>

        <div className="absolute top-8 right-[10%] w-[2px] h-[2px] rounded-full bg-[#d4af37]/50"></div>

      </div>


      {/* ================= TOP GOLD LINE ================= */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] 
        bg-gradient-to-r from-transparent via-[#d4af37]/60 to-transparent"
      ></div>


      {/* ================= CORNER ACCENTS ================= */}
      <div
        className="pointer-events-none absolute top-3 left-3 w-6 h-6 
        border-t border-l border-[#d4af37]/40"
      ></div>

      <div
        className="pointer-events-none absolute top-3 right-3 w-6 h-6 
        border-t border-r border-[#d4af37]/40"
      ></div>


      {/* ================= NAVBAR ================= */}
      <div className="relative max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-10">

        <div className="h-[86px] flex items-center justify-between">


          {/* ================= LOGO ================= */}
          <NavLink
            to="/"
            onClick={closeMenu}
            className="group flex items-center gap-3 sm:gap-4 shrink-0"
          >

            {/* AP Monogram */}
            <div
              className="relative w-[48px] h-[48px] sm:w-[52px] sm:h-[52px] 
              flex items-center justify-center"
            >

              {/* Outer rotating ring */}
              <div
                className="absolute inset-0 rounded-full 
                border border-dashed border-[#d4af37]/40 
                animate-[spin_20s_linear_infinite]"
              ></div>

              {/* Inner circle */}
              <div
                className="absolute inset-[3px] rounded-full 
                border border-[#d4af37]/70 
                bg-gradient-to-br from-[#d4af37]/15 via-transparent to-[#d4af37]/5 
                shadow-[0_0_25px_rgba(212,175,55,0.25),inset_0_0_15px_rgba(212,175,55,0.1)] 
                transition-all duration-700 
                group-hover:shadow-[0_0_40px_rgba(212,175,55,0.6),inset_0_0_20px_rgba(212,175,55,0.2)] 
                group-hover:border-[#f5e7a3]"
              ></div>

              {/* AP Text */}
              <span
                className="relative font-serif text-[15px] sm:text-[17px] tracking-wider 
                bg-gradient-to-br from-[#f5e7a3] via-[#d4af37] to-[#b8860b] 
                bg-clip-text text-transparent 
                transition-transform duration-700 
                group-hover:scale-110"
              >
                AP
              </span>

            </div>


            {/* Brand Name */}
            <div className="flex flex-col justify-center">

              <h1
                className="relative font-serif text-[17px] sm:text-[20px] md:text-[22px] 
                font-medium tracking-[0.24em] 
                bg-gradient-to-r from-[#f5e7a3] via-[#d4af37] to-[#b8860b] 
                bg-clip-text text-transparent 
                leading-none 
                transition-all duration-700 
                group-hover:tracking-[0.3em] 
                overflow-hidden"
              >
                AROMA PALACE

                {/* Shimmer */}
                <span
                  className="pointer-events-none absolute inset-0 
                  bg-gradient-to-r from-transparent via-white/60 to-transparent 
                  -translate-x-full 
                  group-hover:translate-x-full 
                  transition-transform duration-1000"
                ></span>

              </h1>


              <div className="mt-2 flex items-center gap-2">

                <span className="h-[1px] w-4 bg-[#d4af37]/60"></span>

                <span
                  className="text-[7px] sm:text-[8px] uppercase 
                  tracking-[0.45em] text-stone-500 font-light"
                >
                  Your Scent, Your Story
                </span>

                <span className="h-[1px] w-4 bg-[#d4af37]/60"></span>

              </div>

            </div>

          </NavLink>


          {/* ================= CENTER NAVIGATION ================= */}
          <div className="hidden lg:flex items-center gap-10 xl:gap-14 ml-10">

            <NavLink to="/" className={desktopLink}>
              <span className="text-[8px] text-[#d4af37]/50 font-serif italic">
                01
              </span>
              Home
            </NavLink>

            <NavLink to="/product" className={desktopLink}>
              <span className="text-[8px] text-[#d4af37]/50 font-serif italic">
                02
              </span>
              Products
            </NavLink>

            <NavLink to="/order" className={desktopLink}>
              <span className="text-[8px] text-[#d4af37]/50 font-serif italic">
                03
              </span>
              Orders
            </NavLink>

            {/* ================= ADMIN ================= */}
            {/* Show ONLY for admin */}
            {isLogined && role === "admin" && (
              <NavLink to="/admin" className={desktopLink}>
                <span className="text-[8px] text-[#d4af37]/50 font-serif italic">
                  04
                </span>
                DashBoard
              </NavLink>
            )}

          </div>


          {/* ================= RIGHT SIDE ================= */}
          <div className="hidden lg:flex items-center gap-1">


            {/* ================= LOGIN + REGISTER ================= */}
            {/* Show only when user is NOT logged in */}

            {!isLogined && (
              <>

                {/* Login */}
                <NavLink
                  to="/login"
                  className="relative px-4 py-2 
                  text-[11px] uppercase tracking-[0.25em] font-light 
                  text-stone-400 hover:text-[#f5e7a3] 
                  transition-all duration-500 
                  group"
                >
                  Login

                  <span
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 
                    h-[1px] w-0 bg-[#d4af37] 
                    transition-all duration-500 
                    group-hover:w-2/3"
                  ></span>

                </NavLink>


                {/* Dot separator */}
                <span className="text-[#d4af37]/40 text-lg">
                  ·
                </span>


                {/* Register */}
                <NavLink
                  to="/registration"
                  className="relative px-4 py-2 
                  text-[11px] uppercase tracking-[0.25em] font-light 
                  text-stone-400 hover:text-[#f5e7a3] 
                  transition-all duration-500 
                  group"
                >
                  Register

                  <span
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 
                    h-[1px] w-0 bg-[#d4af37] 
                    transition-all duration-500 
                    group-hover:w-2/3"
                  ></span>

                </NavLink>

              </>
            )}


            {/* ================= ORNATE DIVIDER ================= */}
            <div className="flex items-center gap-2 mx-3">

              <span className="h-[1px] w-3 bg-gradient-to-r from-transparent to-[#d4af37]/50"></span>

              <span className="w-1 h-1 rounded-full bg-[#d4af37]/70"></span>

              <span className="h-[1px] w-3 bg-gradient-to-l from-transparent to-[#d4af37]/50"></span>

            </div>


            {/* ================= CART ================= */}
            <NavLink
              to="/cart"
              className="group relative flex items-center justify-center 
              w-10 h-10 rounded-full 
              text-stone-300 hover:text-[#d4af37] 
              transition-all duration-500"
            >

              {/* Hover ring */}
              <span
                className="absolute inset-0 rounded-full 
                border border-transparent 
                group-hover:border-[#d4af37]/40 
                group-hover:scale-110 
                transition-all duration-500"
              ></span>


              <FaShoppingBag
                size={16}
                className="relative transition-transform duration-500 group-hover:scale-110"
              />


              {/* Cart Badge */}
              <span
                className="absolute top-[2px] right-[1px] 
                min-w-[17px] h-[17px] px-1 rounded-full 
                bg-gradient-to-br from-[#f5e7a3] via-[#d4af37] to-[#b8860b] 
                text-black text-[9px] font-bold 
                flex items-center justify-center 
                shadow-[0_0_12px_rgba(212,175,55,0.8)] 
                ring-2 ring-[#080808] 
                transition-transform duration-500 
                group-hover:scale-110"
              >
                {totalItem}

                {/* Pulse */}
                <span
                  className="absolute inset-0 rounded-full 
                  bg-[#d4af37]/60 
                  animate-ping"
                ></span>

              </span>

            </NavLink>


            {/* ================= LOGOUT ================= */}
            {/* Show only when user IS logged in */}

            {isLogined && (
              <NavLink to="/logout">

                <button
                  className="group relative flex items-center gap-2 ml-2 
                  px-4 py-2 rounded-full 
                  text-[11px] uppercase tracking-[0.25em] font-light 
                  text-stone-400 
                  border border-transparent 
                  hover:text-red-300 
                  hover:border-red-400/30 
                  hover:bg-red-500/[0.04] 
                  transition-all duration-500"
                >

                  <FaSignOutAlt
                    size={12}
                    className="transition-transform duration-500 group-hover:-translate-x-0.5"
                  />

                  Logout

                </button>

              </NavLink>
            )}

          </div>


          {/* ================= MOBILE BUTTON ================= */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="group lg:hidden relative flex items-center justify-center 
            w-11 h-11 rounded-full 
            text-[#d4af37] 
            border border-[#d4af37]/30 
            hover:bg-[#d4af37]/10 
            hover:border-[#d4af37]/70 
            transition-all duration-500"
          >

            {/* Pulse ring */}
            <span
              className="absolute inset-0 rounded-full 
              border border-[#d4af37]/20 
              group-hover:animate-ping"
            ></span>

            {menuOpen ? (
              <FaTimes size={17} />
            ) : (
              <FaBars size={17} />
            )}

          </button>

        </div>

      </div>


      {/* ================= MOBILE MENU ================= */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${
          menuOpen
            ? "max-h-[700px] opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >

        <div
          className="relative border-t border-[#d4af37]/20 
          bg-gradient-to-b from-[#0b0b0b] via-[#0a0a0a] to-[#080808] 
          px-6 py-7 
          shadow-[inset_0_30px_60px_rgba(0,0,0,0.6)]"
        >

          {/* Gold halo */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">

            <div
              className="absolute -top-20 left-1/2 -translate-x-1/2 
              w-[400px] h-[150px] rounded-full 
              bg-[#d4af37]/[0.05] blur-3xl"
            ></div>

          </div>


          {/* Navigation */}
          <div className="relative flex flex-col">


            {/* Home */}
            <NavLink
              to="/"
              onClick={closeMenu}
              className={({ isActive }) =>
                `group flex items-center gap-4 py-4 
                text-[12px] uppercase tracking-[0.28em] font-light 
                border-b border-white/[0.05] transition-all duration-500 ${
                  isActive
                    ? "text-[#d4af37] pl-3 border-l-2 border-l-[#d4af37]"
                    : "text-stone-400 hover:text-[#f5e7a3] hover:pl-3"
                }`
              }
            >
              <span className="text-[9px] text-[#d4af37]/50 font-serif italic">
                01
              </span>

              Home

            </NavLink>


            {/* Products */}
            <NavLink
              to="/product"
              onClick={closeMenu}
              className={({ isActive }) =>
                `group flex items-center gap-4 py-4 
                text-[12px] uppercase tracking-[0.28em] font-light 
                border-b border-white/[0.05] transition-all duration-500 ${
                  isActive
                    ? "text-[#d4af37] pl-3 border-l-2 border-l-[#d4af37]"
                    : "text-stone-400 hover:text-[#f5e7a3] hover:pl-3"
                }`
              }
            >
              <span className="text-[9px] text-[#d4af37]/50 font-serif italic">
                02
              </span>

              Products

            </NavLink>


            {/* Orders */}
            <NavLink
              to="/order"
              onClick={closeMenu}
              className={({ isActive }) =>
                `group flex items-center gap-4 py-4 
                text-[12px] uppercase tracking-[0.28em] font-light 
                border-b border-white/[0.05] transition-all duration-500 ${
                  isActive
                    ? "text-[#d4af37] pl-3 border-l-2 border-l-[#d4af37]"
                    : "text-stone-400 hover:text-[#f5e7a3] hover:pl-3"
                }`
              }
            >
              <span className="text-[9px] text-[#d4af37]/50 font-serif italic">
                03
              </span>

              Orders

            </NavLink>


            {/* ================= MOBILE ADMIN ================= */}
            {/* Show ONLY for admin */}

            {isLogined && role === "admin" && (
              <NavLink
                to="/admin"
                onClick={closeMenu}
                className={({ isActive }) =>
                  `group flex items-center gap-4 py-4 
                  text-[12px] uppercase tracking-[0.28em] font-light 
                  border-b border-white/[0.05] transition-all duration-500 ${
                    isActive
                      ? "text-[#d4af37] pl-3 border-l-2 border-l-[#d4af37]"
                      : "text-stone-400 hover:text-[#f5e7a3] hover:pl-3"
                  }`
                }
              >
                <span className="text-[9px] text-[#d4af37]/50 font-serif italic">
                  04
                </span>

                DashBoard

              </NavLink>
            )}


            {/* Cart */}
            <NavLink
              to="/cart"
              onClick={closeMenu}
              className="group flex items-center justify-between 
              py-4 text-[12px] uppercase tracking-[0.28em] font-light 
              border-b border-white/[0.05] 
              text-stone-400 hover:text-[#f5e7a3] 
              hover:pl-3 
              transition-all duration-500"
            >

              <span className="flex items-center gap-4">

                <span className="text-[9px] text-[#d4af37]/50 font-serif italic">
                  {role === "admin" ? "05" : "04"}
                </span>

                Cart

              </span>


              <span
                className="min-w-[19px] h-[19px] px-1 rounded-full 
                bg-gradient-to-br from-[#f5e7a3] to-[#b8860b] 
                text-black text-[9px] font-bold 
                flex items-center justify-center 
                shadow-[0_0_12px_rgba(212,175,55,0.7)]"
              >
                {totalItem}
              </span>

            </NavLink>

          </div>


          {/* ================= ACCOUNT ================= */}
          <div
            className="relative flex flex-col pt-5 mt-4 
            border-t border-[#d4af37]/10"
          >


            {/* ================= MOBILE LOGIN + REGISTER ================= */}
            {/* Only when NOT logged in */}

            {!isLogined && (
              <>

                {/* Login */}
                <NavLink
                  to="/login"
                  onClick={closeMenu}
                  className="group flex items-center gap-3 py-3 
                  text-[12px] uppercase tracking-[0.24em] font-light 
                  text-stone-400 hover:text-[#d4af37] 
                  transition-all duration-300"
                >

                  <FaSignInAlt
                    size={13}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />

                  Login

                </NavLink>


                {/* Registration */}
                <NavLink
                  to="/registration"
                  onClick={closeMenu}
                  className="group flex items-center gap-3 py-3 
                  text-[12px] uppercase tracking-[0.24em] font-light 
                  text-stone-400 hover:text-[#d4af37] 
                  transition-all duration-300"
                >

                  <FaUserPlus
                    size={13}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />

                  Registration

                </NavLink>

              </>
            )}


            {/* ================= MOBILE LOGOUT ================= */}
            {/* Only when logged in */}

            {isLogined && (
              <NavLink
                to="/logout"
                onClick={closeMenu}
                className="group flex items-center gap-3 py-3 
                text-[12px] uppercase tracking-[0.24em] font-light 
                text-stone-400 hover:text-red-300 
                transition-all duration-300"
              >

                <FaSignOutAlt
                  size={13}
                  className="transition-transform duration-300 group-hover:-translate-x-1"
                />

                Logout

              </NavLink>
            )}

          </div>

        </div>

      </div>

    </nav>
  );
};

export default Navbar;
