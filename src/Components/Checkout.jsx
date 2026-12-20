import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import {
    FaMapMarkerAlt,
    FaTrash,
    FaPlus,
    FaPhoneAlt,
    FaArrowRight,
} from "react-icons/fa";
import toast from "react-hot-toast";

import Navbar from "./Navbar";
import Footer from "./Footer";

const Checkout = () => {
    const token = localStorage.getItem("token");

    const [address, setaddress] = useState([]);

    const [data, setdata] = useState({
        address: "",
        phone: "",
    });

    // Fetch Addresses
    async function fetchAddress() {
        try {
            const response = await fetch(
                 `${import.meta.env.VITE_API_URL}/v1/address/all`,
                {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const result = await response.json();

            if (!response.ok) {
                toast.error(result.message || "Unable to fetch addresses");
                return;
            }

            setaddress(result.allAddress || []);
        } catch (error) {
            console.log(error);
            toast.error("Something went wrong");
        }
    }

    useEffect(() => {
        fetchAddress();
    }, []);

    // Input Change
    const handleChange = (e) => {
        setdata({
            ...data,
            [e.target.name]: e.target.value,
        });
    };

    // Add Address
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!data.address.trim()) {
            toast.error("Please enter your address");
            return;
        }

        if (!data.phone.trim()) {
            toast.error("Please enter your phone number");
            return;
        }

        try {
            const response = await fetch(
                 `${import.meta.env.VITE_API_URL}/v1/address/add`,
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(data),
                }
            );

            const responseData = await response.json();

            if (!response.ok) {
                toast.error(
                    responseData.message || "Unable to add address"
                );
                return;
            }

            setdata({
                address: "",
                phone: "",
            });

            await fetchAddress();

            toast.success(
                responseData.message || "Address added successfully"
            );
        } catch (error) {
            console.log(error);
            toast.error("Something went wrong");
        }
    };

    // Delete Address
    async function deleteAddress(id) {
        try {
            const response = await fetch(
                 `${import.meta.env.VITE_API_URL}/v1/address/${id}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const result = await response.json();

            if (!response.ok) {
                toast.error(
                    result.message || "Unable to delete address"
                );
                return;
            }

            await fetchAddress();

            toast.success(
                result.message || "Address deleted successfully"
            );
        } catch (error) {
            console.log(error);
            toast.error("Something went wrong");
        }
    }

    const deletehandler = (id) => {
        deleteAddress(id);
    };

    return (
        <>
            <Navbar />

            <main className="min-h-screen bg-[#080808] px-4 py-10 sm:px-6 md:py-14 lg:px-10">

                <div className="mx-auto max-w-7xl">

                    {/* HEADER */}
                    <div className="mb-12 text-center">

                        <p className="text-xs font-medium uppercase tracking-[0.35em] text-[#d4af37]">
                            AROMA PALACE
                        </p>

                        <h1 className="mt-3 font-serif text-4xl font-semibold text-white sm:text-5xl">
                            Checkout
                        </h1>

                        <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-gray-400">
                            Select your delivery address or add a new
                            address for your fragrance order.
                        </p>

                        <div className="mx-auto mt-6 h-px w-16 bg-[#d4af37]"></div>

                    </div>


                    {/* SAVED ADDRESSES */}
                    <section className="mb-14">

                        <div className="mb-6 flex items-center justify-between">

                            <div>
                                <p className="text-xs uppercase tracking-[0.3em] text-[#d4af37]">
                                    Delivery
                                </p>

                                <h2 className="mt-1 font-serif text-2xl font-semibold text-white sm:text-3xl">
                                    Your Addresses
                                </h2>
                            </div>

                            <div className="hidden h-11 w-11 items-center justify-center rounded-full border border-[#d4af37]/30 bg-[#111] sm:flex">
                                <FaMapMarkerAlt className="text-[#d4af37]" />
                            </div>

                        </div>


                        {address && address.length > 0 ? (

                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">

                                {address.map((e) => (

                                    <div
                                        key={e._id}
                                        className="group rounded-2xl border border-white/10 bg-[#0d0d0d] p-5 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#d4af37]/40 hover:shadow-[0_15px_40px_rgba(212,175,55,0.08)] sm:p-6"
                                    >

                                        {/* CARD HEADER */}
                                        <div className="flex items-start justify-between">

                                            <div className="flex items-center gap-3">

                                                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d4af37]/30 bg-[#111]">
                                                    <FaMapMarkerAlt className="text-[#d4af37]" />
                                                </div>

                                                <div>
                                                    <h3 className="font-serif text-base font-semibold text-white">
                                                        Delivery Address
                                                    </h3>

                                                    <p className="mt-1 text-[10px] uppercase tracking-wider text-gray-500">
                                                        Saved Address
                                                    </p>
                                                </div>

                                            </div>


                                            {/* DELETE */}
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    deletehandler(e._id)
                                                }
                                                className="flex h-9 w-9 items-center justify-center rounded-full border border-red-500/20 bg-red-500/5 text-red-400 transition-all duration-300 hover:border-red-500/50 hover:bg-red-500 hover:text-white"
                                                title="Delete Address"
                                            >
                                                <FaTrash className="text-xs" />
                                            </button>

                                        </div>


                                        {/* ADDRESS DETAILS */}
                                        <div className="mt-6 space-y-5">

                                            <div>
                                                <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.2em] text-gray-500">
                                                    Address
                                                </p>

                                                <p className="text-sm leading-6 text-gray-300">
                                                    {e.address}
                                                </p>
                                            </div>


                                            <div>
                                                <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.2em] text-gray-500">
                                                    Phone
                                                </p>

                                                <div className="flex items-center gap-2">
                                                    <FaPhoneAlt className="text-xs text-[#d4af37]" />

                                                    <p className="text-sm font-medium text-gray-300">
                                                        {e.phone}
                                                    </p>
                                                </div>
                                            </div>

                                        </div>


                                        {/* USE ADDRESS */}
                                        <NavLink to={`/payment/${e._id}`}>
                                            <button
                                                type="button"
                                                className="mt-7 flex w-full items-center justify-center gap-3 rounded-full border border-[#d4af37]/50 bg-[#d4af37] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-black transition-all duration-300 hover:bg-transparent hover:text-[#d4af37]"
                                            >
                                                Use This Address
                                                <FaArrowRight className="text-[10px]" />
                                            </button>
                                        </NavLink>

                                    </div>

                                ))}

                            </div>

                        ) : (

                            /* EMPTY ADDRESS */
                            <div className="rounded-3xl border border-dashed border-[#d4af37]/20 bg-[#0d0d0d] px-5 py-14 text-center">

                                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-[#d4af37]/30 bg-[#111]">
                                    <FaMapMarkerAlt className="text-2xl text-[#d4af37]" />
                                </div>

                                <h3 className="mt-6 font-serif text-2xl font-semibold text-white">
                                    No Address Found
                                </h3>

                                <p className="mt-2 text-sm text-gray-500">
                                    Add your delivery address below to continue.
                                </p>

                            </div>

                        )}

                    </section>


                    {/* ADD ADDRESS */}
                    <section className="flex justify-center">

                        <div className="w-full max-w-2xl rounded-3xl border border-[#d4af37]/20 bg-[#0d0d0d] p-6 shadow-2xl sm:p-8 md:p-10">

                            {/* FORM HEADER */}
                            <div className="mb-8 text-center">

                                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#d4af37]/30 bg-[#111]">
                                    <FaPlus className="text-xl text-[#d4af37]" />
                                </div>

                                <p className="mt-5 text-xs uppercase tracking-[0.3em] text-[#d4af37]">
                                    Delivery Details
                                </p>

                                <h2 className="mt-2 font-serif text-3xl font-semibold text-white">
                                    Add New Address
                                </h2>

                                <p className="mt-2 text-sm text-gray-500">
                                    Enter your complete delivery information.
                                </p>

                            </div>


                            <form onSubmit={handleSubmit}>

                                {/* ADDRESS */}
                                <div className="mb-6">

                                    <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-gray-400">
                                        Delivery Address
                                    </label>

                                    <textarea
                                        name="address"
                                        value={data.address}
                                        onChange={handleChange}
                                        placeholder="Enter your complete address"
                                        rows="4"
                                        className="w-full resize-none rounded-xl border border-white/10 bg-[#111] px-4 py-3.5 text-sm text-white outline-none transition-all duration-300 placeholder:text-gray-600 focus:border-[#d4af37]/60 focus:ring-1 focus:ring-[#d4af37]/30"
                                    ></textarea>

                                </div>


                                {/* PHONE */}
                                <div className="mb-7">

                                    <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-gray-400">
                                        Phone Number
                                    </label>

                                    <div className="relative">

                                        <FaPhoneAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-xs text-[#d4af37]" />

                                        <input
                                            type="tel"
                                            name="phone"
                                            value={data.phone}
                                            onChange={handleChange}
                                            placeholder="Enter your phone number"
                                            className="w-full rounded-xl border border-white/10 bg-[#111] py-3.5 pl-11 pr-4 text-sm text-white outline-none transition-all duration-300 placeholder:text-gray-600 focus:border-[#d4af37]/60 focus:ring-1 focus:ring-[#d4af37]/30"
                                        />

                                    </div>

                                </div>


                                {/* SUBMIT */}
                                <button
                                    type="submit"
                                    className="flex w-full items-center justify-center gap-3 rounded-full bg-[#d4af37] px-6 py-4 text-sm font-semibold uppercase tracking-wider text-black shadow-lg transition-all duration-300 hover:bg-[#f0d46a] active:scale-[0.98]"
                                >
                                    <FaPlus className="text-xs" />
                                    Add Address
                                </button>

                            </form>

                        </div>

                    </section>

                </div>

            </main>

            <Footer />
        </>
    );
};

export default Checkout;