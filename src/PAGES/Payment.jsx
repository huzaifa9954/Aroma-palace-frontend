import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
    FaShoppingBag,
    FaMapMarkerAlt,
    FaPhoneAlt,
    FaMoneyBillWave,
    FaArrowRight,
    FaShieldAlt,
} from "react-icons/fa";

import { useCart } from "../stores/CartContexAPI";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

const Payment = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    const { cart, subTotal, fetchCart } = useCart();

    const [address, setaddress] = useState("");
    const [method, setmethod] = useState("");
    const [loading, setloading] = useState(false);

    const { id } = useParams();

    // Fetch Address
    async function fetchAddress() {
        try {
            const response = await fetch(
                 `${import.meta.env.VITE_API_URL}/v1/address/${id}`,
                {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            if (!response.ok) {
                throw new Error("Failed to fetch address");
            }

            const data = await response.json();

            setaddress(data.address);
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        fetchAddress();
    }, [id]);

    // Payment Handler
    const paymentHandler = async () => {
        if (!method) {
            return;
        }

        if (method === "cod") {
            try {
                setloading(true);

                const response = await fetch(
                     `${import.meta.env.VITE_API_URL}/v1/order/new/cod`,
                    {
                        method: "POST",

                        headers: {
                            Authorization: `Bearer ${token}`,
                            "Content-Type": "application/json",
                        },

                        body: JSON.stringify({
                            method: "cod",
                            phone: address.phone,
                            address: address.address,
                        }),
                    }
                );

                const data = await response.json();

                console.log(data);

                if (!response.ok) {
                    throw new Error(
                        data.message || "Order creation failed"
                    );
                }

                await fetchCart();

                navigate("/order");
            } catch (error) {
                console.log(error);
            } finally {
                setloading(false);
            }
        }
    };

    return (
        <>
            <Navbar />

            <main className="min-h-screen bg-[#080808] px-4 py-10 sm:px-6 md:py-14 lg:px-10">

                <div className="mx-auto max-w-7xl">

                    {/* ================= HEADER ================= */}
                    <div className="mb-12 text-center">

                        <p className="text-xs font-medium uppercase tracking-[0.4em] text-[#d4af37]">
                            AROMA PALACE
                        </p>

                        <h1 className="mt-3 font-serif text-4xl font-semibold text-white sm:text-5xl">
                            Complete Your Order
                        </h1>

                        <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-gray-400">
                            Review your selected fragrances, confirm your
                            delivery details and choose your preferred
                            payment method.
                        </p>

                        <div className="mx-auto mt-6 h-px w-16 bg-[#d4af37]"></div>

                    </div>


                    {/* ================= MAIN GRID ================= */}
                    <div className="grid grid-cols-1 gap-7 lg:grid-cols-3">


                        {/* ================= LEFT SIDE ================= */}
                        <div className="lg:col-span-2">

                            <div className="rounded-3xl border border-[#d4af37]/20 bg-[#0d0d0d] p-5 shadow-2xl sm:p-7">


                                {/* ORDER HEADER */}
                                <div className="mb-7 flex items-center justify-between border-b border-white/10 pb-5">

                                    <div className="flex items-center gap-4">

                                        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d4af37]/30 bg-[#111]">
                                            <FaShoppingBag className="text-[#d4af37]" />
                                        </div>

                                        <div>
                                            <p className="text-[10px] uppercase tracking-[0.3em] text-[#d4af37]">
                                                Your Selection
                                            </p>

                                            <h2 className="mt-1 font-serif text-2xl font-semibold text-white">
                                                Your Order
                                            </h2>
                                        </div>

                                    </div>


                                    <span className="rounded-full border border-[#d4af37]/30 bg-[#111] px-3 py-1.5 text-xs font-medium text-[#d4af37]">
                                        {cart.length}{" "}
                                        {cart.length === 1 ? "Item" : "Items"}
                                    </span>

                                </div>


                                {/* PRODUCTS */}
                                <div className="space-y-4">

                                    {cart.length > 0 ? (

                                        cart.map((e) => (

                                            <div
                                                key={e._id}
                                                className="group rounded-2xl border border-white/10 bg-[#111] p-4 transition-all duration-300 hover:border-[#d4af37]/30"
                                            >

                                                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">


                                                    {/* IMAGE */}
                                                    <div className="flex h-28 w-full shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#0a0a0a] sm:h-24 sm:w-24">

                                                        <img
                                                            src={e.product?.image?.url}
                                                            alt={e.product?.title || "Product"}
                                                            className="h-full w-full object-contain p-2 transition duration-500 group-hover:scale-110"
                                                        />

                                                    </div>


                                                    {/* DETAILS */}
                                                    <div className="min-w-0 flex-1">

                                                        <p className="text-[10px] uppercase tracking-[0.2em] text-[#d4af37]">
                                                            {e.product?.brand || "Aroma Palace"}
                                                        </p>

                                                        <h3 className="mt-1 font-serif text-lg font-semibold text-white">
                                                            {e.product?.title || "Product"}
                                                        </h3>


                                                        <div className="mt-2 flex flex-wrap items-center gap-2">

                                                            <span className="text-sm text-gray-400">
                                                                Rs. {e.product?.price || 0}
                                                            </span>

                                                            <span className="text-gray-600">
                                                                ×
                                                            </span>

                                                            <span className="rounded-full border border-white/10 bg-[#0a0a0a] px-3 py-1 text-xs text-gray-400">
                                                                Qty: {e.quantity}
                                                            </span>

                                                        </div>

                                                    </div>


                                                    {/* TOTAL */}
                                                    <div className="border-t border-white/10 pt-3 sm:border-0 sm:pt-0 sm:text-right">

                                                        <p className="text-[10px] uppercase tracking-wider text-gray-500">
                                                            Item Total
                                                        </p>

                                                        <p className="mt-1 font-serif text-lg font-semibold text-[#d4af37]">
                                                            Rs.{" "}
                                                            {(e.product?.price || 0) *
                                                                e.quantity}
                                                        </p>

                                                    </div>

                                                </div>

                                            </div>

                                        ))

                                    ) : (

                                        <div className="py-12 text-center">

                                            <FaShoppingBag className="mx-auto text-3xl text-gray-600" />

                                            <p className="mt-4 text-sm text-gray-500">
                                                Your cart is empty.
                                            </p>

                                            <button
                                                onClick={() => navigate("/product")}
                                                className="mt-5 rounded-full border border-[#d4af37]/50 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#d4af37] transition hover:bg-[#d4af37] hover:text-black"
                                            >
                                                Explore Perfumes
                                            </button>

                                        </div>

                                    )}

                                </div>


                                {/* TOTAL */}
                                <div className="mt-7 border-t border-white/10 pt-6">

                                    <div className="flex items-center justify-between">

                                        <div>
                                            <p className="text-xs uppercase tracking-wider text-gray-500">
                                                Total Amount
                                            </p>

                                            <p className="mt-1 text-xs text-gray-600">
                                                Shipping included
                                            </p>
                                        </div>

                                        <h2 className="font-serif text-2xl font-semibold text-[#d4af37] sm:text-3xl">
                                            Rs. {subTotal}
                                        </h2>

                                    </div>

                                </div>

                            </div>

                        </div>


                        {/* ================= RIGHT SIDE ================= */}
                        <div className="lg:col-span-1">

                            {address && (

                                <div className="sticky top-24 rounded-3xl border border-[#d4af37]/20 bg-[#0d0d0d] p-6 shadow-2xl sm:p-7">


                                    {/* DELIVERY HEADER */}
                                    <div className="flex items-center gap-4">

                                        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d4af37]/30 bg-[#111]">
                                            <FaMapMarkerAlt className="text-[#d4af37]" />
                                        </div>

                                        <div>

                                            <p className="text-[10px] uppercase tracking-[0.3em] text-[#d4af37]">
                                                Delivery
                                            </p>

                                            <h2 className="mt-1 font-serif text-2xl font-semibold text-white">
                                                Delivery Details
                                            </h2>

                                        </div>

                                    </div>


                                    {/* ADDRESS BOX */}
                                    <div className="mt-7 rounded-2xl border border-white/10 bg-[#111] p-5">

                                        <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500">
                                            Delivery Address
                                        </p>

                                        <p className="mt-2 break-words text-sm leading-6 text-gray-300">
                                            {address.address}
                                        </p>


                                        <div className="my-5 h-px bg-white/10"></div>


                                        <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500">
                                            Phone Number
                                        </p>

                                        <div className="mt-2 flex items-center gap-2">

                                            <FaPhoneAlt className="text-xs text-[#d4af37]" />

                                            <p className="text-sm font-medium text-gray-300">
                                                {address.phone}
                                            </p>

                                        </div>

                                    </div>


                                    {/* PAYMENT */}
                                    <div className="mt-7 border-t border-white/10 pt-7">

                                        <p className="text-[10px] uppercase tracking-[0.3em] text-[#d4af37]">
                                            Payment
                                        </p>

                                        <h3 className="mt-1 font-serif text-xl font-semibold text-white">
                                            Payment Method
                                        </h3>


                                        <select
                                            value={method}
                                            onChange={(e) =>
                                                setmethod(e.target.value)
                                            }
                                            className="mt-4 w-full rounded-xl border border-white/10 bg-[#111] px-4 py-3.5 text-sm text-gray-300 outline-none transition-all duration-300 focus:border-[#d4af37]/60 focus:ring-1 focus:ring-[#d4af37]/20"
                                        >

                                            <option
                                                value=""
                                                className="bg-[#111]"
                                            >
                                                Select Payment
                                            </option>

                                            <option
                                                value="cod"
                                                className="bg-[#111]"
                                            >
                                                Cash On Delivery
                                            </option>

                                        </select>


                                        {/* COD */}
                                        {method === "cod" && (

                                            <div className="mt-4 rounded-2xl border border-[#d4af37]/20 bg-[#d4af37]/5 p-4">

                                                <div className="flex items-start gap-3">

                                                    <FaMoneyBillWave className="mt-1 text-[#d4af37]" />

                                                    <div>

                                                        <p className="text-sm font-semibold text-white">
                                                            Cash On Delivery
                                                        </p>

                                                        <p className="mt-1 text-xs leading-5 text-gray-500">
                                                            Pay the total amount when
                                                            your order is delivered.
                                                        </p>

                                                    </div>

                                                </div>

                                            </div>

                                        )}

                                    </div>


                                    {/* BUTTON */}
                                    <button
                                        disabled={
                                            !method ||
                                            !address ||
                                            loading ||
                                            cart.length === 0
                                        }
                                        onClick={paymentHandler}
                                        className="mt-7 flex w-full items-center justify-center gap-3 rounded-full bg-[#d4af37] px-5 py-4 text-sm font-semibold uppercase tracking-wider text-black transition-all duration-300 hover:bg-[#f0d46a] active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-gray-800 disabled:text-gray-600"
                                    >

                                        {loading ? (
                                            "Placing Order..."
                                        ) : (
                                            <>
                                                Place Order
                                                <FaArrowRight className="text-xs" />
                                            </>
                                        )}

                                    </button>


                                    {/* SECURITY */}
                                    <div className="mt-5 flex items-center justify-center gap-2">

                                        <FaShieldAlt className="text-xs text-[#d4af37]" />

                                        <p className="text-[10px] uppercase tracking-wider text-gray-600">
                                            Secure & Safe Checkout
                                        </p>

                                    </div>

                                </div>

                            )}

                        </div>

                    </div>

                </div>

            </main>

            <Footer />
        </>
    );
};

export default Payment;