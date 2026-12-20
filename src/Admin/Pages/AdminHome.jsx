import React, { useEffect, useState } from "react";
import { useProduct } from "../../stores/ProductContex";
import AddProductDialog from "../Components/AddProductDialog";
import AdminProductCard from "../Components/AdminProductCard";
import EditProductDialog from "../Components/EditProductDialog";

import {
    FaBoxOpen,
    FaShoppingBag,
    FaMoneyBillWave,
    FaChartLine,
    FaPlus,
} from "react-icons/fa";

const AdminHome = () => {

    // Add Product Modal
    const [showAddProduct, setShowAddProduct] = useState(false);

    // Edit Product Modal
    const [showEditProduct, setShowEditProduct] = useState(false);

    // Selected product for editing
    const [selectedProduct, setSelectedProduct] = useState(null);


    const { product, fetchProduct } = useProduct();


    // Order Stats
    const [totalOrders, setTotalOrders] = useState(0);
    const [codOrders, setCodOrders] = useState(0);
    const [productsSold, setProductsSold] = useState(0);

    const [loadingStats, setLoadingStats] = useState(true);


    const token = localStorage.getItem("token");


    // ==============================
    // Admin Order Stats
    // ==============================

    const fetchOrderStats = async () => {

        try {

            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/v1/order/admin/all`,
                {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );


            const data = await response.json();


            if (!response.ok) {

                console.log(
                    data.message || "Unable to fetch orders"
                );

                return;
            }


            const orders = data.order || [];


            // Total Orders
            setTotalOrders(orders.length);


            // COD Orders
            const cod = orders.filter(
                (order) =>
                    order.method?.toLowerCase() === "cod"
            );


            setCodOrders(cod.length);


        } catch (error) {

            console.log(
                "Order Stats Error:",
                error
            );

        } finally {

            setLoadingStats(false);

        }

    };


    // ==============================
    // Products Sold
    // ==============================

    const calculateProductsSold = async () => {

        try {

            const response = await fetch(
                 `${import.meta.env.VITE_API_URL}/v1/order/state`,
                {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );


            const data = await response.json();


            if (!response.ok) {

                console.log(
                    data.message || "Unable to fetch state"
                );

                return;
            }


            const totalSold = data.data?.reduce(
                (total, item) =>
                    total + (item.sold || 0),
                0
            );


            setProductsSold(totalSold || 0);


        } catch (error) {

            console.log(
                "State Error:",
                error
            );

        }

    };


    // ==============================
    // Fetch Dashboard Stats
    // ==============================

    useEffect(() => {

        if (token) {

            fetchOrderStats();
            calculateProductsSold();

        } else {

            setLoadingStats(false);

        }

    }, [token]);


    // Total Products
    const totalProducts = product?.length || 0;


    // ==============================
    // Dashboard Stats
    // ==============================

    const stats = [

        {
            title: "Total Products",
            value: totalProducts,
            icon: <FaBoxOpen />,
        },

        {
            title: "Total Orders",
            value: loadingStats
                ? "..."
                : totalOrders,
            icon: <FaShoppingBag />,
        },

        {
            title: "COD Orders",
            value: loadingStats
                ? "..."
                : codOrders,
            icon: <FaMoneyBillWave />,
        },

        {
            title: "Products Sold",
            value: productsSold,
            icon: <FaChartLine />,
        },

    ];


    return (

        <div className="min-h-screen bg-[#080808] px-4 py-6 text-white sm:px-6 lg:px-8">


            {/* ================================= */}
            {/* Header */}
            {/* ================================= */}

            <div className="mb-8 flex flex-col gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center sm:justify-between">


                <div>

                    <p className="mb-2 text-xs uppercase tracking-[0.3em] text-[#d4af37]">
                        Dashboard
                    </p>


                    <h1 className="font-serif text-3xl font-bold sm:text-4xl">
                        Welcome, Admin
                    </h1>


                    <p className="mt-2 text-sm text-gray-400">
                        Manage your Aroma Palace store from here.
                    </p>

                </div>


                {/* Add Product Button */}

                <button
                    type="button"
                    onClick={() => setShowAddProduct(true)}
                    className="flex items-center justify-center gap-2 rounded-xl bg-[#d4af37] px-5 py-3 text-sm font-semibold text-black transition-all duration-300 hover:bg-[#f0d477] hover:shadow-[0_10px_30px_rgba(212,175,55,0.20)]"
                >

                    <FaPlus />

                    Add Product

                </button>

            </div>



            {/* ================================= */}
            {/* Stats */}
            {/* ================================= */}

            <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">


                {stats.map((stat) => (

                    <div
                        key={stat.title}
                        className="group rounded-2xl border border-[#d4af37]/20 bg-[#0d0d0d] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#d4af37]/50"
                    >

                        <div className="flex items-start justify-between">


                            <div>

                                <p className="text-sm text-gray-400">
                                    {stat.title}
                                </p>


                                <h2 className="mt-3 font-serif text-3xl font-bold text-white">
                                    {stat.value}
                                </h2>

                            </div>


                            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#d4af37]/30 bg-[#151515] text-xl text-[#d4af37] transition-all duration-300 group-hover:bg-[#d4af37] group-hover:text-black">

                                {stat.icon}

                            </div>

                        </div>

                    </div>

                ))}

            </div>



            {/* ================================= */}
            {/* Products Header */}
            {/* ================================= */}

            <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">


                <div>

                    <h2 className="font-serif text-2xl font-bold text-white">
                        All Products
                    </h2>


                    <p className="mt-1 text-sm text-gray-400">
                        Manage products available in your store.
                    </p>

                </div>


                <span className="text-sm text-[#d4af37]">
                    {totalProducts} Products
                </span>

            </div>



            {/* ================================= */}
            {/* Products */}
            {/* ================================= */}

            {product?.length > 0 ? (

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">


                    {product.map((item) => (

                        <AdminProductCard
                            key={item._id}
                            product={item}

                            onEdit={(product) => {

                                // Save clicked product
                                setSelectedProduct(product);

                                // Open Edit Modal
                                setShowEditProduct(true);

                            }}
                        />

                    ))}


                </div>

            ) : (

                <div className="flex min-h-[300px] items-center justify-center rounded-2xl border border-dashed border-[#d4af37]/20 bg-[#0d0d0d]">


                    <div className="text-center">


                        <FaBoxOpen className="mx-auto mb-4 text-4xl text-[#d4af37]" />


                        <h3 className="font-serif text-xl font-semibold">
                            No Products Found
                        </h3>


                        <p className="mt-2 text-sm text-gray-500">
                            Add your first product to your store.
                        </p>


                    </div>

                </div>

            )}



            {/* ================================= */}
            {/* Add Product Modal */}
            {/* ================================= */}

            {showAddProduct && (

                <AddProductDialog
                    onClose={() =>
                        setShowAddProduct(false)
                    }

                    fetchProduct={fetchProduct}
                />

            )}



            {/* ================================= */}
            {/* Edit Product Modal */}
            {/* ================================= */}

            {showEditProduct && selectedProduct && (

                <EditProductDialog

                    product={selectedProduct}


                    onClose={() => {

                        setShowEditProduct(false);

                        setSelectedProduct(null);

                    }}


                    onUpdated={() => {

                        setShowEditProduct(false);

                        setSelectedProduct(null);

                    }}

                />

            )}


        </div>

    );
};


export default AdminHome;