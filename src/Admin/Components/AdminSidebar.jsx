import React from "react";
import { NavLink } from "react-router-dom";
import {
    FaHome,
    FaShoppingBag,
    FaSignOutAlt,
    FaCrown,
} from "react-icons/fa";

const AdminSidebar = () => {

    const menuStyle = ({ isActive }) =>
        `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-300 ${
            isActive
                ? "bg-[#d4af37] text-black shadow-lg"
                : "text-gray-400 hover:bg-[#151515] hover:text-[#d4af37]"
        }`;

    return (
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-[#d4af37]/20 bg-[#0d0d0d] p-5 lg:block">

            {/* Logo */}
            <div className="mb-10 border-b border-white/10 pb-6">

                <div className="flex items-center gap-3">

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#d4af37]/40 bg-[#111]">
                        <FaCrown className="text-[#d4af37]" />
                    </div>

                    <div>
                        <h1 className="font-serif text-lg font-bold tracking-wider text-white">
                            AROMA PALACE
                        </h1>

                        <p className="mt-1 text-[9px] uppercase tracking-[0.25em] text-[#d4af37]">
                            Admin Panel
                        </p>
                    </div>

                </div>

            </div>


            {/* Navigation */}
            <nav className="space-y-2">

                <NavLink
                    to="/admin"
                    end
                    className={menuStyle}
                >
                    <FaHome />
                    <span>Home</span>
                </NavLink>


                <NavLink
                    to="/admin/orders"
                    className={menuStyle}
                >
                    <FaShoppingBag />
                    <span>Orders</span>
                </NavLink>

            </nav>


            {/* Logout */}
            <div className="absolute bottom-5 left-5 right-5">

                <button
                    className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-gray-400 transition-all duration-300 hover:bg-red-500/10 hover:text-red-400"
                >
                    <FaSignOutAlt />
                    <span>Logout</span>
                </button>

            </div>

        </aside>
    );
};

export default AdminSidebar;