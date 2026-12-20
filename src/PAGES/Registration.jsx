import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import toast from "react-hot-toast";
import {
  FaUser,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaLock,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../stores/UserContex";

const Registration = () => {
  const { storeTokenLSF } = useAuth()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    phone: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch( `${import.meta.env.VITE_API_URL}/v1/registration`, {
      method: "POST",
      headers: {
        "Content-type": "application/json"
      },
      body: JSON.stringify(formData)
    })
    const res_data = await response.json()
    if (response.ok) {

      storeTokenLSF(res_data.token)
      setFormData({
        name: "",
        address: "",
        phone: "",
        email: "",
        password: "",
      })

      // Success toast
      toast.success(res_data.message);
      navigate('/login')
    } else {

      // Backend ka error message
      toast.error(res_data.message);
    }

  };

  return (
    <section className="min-h-[calc(100vh-82px)] bg-[#0a0908] text-white flex items-center justify-center px-5 py-12 relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute -top-40 -left-40 w-[450px] h-[450px] rounded-full bg-[#d4af37]/10 blur-[130px]"></div>

      <div className="absolute -bottom-40 -right-40 w-[450px] h-[450px] rounded-full bg-[#d4af37]/10 blur-[130px]"></div>

      {/* Registration Box */}
      <div className="relative z-10 w-full max-w-[520px]">

        {/* Heading */}
        <div className="text-center mb-9">
          <div className="mx-auto w-14 h-14 rounded-full border border-[#d4af37]/70 flex items-center justify-center mb-5">
            <span className="font-serif text-[#d4af37] text-lg tracking-wider">
              AP
            </span>
          </div>

          <p className="text-[#d4af37] text-[10px] uppercase tracking-[0.35em] mb-3">
            AROMA PALACE
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl">
            Create Your Account
          </h1>

          <p className="text-white/40 text-sm mt-3">
            Join us and discover your perfect fragrance.
          </p>
        </div>

        {/* Form Card */}
        <div className="border border-white/[0.10] bg-white/[0.02] backdrop-blur-sm p-6 sm:p-9">

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Name */}
            <div>
              <label className="block text-[11px] uppercase tracking-[0.15em] text-white/50 mb-2">
                Full Name
              </label>

              <div className="relative">
                <FaUser
                  size={13}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#d4af37]/70"
                />

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full bg-white/[0.04] border border-white/[0.10] px-11 py-3.5 text-sm text-white placeholder:text-white/25 outline-none focus:border-[#d4af37]/60 transition"
                  required
                />
              </div>
            </div>

            {/* Address */}
            <div>
              <label className="block text-[11px] uppercase tracking-[0.15em] text-white/50 mb-2">
                Address
              </label>

              <div className="relative">
                <FaMapMarkerAlt
                  size={13}
                  className="absolute left-4 top-4 text-[#d4af37]/70"
                />

                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter your address"
                  rows="3"
                  className="w-full resize-none bg-white/[0.04] border border-white/[0.10] px-11 py-3.5 text-sm text-white placeholder:text-white/25 outline-none focus:border-[#d4af37]/60 transition"
                  required
                ></textarea>
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block text-[11px] uppercase tracking-[0.15em] text-white/50 mb-2">
                Phone
              </label>

              <div className="relative">
                <FaPhone
                  size={12}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#d4af37]/70"
                />

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="03XX XXXXXXX"
                  className="w-full bg-white/[0.04] border border-white/[0.10] px-11 py-3.5 text-sm text-white placeholder:text-white/25 outline-none focus:border-[#d4af37]/60 transition"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-[11px] uppercase tracking-[0.15em] text-white/50 mb-2">
                Email
              </label>

              <div className="relative">
                <FaEnvelope
                  size={13}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#d4af37]/70"
                />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full bg-white/[0.04] border border-white/[0.10] px-11 py-3.5 text-sm text-white placeholder:text-white/25 outline-none focus:border-[#d4af37]/60 transition"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-[11px] uppercase tracking-[0.15em] text-white/50 mb-2">
                Password
              </label>

              <div className="relative">
                <FaLock
                  size={13}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#d4af37]/70"
                />

                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  className="w-full bg-white/[0.04] border border-white/[0.10] px-11 py-3.5 text-sm text-white placeholder:text-white/25 outline-none focus:border-[#d4af37]/60 transition"
                  required
                />
              </div>
            </div>

            {/* Register Button */}
            <button
              type="submit"
              className="w-full mt-3 bg-[#d4af37] text-black py-4 text-xs font-bold uppercase tracking-[0.18em] hover:bg-[#e4c45a] transition-all duration-300"
            >
              Create Account
            </button>
          </form>

          {/* Login */}
          <div className="mt-7 pt-6 border-t border-white/[0.08] text-center">
            <p className="text-sm text-white/40">
              Already have an account?{" "}
              <NavLink
                to="/login"
                className="text-[#d4af37] hover:text-[#e4c45a] transition"
              >
                Login
              </NavLink>
            </p>
          </div>
        </div>

        {/* Bottom Text */}
        <p className="text-center text-[9px] uppercase tracking-[0.3em] text-white/20 mt-7">
          Your Scent, Your Story
        </p>
      </div>
    </section>
  );
};

export default Registration;

