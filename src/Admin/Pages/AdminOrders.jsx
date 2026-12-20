import React, { useEffect, useState } from "react";
import {
    FaEye,
    FaTimes,
    FaBox,
    FaUser,
    FaPhone,
    FaMapMarkerAlt,
    FaMoneyBillWave,
    FaCalendarAlt,
    FaSyncAlt
} from "react-icons/fa";
import toast from "react-hot-toast";

const AdminOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [detailsLoading, setDetailsLoading] = useState(false);
    const [updatingId, setUpdatingId] = useState(null);

    // =========================
    // FETCH ALL ORDERS
    // =========================
    const fetchOrders = async () => {
        try {
            setLoading(true);

            const token = localStorage.getItem("token");

            if (!token) {
                toast.error("Please login first");
                return;
            }

            const response = await fetch(
                 `${import.meta.env.VITE_API_URL}/v1/order/admin/all`,
                {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                toast.error(data.message || "Orders fetch nahi ho sake");
                return;
            }

            setOrders(data.order || []);

        } catch (error) {
            console.log("Fetch Orders Error:", error);
            toast.error("Something went wrong");
        } finally {
            setLoading(false);
        }
    };


    // =========================
    // FETCH SINGLE ORDER
    // =========================
    const fetchSingleOrder = async (id) => {
        try {
            setDetailsLoading(true);

            const token = localStorage.getItem("token");

            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/v1/order/${id}`,
                {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                toast.error(
                    data.message || "Order details fetch nahi ho sake"
                );
                return;
            }

            setSelectedOrder(data.order);

        } catch (error) {
            console.log("Single Order Error:", error);
            toast.error("Something went wrong");
        } finally {
            setDetailsLoading(false);
        }
    };


    // =========================
    // UPDATE ORDER STATUS
    // =========================
    const updateOrderStatus = async (id, status) => {
        try {
            setUpdatingId(id);

            const token = localStorage.getItem("token");

            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/v1/order/${id}`,
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        status
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                toast.error(
                    data.message || "Status update nahi hua"
                );
                return;
            }

            // Update order in frontend
            setOrders((previousOrders) =>
                previousOrders.map((order) =>
                    order._id === id
                        ? {
                              ...order,
                              status: status
                          }
                        : order
                )
            );

            // Update selected order if modal is open
            if (
                selectedOrder &&
                selectedOrder._id === id
            ) {
                setSelectedOrder((previous) => ({
                    ...previous,
                    status
                }));
            }

            toast.success("Order status updated");

        } catch (error) {
            console.log("Update Status Error:", error);
            toast.error("Something went wrong");
        } finally {
            setUpdatingId(null);
        }
    };


    // =========================
    // USE EFFECT
    // =========================
    useEffect(() => {
        fetchOrders();
    }, []);


    // =========================
    // STATUS STYLE
    // =========================
    const getStatusStyle = (status) => {
        switch (status?.toLowerCase()) {
            case "pending":
                return "border-yellow-500/30 bg-yellow-500/10 text-yellow-400";

            case "processing":
                return "border-blue-500/30 bg-blue-500/10 text-blue-400";

            case "shipped":
                return "border-purple-500/30 bg-purple-500/10 text-purple-400";

            case "delivered":
                return "border-green-500/30 bg-green-500/10 text-green-400";

            case "cancelled":
                return "border-red-500/30 bg-red-500/10 text-red-400";

            default:
                return "border-gray-500/30 bg-gray-500/10 text-gray-400";
        }
    };


    // =========================
    // DATE FORMAT
    // =========================
    const formatDate = (date) => {
        if (!date) return "N/A";

        return new Date(date).toLocaleDateString(
            "en-PK",
            {
                day: "2-digit",
                month: "short",
                year: "numeric"
            }
        );
    };


    // =========================
    // LOADING
    // =========================
    if (loading) {
        return (
            <div className="min-h-screen p-5 sm:p-8 lg:p-10">

                <div className="mb-10">
                    <p className="text-xs font-medium uppercase tracking-[0.4em] text-[#d4af37]">
                        AROMA PALACE
                    </p>

                    <h1 className="mt-3 font-serif text-4xl font-semibold text-white">
                        Orders
                    </h1>
                </div>

                <div className="flex min-h-[400px] items-center justify-center rounded-3xl border border-[#d4af37]/20 bg-[#0d0d0d]">
                    <div className="text-center">
                        <FaSyncAlt className="mx-auto animate-spin text-2xl text-[#d4af37]" />

                        <p className="mt-4 text-sm text-gray-500">
                            Loading orders...
                        </p>
                    </div>
                </div>

            </div>
        );
    }


    return (
        <div className="min-h-screen p-5 sm:p-8 lg:p-10">

            {/* =========================
                HEADER
            ========================= */}
            <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

                <div>
                    <p className="text-xs font-medium uppercase tracking-[0.4em] text-[#d4af37]">
                        AROMA PALACE
                    </p>

                    <h1 className="mt-3 font-serif text-4xl font-semibold text-white">
                        Orders
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        Manage customer orders from here.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={fetchOrders}
                    className="flex w-fit items-center gap-2 rounded-xl border border-[#d4af37]/30 px-4 py-3 text-sm text-[#d4af37] transition hover:bg-[#d4af37] hover:text-black"
                >
                    <FaSyncAlt />
                    Refresh
                </button>

            </div>


            {/* =========================
                ORDER COUNT
            ========================= */}
            <div className="mb-6 rounded-2xl border border-[#d4af37]/20 bg-[#0d0d0d] p-5">
                <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#d4af37]/10 text-[#d4af37]">
                        <FaBox />
                    </div>

                    <div>
                        <p className="text-xs uppercase tracking-wider text-gray-500">
                            Total Orders
                        </p>

                        <p className="mt-1 text-2xl font-semibold text-white">
                            {orders.length}
                        </p>
                    </div>
                </div>
            </div>


            {/* =========================
                EMPTY ORDERS
            ========================= */}
            {orders.length === 0 ? (
                <div className="flex min-h-[350px] items-center justify-center rounded-3xl border border-[#d4af37]/20 bg-[#0d0d0d] p-8 text-center">

                    <div>
                        <FaBox className="mx-auto text-4xl text-gray-700" />

                        <h2 className="mt-5 font-serif text-2xl text-white">
                            No Orders Yet
                        </h2>

                        <p className="mt-2 text-sm text-gray-500">
                            Customer orders will appear here.
                        </p>
                    </div>

                </div>
            ) : (

                /* =========================
                   DESKTOP TABLE
                ========================= */
                <div className="hidden overflow-hidden rounded-3xl border border-[#d4af37]/20 bg-[#0d0d0d] lg:block">

                    <div className="overflow-x-auto">

                        <table className="w-full">

                            <thead>
                                <tr className="border-b border-white/5 text-left">

                                    <th className="px-6 py-5 text-xs font-medium uppercase tracking-wider text-gray-500">
                                        Customer
                                    </th>

                                    <th className="px-6 py-5 text-xs font-medium uppercase tracking-wider text-gray-500">
                                        Date
                                    </th>

                                    <th className="px-6 py-5 text-xs font-medium uppercase tracking-wider text-gray-500">
                                        Payment
                                    </th>

                                    <th className="px-6 py-5 text-xs font-medium uppercase tracking-wider text-gray-500">
                                        Total
                                    </th>

                                    <th className="px-6 py-5 text-xs font-medium uppercase tracking-wider text-gray-500">
                                        Status
                                    </th>

                                    <th className="px-6 py-5 text-right text-xs font-medium uppercase tracking-wider text-gray-500">
                                        Action
                                    </th>

                                </tr>
                            </thead>


                            <tbody>

                                {orders.map((order) => (

                                    <tr
                                        key={order._id}
                                        className="border-b border-white/5 transition hover:bg-white/[0.02]"
                                    >

                                        {/* Customer */}
                                        <td className="px-6 py-5">

                                            <div className="flex items-center gap-3">

                                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#d4af37]/10 text-[#d4af37]">
                                                    <FaUser />
                                                </div>

                                                <div>
                                                    <p className="font-medium text-white">
                                                        {order.user?.name || "Customer"}
                                                    </p>

                                                    <p className="mt-1 text-xs text-gray-500">
                                                        {order.phone || order.user?.phone || "No phone"}
                                                    </p>
                                                </div>

                                            </div>

                                        </td>


                                        {/* Date */}
                                        <td className="px-6 py-5 text-sm text-gray-400">
                                            {formatDate(order.createdAt)}
                                        </td>


                                        {/* Payment */}
                                        <td className="px-6 py-5">

                                            <span className="inline-flex items-center gap-2 text-sm text-gray-300">
                                                <FaMoneyBillWave className="text-[#d4af37]" />
                                                {order.method || "COD"}
                                            </span>

                                        </td>


                                        {/* Total */}
                                        <td className="px-6 py-5">

                                            <span className="font-semibold text-[#d4af37]">
                                                Rs. {Number(order.subTotal || 0).toLocaleString()}
                                            </span>

                                        </td>


                                        {/* Status */}
                                        <td className="px-6 py-5">

                                            <select
                                                value={order.status || "pending"}
                                                disabled={updatingId === order._id}
                                                onChange={(e) =>
                                                    updateOrderStatus(
                                                        order._id,
                                                        e.target.value
                                                    )
                                                }
                                                className={`rounded-lg border px-3 py-2 text-xs font-medium capitalize outline-none ${getStatusStyle(
                                                    order.status
                                                )} bg-transparent`}
                                            >

                                                <option value="pending">
                                                    Pending
                                                </option>

                                                <option value="processing">
                                                    Processing
                                                </option>

                                                <option value="shipped">
                                                    Shipped
                                                </option>

                                                <option value="delivered">
                                                    Delivered
                                                </option>

                                                <option value="cancelled">
                                                    Cancelled
                                                </option>

                                            </select>

                                        </td>


                                        {/* Action */}
                                        <td className="px-6 py-5 text-right">

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    fetchSingleOrder(order._id)
                                                }
                                                className="inline-flex items-center gap-2 rounded-lg border border-[#d4af37]/30 px-4 py-2 text-xs font-medium text-[#d4af37] transition hover:bg-[#d4af37] hover:text-black"
                                            >
                                                <FaEye />
                                                View
                                            </button>

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                </div>
            )}


            {/* =========================
                MOBILE ORDER CARDS
            ========================= */}
            {orders.length > 0 && (

                <div className="space-y-4 lg:hidden">

                    {orders.map((order) => (

                        <div
                            key={order._id}
                            className="rounded-2xl border border-[#d4af37]/20 bg-[#0d0d0d] p-5"
                        >

                            <div className="flex items-start justify-between gap-4">

                                <div className="flex items-center gap-3">

                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#d4af37]/10 text-[#d4af37]">
                                        <FaUser />
                                    </div>

                                    <div>
                                        <p className="font-medium text-white">
                                            {order.user?.name || "Customer"}
                                        </p>

                                        <p className="text-xs text-gray-500">
                                            {order.phone || order.user?.phone || "No phone"}
                                        </p>
                                    </div>

                                </div>

                                <span className="text-xs text-gray-500">
                                    {formatDate(order.createdAt)}
                                </span>

                            </div>


                            <div className="my-5 h-px bg-white/5" />


                            <div className="grid grid-cols-2 gap-4">

                                <div>
                                    <p className="text-xs text-gray-500">
                                        Payment
                                    </p>

                                    <p className="mt-1 text-sm text-gray-300">
                                        {order.method || "COD"}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs text-gray-500">
                                        Total
                                    </p>

                                    <p className="mt-1 font-semibold text-[#d4af37]">
                                        Rs. {Number(order.subTotal || 0).toLocaleString()}
                                    </p>
                                </div>

                            </div>


                            <div className="mt-5">

                                <p className="mb-2 text-xs text-gray-500">
                                    Order Status
                                </p>

                                <select
                                    value={order.status || "pending"}
                                    disabled={updatingId === order._id}
                                    onChange={(e) =>
                                        updateOrderStatus(
                                            order._id,
                                            e.target.value
                                        )
                                    }
                                    className={`w-full rounded-lg border px-3 py-3 text-sm capitalize outline-none ${getStatusStyle(
                                        order.status
                                    )} bg-transparent`}
                                >

                                    <option value="pending">
                                        Pending
                                    </option>

                                    <option value="processing">
                                        Processing
                                    </option>

                                    <option value="shipped">
                                        Shipped
                                    </option>

                                    <option value="delivered">
                                        Delivered
                                    </option>

                                    <option value="cancelled">
                                        Cancelled
                                    </option>

                                </select>

                            </div>


                            <button
                                type="button"
                                onClick={() =>
                                    fetchSingleOrder(order._id)
                                }
                                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-[#d4af37]/30 py-3 text-sm text-[#d4af37] transition hover:bg-[#d4af37] hover:text-black"
                            >
                                <FaEye />
                                View Order Details
                            </button>

                        </div>

                    ))}

                </div>

            )}


            {/* =========================
                ORDER DETAILS MODAL
            ========================= */}
            {selectedOrder && (

                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">

                    <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#d4af37]/30 bg-[#0d0d0d] shadow-2xl">

                        {/* Modal Header */}
                        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/5 bg-[#0d0d0d] p-5 sm:p-6">

                            <div>
                                <p className="text-xs uppercase tracking-[0.3em] text-[#d4af37]">
                                    AROMA PALACE
                                </p>

                                <h2 className="mt-2 font-serif text-2xl font-semibold text-white">
                                    Order Details
                                </h2>
                            </div>

                            <button
                                type="button"
                                onClick={() =>
                                    setSelectedOrder(null)
                                }
                                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-gray-400 transition hover:border-red-500/30 hover:text-red-400"
                            >
                                <FaTimes />
                            </button>

                        </div>


                        {detailsLoading ? (

                            <div className="flex min-h-[300px] items-center justify-center">
                                <FaSyncAlt className="animate-spin text-2xl text-[#d4af37]" />
                            </div>

                        ) : (

                            <div className="p-5 sm:p-6">

                                {/* Customer Info */}
                                <div className="rounded-2xl border border-white/5 bg-black/20 p-5">

                                    <h3 className="mb-4 flex items-center gap-2 font-serif text-lg text-white">
                                        <FaUser className="text-[#d4af37]" />
                                        Customer Information
                                    </h3>

                                    <div className="grid gap-4 sm:grid-cols-2">

                                        <div>
                                            <p className="text-xs text-gray-500">
                                                Name
                                            </p>

                                            <p className="mt-1 text-sm text-gray-200">
                                                {selectedOrder.user?.name || "N/A"}
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-xs text-gray-500">
                                                Email
                                            </p>

                                            <p className="mt-1 break-all text-sm text-gray-200">
                                                {selectedOrder.user?.email || "N/A"}
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-xs text-gray-500">
                                                Phone
                                            </p>

                                            <p className="mt-1 flex items-center gap-2 text-sm text-gray-200">
                                                <FaPhone className="text-[#d4af37]" />
                                                {selectedOrder.phone || selectedOrder.user?.phone || "N/A"}
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-xs text-gray-500">
                                                Order Date
                                            </p>

                                            <p className="mt-1 flex items-center gap-2 text-sm text-gray-200">
                                                <FaCalendarAlt className="text-[#d4af37]" />
                                                {formatDate(selectedOrder.createdAt)}
                                            </p>
                                        </div>

                                    </div>

                                </div>


                                {/* Address */}
                                <div className="mt-4 rounded-2xl border border-white/5 bg-black/20 p-5">

                                    <h3 className="mb-4 flex items-center gap-2 font-serif text-lg text-white">
                                        <FaMapMarkerAlt className="text-[#d4af37]" />
                                        Delivery Address
                                    </h3>

                                    <p className="text-sm leading-6 text-gray-400">
                                        {selectedOrder.address || "No address available"}
                                    </p>

                                </div>


                                {/* Products */}
                                <div className="mt-4 rounded-2xl border border-white/5 bg-black/20 p-5">

                                    <h3 className="mb-4 flex items-center gap-2 font-serif text-lg text-white">
                                        <FaBox className="text-[#d4af37]" />
                                        Ordered Products
                                    </h3>

                                    <div className="space-y-3">

                                        {selectedOrder.items?.map(
                                            (item, index) => (

                                                <div
                                                    key={item._id || index}
                                                    className="flex items-center justify-between gap-4 rounded-xl border border-white/5 p-3"
                                                >

                                                    <div className="flex min-w-0 items-center gap-3">

                                                        {item.product?.image?.url ? (
                                                            <img
                                                                src={item.product.image.url}
                                                                alt={item.product.title}
                                                                className="h-14 w-14 rounded-lg object-cover"
                                                            />
                                                        ) : (
                                                            <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-white/5">
                                                                <FaBox className="text-gray-600" />
                                                            </div>
                                                        )}

                                                        <div className="min-w-0">
                                                            <p className="truncate text-sm font-medium text-white">
                                                                {item.product?.title || "Product"}
                                                            </p>

                                                            <p className="mt-1 text-xs text-gray-500">
                                                                Qty: {item.quantity}
                                                            </p>
                                                        </div>

                                                    </div>

                                                    <p className="whitespace-nowrap text-sm font-semibold text-[#d4af37]">
                                                        Rs. {(
                                                            Number(item.product?.price || 0) *
                                                            Number(item.quantity || 0)
                                                        ).toLocaleString()}
                                                    </p>

                                                </div>

                                            )
                                        )}

                                    </div>

                                </div>


                                {/* Order Summary */}
                                <div className="mt-4 rounded-2xl border border-[#d4af37]/20 bg-[#d4af37]/5 p-5">

                                    <div className="flex items-center justify-between">

                                        <span className="text-sm text-gray-400">
                                            Payment Method
                                        </span>

                                        <span className="text-sm text-white">
                                            {selectedOrder.method || "COD"}
                                        </span>

                                    </div>

                                    <div className="my-4 h-px bg-[#d4af37]/10" />

                                    <div className="flex items-center justify-between">

                                        <span className="font-serif text-lg text-white">
                                            Total
                                        </span>

                                        <span className="text-xl font-semibold text-[#d4af37]">
                                            Rs. {Number(
                                                selectedOrder.subTotal || 0
                                            ).toLocaleString()}
                                        </span>

                                    </div>

                                </div>


                                {/* Status */}
                                <div className="mt-4">

                                    <label className="mb-2 block text-xs uppercase tracking-wider text-gray-500">
                                        Update Order Status
                                    </label>

                                    <select
                                        value={
                                            selectedOrder.status ||
                                            "pending"
                                        }
                                        disabled={
                                            updatingId ===
                                            selectedOrder._id
                                        }
                                        onChange={(e) =>
                                            updateOrderStatus(
                                                selectedOrder._id,
                                                e.target.value
                                            )
                                        }
                                        className={`w-full rounded-xl border px-4 py-3 text-sm capitalize outline-none ${getStatusStyle(
                                            selectedOrder.status
                                        )} bg-transparent`}
                                    >

                                        <option value="pending">
                                            Pending
                                        </option>

                                        <option value="processing">
                                            Processing
                                        </option>

                                        <option value="shipped">
                                            Shipped
                                        </option>

                                        <option value="delivered">
                                            Delivered
                                        </option>

                                        <option value="cancelled">
                                            Cancelled
                                        </option>

                                    </select>

                                </div>

                            </div>

                        )}

                    </div>

                </div>

            )}

        </div>
    );
};

export default AdminOrders;
