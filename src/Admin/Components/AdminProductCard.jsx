import React from "react";
import { FaEdit } from "react-icons/fa";

const AdminProductCard = ({ product, onEdit }) => {
    return (
        <div className="group overflow-hidden rounded-2xl border border-[#d4af37]/20 bg-[#0d0d0d] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-[#d4af37]/50">

            {/* Image */}
            <div className="relative overflow-hidden bg-[#111]">

                <img
                    src={product.image?.url}
                    alt={product.title}
                    className="h-[280px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Stock */}
                <div className="absolute right-3 top-3 rounded-full border border-white/10 bg-black/80 px-3 py-1 text-xs text-gray-300">
                    Stock: {product.stock}
                </div>

            </div>


            {/* Content */}
            <div className="p-5">

                <p className="mb-2 text-xs uppercase tracking-[0.25em] text-[#d4af37]">
                    {product.brand}
                </p>

                <h3 className="font-serif text-xl font-semibold text-white">
                    {product.title}
                </h3>

                <p className="mt-2 h-10 overflow-hidden text-sm text-gray-400">
                    {product.about}
                </p>


                {/* Bottom */}
                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">

                    <div>
                        <p className="text-xs text-gray-500">
                            Price
                        </p>

                        <p className="font-serif text-lg font-semibold text-[#d4af37]">
                            Rs. {product.price}
                        </p>
                    </div>


                    <button
                        type="button"
                        onClick={() => onEdit(product)}
                        className="flex items-center gap-2 rounded-xl border border-[#d4af37]/40 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#d4af37] transition-all duration-300 hover:bg-[#d4af37] hover:text-black"
                    >
                        <FaEdit />
                        Edit
                    </button>

                </div>

            </div>

        </div>
    );
};

export default AdminProductCard;