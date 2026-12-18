import React from "react";
import { NavLink } from "react-router-dom";

const ErrorPage = () => {
  return (
    <div className="min-h-screen bg-[#080808] flex items-center justify-center px-4">
      
      <div className="text-center">

        {/* 404 */}
        <h1 className="font-serif text-[120px] sm:text-[160px] font-bold leading-none text-[#d4af37]">
          404
        </h1>

        {/* Heading */}
        <h2 className="mt-4 font-serif text-3xl sm:text-4xl font-semibold text-white">
          Page Not Found
        </h2>

        {/* Description */}
        <p className="mx-auto mt-4 max-w-md text-gray-400">
          Oops! The page you are looking for doesn't exist or the URL may be incorrect.
        </p>

        {/* Home Button */}
        <NavLink
          to="/"
          className="mt-8 inline-block rounded-full border border-[#d4af37] bg-[#d4af37] px-8 py-3 text-sm font-semibold uppercase tracking-wider text-black transition-all duration-300 hover:bg-transparent hover:text-[#d4af37]"
        >
          Back to Home
        </NavLink>

      </div>
    </div>
  );
};

export default ErrorPage;

