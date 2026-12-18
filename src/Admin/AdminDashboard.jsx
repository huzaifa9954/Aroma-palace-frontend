import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import AdminSidebar from "../Admin/Components/AdminSidebar";


const AdminDashboard = () => {
    return (
        <div className="flex min-h-screen bg-[#080808] text-white">

            {/* Sidebar */}
            <AdminSidebar />

            {/* Main Content */}
            <main className="min-w-0 flex-1 bg-[#080808]">
                <Outlet />
            </main>

        </div>
    );
};

export default AdminDashboard;