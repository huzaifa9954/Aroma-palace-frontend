import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../stores/UserContex";

const AdminRoute = () => {

    const { isLogined, role } = useAuth();

    console.log("AdminRoute Login:", isLogined);
    console.log("AdminRoute Role:", role);

    if (!isLogined) {
        return <Navigate to="/login" replace />;
    }

    if (role !== "admin") {
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
};

export default AdminRoute;

