import React from "react";
import { NavLink } from "react-router-dom";
import { FaTrash, FaMinus, FaPlus, FaArrowRight, FaShoppingBag } from "react-icons/fa";

import { useCart } from "../stores/CartContexAPI";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Cart = () => {
    const {
        cart = [],
        totalItem = 0,
        subTotal = 0,
        updateCart,
        removeFromCart,
    } = useCart();

    const updatecartHandler = (action, id) => {
        updateCart(action, id);
    };

    return (
        <>
            <Navbar />

            <main className="min-h-screen bg-[#080808] px-4 py-10 sm:px-6 md:py-14 lg:px-10">

                <div className="mx-auto max-w-7xl">

                    {/* ================= HEADER ================= */}
                    <div className="mb-10 text-center">

                        <p className="text-xs font-medium uppercase tracking-[0.35em] text-[#d4af37]">
                            AROMA PALACE
                        </p>

                        <h1 className="mt-3 font-serif text-4xl font-semibold text-white sm:text-5xl">
                            Your Shopping Bag
                        </h1>

                        <p className="mx-auto mt-3 max-w-lg text-sm text-gray-400">
                            Review your selected fragrances before completing your order.
                        </p>

                        <div className="mx-auto mt-5 h-px w-16 bg-[#d4af37]"></div>

                    </div>


                    {/* ================= EMPTY CART ================= */}
                    {cart.length === 0 ? (

                        <div className="flex min-h-[500px] flex-col items-center justify-center rounded-3xl border border-[#d4af37]/20 bg-[#0d0d0d] px-5 py-16 text-center shadow-2xl">

                            <div className="flex h-24 w-24 items-center justify-center rounded-full border border-[#d4af37]/30 bg-[#111]">

                                <FaShoppingBag className="text-3xl text-[#d4af37]" />

                            </div>

                            <h2 className="mt-7 font-serif text-3xl font-semibold text-white">
                                Your Cart is Empty
                            </h2>

                            <p className="mt-3 max-w-md text-sm leading-6 text-gray-400">
                                Your fragrance collection is waiting for you.
                                Explore our perfumes and find a scent that tells your story.
                            </p>

                            <NavLink
                                to="/product"
                                className="mt-8 inline-flex items-center gap-3 rounded-full border border-[#d4af37] bg-[#d4af37] px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-black transition-all duration-300 hover:bg-transparent hover:text-[#d4af37]"
                            >
                                Explore Perfumes
                                <FaArrowRight className="text-xs" />
                            </NavLink>

                        </div>

                    ) : (

                        /* ================= CART ================= */
                        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">


                            {/* ================= CART ITEMS ================= */}
                            <div className="space-y-5 lg:col-span-2">

                                {/* Cart Top Info */}
                                <div className="flex items-center justify-between border-b border-white/10 pb-4">

                                    <div>
                                        <h2 className="font-serif text-xl font-semibold text-white">
                                            Shopping Bag
                                        </h2>

                                        <p className="mt-1 text-xs text-gray-500">
                                            {totalItem} {totalItem === 1 ? "item" : "items"} in your bag
                                        </p>
                                    </div>

                                    <FaShoppingBag className="text-[#d4af37]" />

                                </div>


                                {/* Items */}
                                {cart.map((e) => (

                                    <div
                                        key={e._id}
                                        className="group rounded-2xl border border-white/10 bg-[#0d0d0d] p-4 transition-all duration-300 hover:border-[#d4af37]/30 sm:p-5"
                                    >

                                        <div className="flex gap-4 sm:gap-6">


                                            {/* ================= IMAGE ================= */}
                                            <NavLink
                                                to={`/product/${e.product?._id}`}
                                                className="shrink-0"
                                            >

                                                <div className="flex h-28 w-24 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#111] sm:h-40 sm:w-32">

                                                    <img
                                                        src={e.product?.image?.url}
                                                        alt={e.product?.title || "Product"}
                                                        className="h-full w-full object-contain p-2 transition duration-500 group-hover:scale-110"
                                                    />

                                                </div>

                                            </NavLink>


                                            {/* ================= PRODUCT INFO ================= */}
                                            <div className="flex min-w-0 flex-1 flex-col">

                                                <div className="flex items-start justify-between gap-3">

                                                    <div className="min-w-0">

                                                        <p className="mb-1 text-[10px] font-medium uppercase tracking-[0.25em] text-[#d4af37]">
                                                            {e.product?.brand || "Aroma Palace"}
                                                        </p>

                                                        <h2 className="truncate font-serif text-lg font-semibold text-white sm:text-xl">
                                                            {e.product?.title || "Product"}
                                                        </h2>

                                                        <p className="mt-2 line-clamp-2 text-xs leading-5 text-gray-500 sm:text-sm">
                                                            {e.product?.about || ""}
                                                        </p>

                                                    </div>


                                                    {/* ================= REMOVE ================= */}
                                                    <button
                                                        type="button"
                                                        onClick={() => removeFromCart(e._id)}
                                                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-gray-500 transition-all duration-300 hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-400"
                                                        title="Remove from cart"
                                                    >
                                                        <FaTrash className="text-xs" />
                                                    </button>

                                                </div>


                                                {/* ================= BOTTOM ================= */}
                                                <div className="mt-5 flex flex-col gap-4 sm:mt-auto sm:flex-row sm:items-end sm:justify-between">


                                                    {/* Price */}
                                                    <div>

                                                        <p className="text-xs text-gray-500">
                                                            Price
                                                        </p>

                                                        <p className="mt-1 font-serif text-lg font-semibold text-[#d4af37]">
                                                            Rs. {e.product?.price || 0}
                                                        </p>

                                                    </div>


                                                    {/* Quantity */}
                                                    <div className="flex items-center justify-between gap-4 sm:justify-end">


                                                        <div className="flex items-center overflow-hidden rounded-full border border-white/10 bg-[#111]">

                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    updatecartHandler("dec", e._id)
                                                                }
                                                                className="flex h-9 w-9 items-center justify-center text-gray-400 transition hover:bg-[#d4af37] hover:text-black"
                                                            >
                                                                <FaMinus className="text-[10px]" />
                                                            </button>

                                                            <span className="flex h-9 min-w-[42px] items-center justify-center border-x border-white/10 px-2 text-sm font-semibold text-white">
                                                                {e.quantity}
                                                            </span>

                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    updatecartHandler("inc", e._id)
                                                                }
                                                                className="flex h-9 w-9 items-center justify-center text-gray-400 transition hover:bg-[#d4af37] hover:text-black"
                                                            >
                                                                <FaPlus className="text-[10px]" />
                                                            </button>

                                                        </div>


                                                        {/* Item Total */}
                                                        <p className="min-w-[90px] text-right font-serif text-lg font-semibold text-white">
                                                            Rs. {(e.product?.price || 0) * e.quantity}
                                                        </p>

                                                    </div>

                                                </div>

                                            </div>

                                        </div>

                                    </div>

                                ))}

                            </div>


                            {/* ================= SUMMARY ================= */}
                            <div className="lg:col-span-1">

                                <div className="sticky top-24 rounded-3xl border border-[#d4af37]/20 bg-[#0d0d0d] p-6 shadow-2xl sm:p-7">

                                    <p className="text-xs uppercase tracking-[0.3em] text-[#d4af37]">
                                        Summary
                                    </p>

                                    <h2 className="mt-2 font-serif text-2xl font-semibold text-white">
                                        Order Summary
                                    </h2>


                                    {/* Summary Details */}
                                    <div className="mt-7 space-y-5">

                                        <div className="flex items-center justify-between text-sm">

                                            <span className="text-gray-500">
                                                Items
                                            </span>

                                            <span className="font-medium text-white">
                                                {totalItem}
                                            </span>

                                        </div>


                                        <div className="flex items-center justify-between text-sm">

                                            <span className="text-gray-500">
                                                Subtotal
                                            </span>

                                            <span className="font-medium text-white">
                                                Rs. {subTotal}
                                            </span>

                                        </div>


                                        <div className="flex items-center justify-between text-sm">

                                            <span className="text-gray-500">
                                                Shipping
                                            </span>

                                            <span className="font-medium text-[#d4af37]">
                                                Free
                                            </span>

                                        </div>

                                    </div>


                                    {/* Divider */}
                                    <div className="my-7 h-px bg-white/10"></div>


                                    {/* Total */}
                                    <div className="flex items-center justify-between">

                                        <span className="font-serif text-xl font-semibold text-white">
                                            Total
                                        </span>

                                        <span className="font-serif text-2xl font-semibold text-[#d4af37]">
                                            Rs. {subTotal}
                                        </span>

                                    </div>


                                    {/* Checkout */}
                                    <NavLink
                                        to="/checkout"
                                        className="mt-7 flex w-full items-center justify-center gap-3 rounded-full bg-[#d4af37] px-6 py-4 text-sm font-semibold uppercase tracking-wider text-black transition-all duration-300 hover:bg-[#f0d46a] active:scale-[0.98]"
                                    >
                                        Proceed to Checkout
                                        <FaArrowRight className="text-xs" />
                                    </NavLink>


                                    {/* Continue Shopping */}
                                    <NavLink
                                        to="/product"
                                        className="mt-5 block text-center text-xs font-medium uppercase tracking-wider text-gray-500 transition hover:text-[#d4af37]"
                                    >
                                        Continue Shopping
                                    </NavLink>

                                </div>

                            </div>

                        </div>

                    )}

                </div>

            </main>

            <Footer />
        </>
    );
};

export default Cart;