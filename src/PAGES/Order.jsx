import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import {
    FaBoxOpen,
    FaArrowRight,
    FaShoppingBag,
    FaCheckCircle,
    FaClock,
    FaTimesCircle,
    FaTruck,
    FaCreditCard,
} from "react-icons/fa";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

const Order = () => {
    const token = localStorage.getItem("token");

    const [order, setorder] = useState([]);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await fetch(
                     `${import.meta.env.VITE_API_URL}/v1/order/all`,
                    {
                        method: "GET",
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.message || "Failed to fetch orders"
                    );
                }

                setorder(data.orders || []);
            } catch (error) {
                console.log(error);
                setorder([]);
            }
        };

        fetchOrders();
    }, []);

    // Status Design
    const getStatusStyle = (status) => {
        switch (status?.toLowerCase()) {
            case "pending":
                return {
                    className:
                        "border-yellow-500/30 bg-yellow-500/10 text-yellow-400",
                    icon: <FaClock />,
                };

            case "delivered":
                return {
                    className:
                        "border-green-500/30 bg-green-500/10 text-green-400",
                    icon: <FaCheckCircle />,
                };

            case "cancelled":
                return {
                    className:
                        "border-red-500/30 bg-red-500/10 text-red-400",
                    icon: <FaTimesCircle />,
                };

            case "shipped":
                return {
                    className:
                        "border-blue-500/30 bg-blue-500/10 text-blue-400",
                    icon: <FaTruck />,
                };

            default:
                return {
                    className:
                        "border-[#d4af37]/30 bg-[#d4af37]/10 text-[#d4af37]",
                    icon: <FaBoxOpen />,
                };
        }
    };

    // ================= EMPTY ORDERS =================
    if (order.length === 0) {
        return (
            <>
                <Navbar />

                <main className="flex min-h-[75vh] items-center justify-center bg-[#080808] px-4 py-16">

                    <div className="text-center">

                        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-[#d4af37]/30 bg-[#0d0d0d] shadow-2xl">
                            <FaShoppingBag className="text-3xl text-[#d4af37]" />
                        </div>

                        <p className="mt-7 text-xs font-medium uppercase tracking-[0.4em] text-[#d4af37]">
                            AROMA PALACE
                        </p>

                        <h1 className="mt-3 font-serif text-4xl font-semibold text-white sm:text-5xl">
                            No Orders Yet
                        </h1>

                        <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-gray-500 sm:text-base">
                            You haven't placed any orders yet.
                            Discover your signature fragrance and
                            start your collection.
                        </p>

                        <NavLink
                            to="/product"
                            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#d4af37] px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-black transition-all duration-300 hover:bg-[#f0d46a] active:scale-95"
                        >
                            Shop Now
                            <FaArrowRight className="text-xs" />
                        </NavLink>

                    </div>

                </main>

                <Footer />
            </>
        );
    }

    // ================= ORDERS =================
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
                            Your Orders
                        </h1>

                        <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-gray-500">
                            View your order history, payment details and
                            current order status.
                        </p>

                        <div className="mx-auto mt-6 h-px w-16 bg-[#d4af37]"></div>

                    </div>


                    {/* ================= ORDER GRID ================= */}
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">

                        {order.map((order) => {

                            // Actual quantity count
                            const totalItems =
                                order.items?.reduce(
                                    (total, item) =>
                                        total + (item.quantity || 0),
                                    0
                                ) || 0;

                            const status = getStatusStyle(order.status);

                            return (
                                <div
                                    key={order._id}
                                    className="group overflow-hidden rounded-3xl border border-[#d4af37]/20 bg-[#0d0d0d] shadow-xl transition-all duration-500 hover:-translate-y-2 hover:border-[#d4af37]/50 hover:shadow-[0_20px_50px_rgba(212,175,55,0.10)]"
                                >

                                    {/* ================= CARD HEADER ================= */}
                                    <div className="border-b border-white/10 p-5 sm:p-6">

                                        <div className="flex items-start justify-between gap-4">

                                            <div className="flex min-w-0 items-center gap-3">

                                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#d4af37]/30 bg-[#111]">
                                                    <FaBoxOpen className="text-[#d4af37]" />
                                                </div>

                                                <div className="min-w-0">

                                                    <p className="text-[10px] uppercase tracking-[0.25em] text-gray-500">
                                                        Order ID
                                                    </p>

                                                    <h2 className="mt-1 truncate text-sm font-semibold text-white">
                                                        #{order._id}
                                                    </h2>

                                                </div>

                                            </div>


                                            {/* STATUS */}
                                            <span
                                                className={`flex shrink-0 items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider ${status.className}`}
                                            >
                                                {status.icon}
                                                {order.status || "Pending"}
                                            </span>

                                        </div>

                                    </div>


                                    {/* ================= ORDER DETAILS ================= */}
                                    <div className="p-5 sm:p-6">

                                        <div className="space-y-5">

                                            {/* Items */}
                                            <div className="flex items-center justify-between">

                                                <div className="flex items-center gap-3">

                                                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#111] text-[#d4af37]">
                                                        <FaShoppingBag className="text-sm" />
                                                    </div>

                                                    <span className="text-sm text-gray-500">
                                                        Total Items
                                                    </span>

                                                </div>

                                                <span className="text-sm font-semibold text-white">
                                                    {totalItems}
                                                </span>

                                            </div>


                                            {/* Payment */}
                                            <div className="flex items-center justify-between">

                                                <div className="flex items-center gap-3">

                                                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#111] text-[#d4af37]">
                                                        <FaCreditCard className="text-sm" />
                                                    </div>

                                                    <span className="text-sm text-gray-500">
                                                        Payment
                                                    </span>

                                                </div>

                                                <span className="rounded-full border border-white/10 bg-[#111] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                                                    {order.method || "COD"}
                                                </span>

                                            </div>


                                            {/* Total */}
                                            <div className="border-t border-white/10 pt-5">

                                                <div className="flex items-end justify-between">

                                                    <div>
                                                        <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500">
                                                            Order Total
                                                        </p>

                                                        <p className="mt-1 text-xs text-gray-600">
                                                            Including shipping
                                                        </p>
                                                    </div>

                                                    <p className="font-serif text-2xl font-semibold text-[#d4af37]">
                                                        Rs. {order.subTotal || 0}
                                                    </p>

                                                </div>

                                            </div>


                                            {/* Date */}
                                            <div className="rounded-xl border border-white/10 bg-[#111] p-4">

                                                <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500">
                                                    Order Placed
                                                </p>

                                                <p className="mt-1 text-sm font-medium text-gray-300">
                                                    {order.createdAt
                                                        ? new Date(
                                                              order.createdAt
                                                          ).toLocaleString()
                                                        : "N/A"}
                                                </p>

                                            </div>

                                        </div>

                                    </div>


                                    {/* ================= BUTTON ================= */}
                                    <div className="border-t border-white/10 bg-[#0a0a0a] p-4">

                                        <NavLink
                                            to={`/order/${order._id}`}
                                            className="group/button flex w-full items-center justify-center gap-3 rounded-full border border-[#d4af37]/50 px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#d4af37] transition-all duration-300 hover:bg-[#d4af37] hover:text-black"
                                        >
                                            View Order Details

                                            <FaArrowRight className="text-[10px] transition-transform duration-300 group-hover/button:translate-x-1" />
                                        </NavLink>

                                    </div>

                                </div>
                            );
                        })}

                    </div>

                </div>

            </main>

            <Footer />
        </>
    );
};

export default Order;