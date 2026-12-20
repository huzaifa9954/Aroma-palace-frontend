import React, { useEffect, useState } from "react";
import { NavLink, useParams } from "react-router-dom";
import {
    FaBoxOpen,
    FaArrowLeft,
    FaPrint,
    FaShoppingBag,
    FaCreditCard,
    FaPhoneAlt,
    FaMapMarkerAlt,
    FaCheckCircle,
    FaClock,
    FaTimesCircle,
    FaTruck,
} from "react-icons/fa";

import Navbar from "../Components/Navbar";


const OrderId = () => {
    const token = localStorage.getItem("token");
    const { id } = useParams();

    const [order, setorder] = useState(null);

    useEffect(() => {
        const fetchorders = async (id) => {
            try {
                const response = await fetch(
                    `${import.meta.env.VITE_API_URL}/v1/order/${id}`,
                    {
                        method: "GET",
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || "Order not found");
                }

                setorder(data.order);
            } catch (error) {
                console.log(error);
                setorder(null);
            }
        };

        fetchorders(id);
    }, [id, token]);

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

    if (!order) {
        return (
            <>
                <Navbar />

                <main className="flex min-h-[75vh] items-center justify-center bg-[#080808] px-4">
                    <div className="text-center">

                        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-[#d4af37]/30 bg-[#0d0d0d] shadow-2xl">
                            <FaShoppingBag className="text-3xl text-[#d4af37]" />
                        </div>

                        <p className="mt-7 text-xs font-medium uppercase tracking-[0.4em] text-[#d4af37]">
                            AROMA PALACE
                        </p>

                        <h1 className="mt-3 font-serif text-4xl font-semibold text-white sm:text-5xl">
                            No Order Found
                        </h1>

                        <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-gray-500">
                            No order was found with this ID. Please check the
                            order details and try again.
                        </p>

                        <NavLink
                            to="/order"
                            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#d4af37] px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-black transition-all duration-300 hover:bg-[#f0d46a] active:scale-95"
                        >
                            <FaArrowLeft className="text-xs" />
                            Back To Orders
                        </NavLink>

                    </div>
                </main>

                
            </>
        );
    }

    const status = getStatusStyle(order.status);

    const totalItems =
        order.items?.reduce(
            (total, item) => total + (item.quantity || 0),
            0
        ) || 0;

    return (
        <>
            <Navbar />

            <main className="min-h-screen bg-[#080808] px-4 py-10 sm:px-6 md:py-14 lg:px-10">

                <div className="mx-auto max-w-6xl">

                    {/* Header */}
                    <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

                        <div>
                            <p className="text-xs font-medium uppercase tracking-[0.4em] text-[#d4af37]">
                                AROMA PALACE
                            </p>

                            <h1 className="mt-3 font-serif text-4xl font-semibold text-white sm:text-5xl">
                                Order Details
                            </h1>

                            <p className="mt-3 text-sm text-gray-500">
                                Complete information about your order
                            </p>
                        </div>

                        <button
                            onClick={() => window.print()}
                            className="inline-flex w-full items-center justify-center gap-3 rounded-full border border-[#d4af37]/40 bg-[#0d0d0d] px-6 py-3 text-sm font-semibold uppercase tracking-wider text-[#d4af37] transition-all duration-300 hover:bg-[#d4af37] hover:text-black sm:w-auto"
                        >
                            <FaPrint />
                            Print Order
                        </button>

                    </div>


                    {/* Order Top Card */}
                    <div className="mb-6 overflow-hidden rounded-3xl border border-[#d4af37]/20 bg-[#0d0d0d] shadow-xl">

                        <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">

                            <div className="flex items-center gap-4">

                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#d4af37]/30 bg-[#111]">
                                    <FaBoxOpen className="text-xl text-[#d4af37]" />
                                </div>

                                <div className="min-w-0">
                                    <p className="text-[10px] uppercase tracking-[0.3em] text-gray-500">
                                        Order ID
                                    </p>

                                    <h2 className="mt-1 truncate text-sm font-semibold text-white sm:text-base">
                                        #{order._id}
                                    </h2>
                                </div>

                            </div>

                            <span
                                className={`flex w-fit items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-wider ${status.className}`}
                            >
                                {status.icon}
                                {order.status || "Pending"}
                            </span>

                        </div>

                    </div>


                    {/* Summary + Shipping */}
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

                        {/* Order Summary */}
                        <div className="rounded-3xl border border-[#d4af37]/20 bg-[#0d0d0d] p-6 shadow-xl sm:p-7">

                            <div className="mb-7 border-b border-white/10 pb-5">

                                <div className="flex items-center gap-3">
                                    <FaShoppingBag className="text-[#d4af37]" />

                                    <h2 className="font-serif text-2xl font-semibold text-white">
                                        Order Summary
                                    </h2>
                                </div>

                                <p className="mt-2 text-sm text-gray-500">
                                    Information about your order
                                </p>

                            </div>


                            <div className="space-y-6">

                                {/* Order ID */}
                                <div className="flex items-center justify-between gap-4">
                                    <span className="text-sm text-gray-500">
                                        Order ID
                                    </span>

                                    <span className="max-w-[220px] truncate text-right text-sm font-semibold text-gray-300">
                                        #{order._id}
                                    </span>
                                </div>


                                {/* Status */}
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-500">
                                        Status
                                    </span>

                                    <span
                                        className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold uppercase tracking-wider ${status.className}`}
                                    >
                                        {status.icon}
                                        {order.status || "Pending"}
                                    </span>
                                </div>


                                {/* Total Items */}
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-500">
                                        Total Items
                                    </span>

                                    <span className="text-sm font-semibold text-white">
                                        {totalItems}
                                    </span>
                                </div>


                                {/* Payment */}
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-500">
                                        Payment
                                    </span>

                                    <span className="rounded-full border border-white/10 bg-[#111] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                                        {order.method || "COD"}
                                    </span>
                                </div>


                                {/* Subtotal */}
                                <div className="border-t border-white/10 pt-6">

                                    <div className="flex items-end justify-between gap-4">

                                        <div>
                                            <p className="text-xs uppercase tracking-[0.2em] text-gray-500">
                                                Order Total
                                            </p>

                                            <p className="mt-1 text-xs text-gray-600">
                                                Including shipping
                                            </p>
                                        </div>

                                        <span className="font-serif text-2xl font-semibold text-[#d4af37]">
                                            Rs. {order.subTotal || 0}
                                        </span>

                                    </div>

                                </div>


                                {/* Paid At */}
                                <div className="flex items-start justify-between gap-5">

                                    <span className="text-sm text-gray-500">
                                        Paid At
                                    </span>

                                    <span className="max-w-[250px] text-right text-sm font-medium text-gray-400">
                                        {order.paidAt
                                            ? new Date(
                                                  order.paidAt
                                              ).toLocaleString()
                                            : "Payment through Cash On Delivery"}
                                    </span>

                                </div>

                            </div>

                        </div>


                        {/* Shipping Details */}
                        <div className="rounded-3xl border border-[#d4af37]/20 bg-[#0d0d0d] p-6 shadow-xl sm:p-7">

                            <div className="mb-7 border-b border-white/10 pb-5">

                                <div className="flex items-center gap-3">
                                    <FaMapMarkerAlt className="text-[#d4af37]" />

                                    <h2 className="font-serif text-2xl font-semibold text-white">
                                        Shipping Details
                                    </h2>
                                </div>

                                <p className="mt-2 text-sm text-gray-500">
                                    Delivery information
                                </p>

                            </div>


                            <div className="space-y-6">

                                {/* Phone */}
                                <div className="rounded-2xl border border-white/10 bg-[#111] p-4">

                                    <div className="flex items-center gap-3">

                                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0b0b0b]">
                                            <FaPhoneAlt className="text-sm text-[#d4af37]" />
                                        </div>

                                        <div>
                                            <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500">
                                                Phone
                                            </p>

                                            <p className="mt-1 text-sm font-medium text-gray-300">
                                                {order.phone}
                                            </p>
                                        </div>

                                    </div>

                                </div>


                                {/* Address */}
                                <div className="rounded-2xl border border-white/10 bg-[#111] p-4">

                                    <div className="flex items-start gap-3">

                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0b0b0b]">
                                            <FaMapMarkerAlt className="text-sm text-[#d4af37]" />
                                        </div>

                                        <div>
                                            <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500">
                                                Delivery Address
                                            </p>

                                            <p className="mt-1 text-sm leading-6 text-gray-300">
                                                {order.address}
                                            </p>
                                        </div>

                                    </div>

                                </div>


                                {/* Customer */}
                                <div className="rounded-2xl border border-white/10 bg-[#111] p-4">

                                    <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500">
                                        Customer
                                    </p>

                                    <p className="mt-2 text-sm font-medium text-gray-300">
                                        {order.user?.email || "Guest"}
                                    </p>

                                </div>


                                {/* Payment Method */}
                                <div className="rounded-2xl border border-[#d4af37]/20 bg-[#111] p-4">

                                    <div className="flex items-center gap-3">

                                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0b0b0b]">
                                            <FaCreditCard className="text-sm text-[#d4af37]" />
                                        </div>

                                        <div>
                                            <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500">
                                                Payment Method
                                            </p>

                                            <p className="mt-1 text-sm font-semibold uppercase text-[#d4af37]">
                                                {order.method || "COD"}
                                            </p>
                                        </div>

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>


                    {/* Ordered Products */}
                    <div className="mt-6 overflow-hidden rounded-3xl border border-[#d4af37]/20 bg-[#0d0d0d] shadow-xl">

                        <div className="border-b border-white/10 p-6 sm:p-7">

                            <div className="flex items-center gap-3">

                                <FaShoppingBag className="text-[#d4af37]" />

                                <h2 className="font-serif text-2xl font-semibold text-white">
                                    Ordered Products
                                </h2>

                            </div>

                            <p className="mt-2 text-sm text-gray-500">
                                Products included in this order
                            </p>

                        </div>


                        <div className="divide-y divide-white/10">

                            {order.items?.map((e, i) => {

                                return (
                                    <div
                                        key={i}
                                        className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:p-7"
                                    >

                                        {/* Product Image */}
                                        <NavLink
                                            to={`/product/${e.product?._id}`}
                                            className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#111]"
                                        >
                                            <img
                                                src={e.product?.image?.url}
                                                alt={e.product?.title}
                                                className="h-full w-full object-contain p-3 transition duration-500 hover:scale-110"
                                            />
                                        </NavLink>


                                        {/* Product Info */}
                                        <div className="flex-1">

                                            <NavLink
                                                to={`/product/${e.product?._id}`}
                                            >
                                                <h3 className="font-serif text-xl font-semibold text-white transition hover:text-[#d4af37]">
                                                    {e.product?.title}
                                                </h3>
                                            </NavLink>

                                            <p className="mt-2 text-sm text-gray-500">
                                                Price:{" "}
                                                <span className="text-gray-300">
                                                    Rs. {e.product?.price || 0}
                                                </span>
                                            </p>

                                            <p className="mt-1 text-sm text-gray-500">
                                                Quantity:{" "}
                                                <span className="text-gray-300">
                                                    {e.quantity}
                                                </span>
                                            </p>

                                        </div>


                                        {/* Item Total */}
                                        <div className="border-t border-white/10 pt-4 sm:border-0 sm:pt-0 sm:text-right">

                                            <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500">
                                                Item Total
                                            </p>

                                            <p className="mt-1 font-serif text-xl font-semibold text-[#d4af37]">
                                                Rs.{" "}
                                                {(e.product?.price || 0) *
                                                    e.quantity}
                                            </p>

                                        </div>

                                    </div>
                                );
                            })}

                        </div>


                        {/* Order Total */}
                        <div className="border-t border-white/10 bg-[#0a0a0a] p-6 sm:p-7">

                            <div className="flex items-center justify-between gap-5">

                                <div>
                                    <p className="text-xs uppercase tracking-[0.2em] text-gray-500">
                                        Order Total
                                    </p>

                                    <p className="mt-1 text-xs text-gray-600">
                                        Thank you for shopping with Aroma Palace
                                    </p>
                                </div>

                                <span className="font-serif text-2xl font-semibold text-[#d4af37] sm:text-3xl">
                                    Rs. {order.subTotal || 0}
                                </span>

                            </div>

                        </div>

                    </div>


                    {/* Back Button */}
                    <div className="mt-7">

                        <NavLink
                            to="/order"
                            className="inline-flex w-full items-center justify-center gap-3 rounded-full border border-[#d4af37]/40 bg-[#0d0d0d] px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-[#d4af37] transition-all duration-300 hover:bg-[#d4af37] hover:text-black sm:w-auto"
                        >
                            <FaArrowLeft className="text-xs" />
                            Back To Orders
                        </NavLink>

                    </div>

                </div>

            </main>

           
        </>
    );
};

export default OrderId;