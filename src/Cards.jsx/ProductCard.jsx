import React from "react";
import { NavLink } from "react-router-dom";

const ProductCard = ({ product, latest }) => {
    return (
        <>
            <div className="group overflow-hidden rounded-2xl border border-[#d4af37]/20 bg-[#0b0b0b] transition-all duration-500 hover:-translate-y-2 hover:border-[#d4af37]/60 hover:shadow-[0_15px_40px_rgba(212,175,55,0.15)]">

                {product && (
                    <div>

                        {/* Product Image */}
                        <NavLink to={`/product/${product._id}`}>
                            <div className="relative overflow-hidden">

                                <img
                                    src={product.image?.url}
                                    alt={product.title}
                                    className="h-[330px] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />

                                {latest === "yes" && (
                                    <span className="absolute left-4 top-4 rounded-full border border-[#d4af37]/50 bg-black/70 px-3 py-1 text-xs text-[#d4af37] backdrop-blur-sm">
                                        New
                                    </span>
                                )}

                            </div>
                        </NavLink>

                        {/* Product Details */}
                        <div className="p-5">

                            <p className="mb-2 text-xs uppercase tracking-[0.25em] text-[#d4af37]">
                               {product.brand}
                            </p>

                            <h4 className="truncate font-serif text-xl text-white">
                               {product.title}
                            </h4>

                            <p className="mt-2 h-10 overflow-hidden text-sm leading-5 text-gray-500">
                               {product.about}
                            </p>

                            <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">

                                <h4 className="font-serif text-lg text-[#d4af37]">
                                    Rs. {product.price}
                                </h4>

                                <NavLink
                                    to={`/product/${product._id}`}
                                    className="rounded-full border border-[#d4af37]/40 px-4 py-2 text-xs uppercase tracking-wider text-[#d4af37] transition-all duration-300 hover:bg-[#d4af37] hover:text-black"
                                >
                                    See Product
                                </NavLink>

                            </div>

                        </div>
                    </div>
                )}
            </div>
        </>
    );
};

export default ProductCard;

