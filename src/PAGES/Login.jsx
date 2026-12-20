import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import toast from "react-hot-toast";
import {
    FaEnvelope,
    FaLock,
    FaSignInAlt,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../stores/UserContex";
import Navbar from "../Components/Navbar";

const Login = () => {
    const { storeTokenLSF } = useAuth()
    const navigate = useNavigate()
    const [formData, setFormData] = useState({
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

        try {
            const response = await fetch(
                 `${import.meta.env.VITE_API_URL}/v1/login`,
                {
                    method: "POST",
                    headers: {
                        "Content-type": "application/json"
                    },
                    body: JSON.stringify(formData)
                }
            );

            // Backend response ko read karo
            const res_data = await response.json();

            if (response.ok) {

                // Token save
                storeTokenLSF(res_data.token);

                // Form clear
                setFormData({
                    email: "",
                    password: "",
                });

                // Success toast
                toast.success(res_data.message);

                // Home page
                navigate("/");

            } else {

                // Backend ka error message
                toast.error(res_data.message);
            }

        } catch (error) {

            console.log(error);

            toast.error("Something went wrong. Please try again.");
        }
    };



    return (
        <>
        <Navbar/>
        <section className="min-h-[calc(100vh-82px)] bg-[#0a0908] text-white flex items-center justify-center px-5 py-12 relative overflow-hidden">

            {/* Background Glow */}
            <div className="absolute -top-40 -left-40 w-[450px] h-[450px] rounded-full bg-[#d4af37]/10 blur-[130px]"></div>

            <div className="absolute -bottom-40 -right-40 w-[450px] h-[450px] rounded-full bg-[#d4af37]/10 blur-[130px]"></div>

            {/* Login Container */}
            <div className="relative z-10 w-full max-w-[480px]">

                {/* Heading */}
                <div className="text-center mb-9">

                    {/* AP Logo */}
                    <div className="mx-auto w-14 h-14 rounded-full border border-[#d4af37]/70 flex items-center justify-center mb-5">
                        <span className="font-serif text-[#d4af37] text-lg tracking-wider">
                            AP
                        </span>
                    </div>

                    <p className="text-[#d4af37] text-[10px] uppercase tracking-[0.35em] mb-3">
                        AROMA PALACE
                    </p>

                    <h1 className="font-serif text-4xl sm:text-5xl">
                        Welcome Back
                    </h1>

                    <p className="text-white/40 text-sm mt-3">
                        Sign in to continue your fragrance journey.
                    </p>
                </div>

                {/* Login Card */}
                <div className="border border-white/[0.10] bg-white/[0.02] backdrop-blur-sm p-6 sm:p-9">

                    <form onSubmit={handleSubmit} className="space-y-6">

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
                                    className="w-full bg-white/[0.04] border border-white/[0.10] px-11 py-4 text-sm text-white placeholder:text-white/25 outline-none focus:border-[#d4af37]/60 transition"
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
                                    placeholder="Enter your password"
                                    className="w-full bg-white/[0.04] border border-white/[0.10] px-11 py-4 text-sm text-white placeholder:text-white/25 outline-none focus:border-[#d4af37]/60 transition"
                                    required
                                />

                            </div>
                        </div>

                        {/* Login Button */}
                        <button
                            type="submit"
                            className="w-full flex items-center justify-center gap-3 bg-[#d4af37] text-black py-4 text-xs font-bold uppercase tracking-[0.18em] hover:bg-[#e4c45a] transition-all duration-300"
                        >
                            <FaSignInAlt size={13} />
                            Login
                        </button>

                    </form>

                    {/* Registration Link */}
                    <div className="mt-7 pt-6 border-t border-white/[0.08] text-center">

                        <p className="text-sm text-white/40">
                            Don't have an account?{" "}
                            <NavLink
                                to="/registration"
                                className="text-[#d4af37] hover:text-[#e4c45a] transition"
                            >
                                Create Account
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
        </>
    );
};

export default Login;

