import React, { useState } from "react";
import { FaTimes, FaImage, FaPlus } from "react-icons/fa";
import toast from "react-hot-toast";

const AddProductDialog = ({ onClose, fetchProduct }) => {

    const [image, setImage] = useState(null);
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        title: "",
        about: "",
        category: "",
        price: "",
        stock: "",
        brand: "",
    });


    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));

    };


    const handleImage = (e) => {

        const file = e.target.files[0];

        if (file) {
            setImage(file);

            toast.success("Image selected successfully");
        }

    };


    const handleSubmit = async (e) => {

        e.preventDefault();

        // Check image
        if (!image) {
            toast.error("Please select a product image");
            return;
        }

        // Get login token
        const token = localStorage.getItem("token");

        if (!token) {
            toast.error("Please login first");
            return;
        }

        try {

            setLoading(true);

            // Create FormData
            const data = new FormData();

            data.append("title", formData.title);
            data.append("about", formData.about);
            data.append("category", formData.category);
            data.append("price", formData.price);
            data.append("stock", formData.stock);
            data.append("brand", formData.brand);

            // Backend req.file ke liye
            data.append("file", image);


            // Send data to backend
            const response = await fetch(
               `${import.meta.env.VITE_API_URL}/v1/product/new`,
                {
                    method: "POST",

                    headers: {
                        Authorization: `Bearer ${token}`,
                    },

                    body: data,
                }
            );


            const result = await response.json();


            // Backend error
            if (!response.ok) {
                toast.error(
                    result.message || "Product add nahi hua"
                );
                return;
            }


            toast.success(
                result.message || "Product added successfully!"
            );

            await fetchProduct();

            onClose();

        } catch (error) {

            console.log("Add Product Error:", error);

            toast.error("Something went wrong");

        } finally {

            setLoading(false);

        }

    };


    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 py-6 backdrop-blur-sm">

            <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#d4af37]/30 bg-[#0d0d0d] shadow-[0_20px_80px_rgba(0,0,0,0.7)]">

                {/* Header */}
                <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#0d0d0d] px-5 py-5 sm:px-7">

                    <div>
                        <p className="text-[10px] uppercase tracking-[0.3em] text-[#d4af37]">
                            Aroma Palace
                        </p>

                        <h2 className="mt-1 font-serif text-2xl font-bold text-white">
                            Add New Product
                        </h2>
                    </div>


                    <button
                        type="button"
                        onClick={onClose}
                        disabled={loading}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-gray-400 transition-all duration-300 hover:border-[#d4af37]/50 hover:text-[#d4af37] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <FaTimes />
                    </button>

                </div>


                {/* Form */}
                <form
                    onSubmit={handleSubmit}
                    className="space-y-5 p-5 sm:p-7"
                >

                    {/* Image */}
                    <div>

                        <label className="mb-2 block text-sm font-medium text-gray-300">
                            Product Image
                        </label>

                        <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#d4af37]/30 bg-[#111] px-5 py-8 transition-all duration-300 hover:border-[#d4af37]/70">

                            <FaImage className="mb-3 text-3xl text-[#d4af37]" />

                            <span className="text-sm text-gray-300">
                                {image
                                    ? image.name
                                    : "Choose Product Image"}
                            </span>

                            <span className="mt-1 text-xs text-gray-500">
                                JPG, PNG or WEBP
                            </span>

                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleImage}
                                disabled={loading}
                                className="hidden"
                            />

                        </label>

                    </div>


                    {/* Title */}
                    <div>

                        <label className="mb-2 block text-sm font-medium text-gray-300">
                            Product Title
                        </label>

                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="Enter product title"
                            disabled={loading}
                            className="w-full rounded-xl border border-white/10 bg-[#111] px-4 py-3 text-sm text-white outline-none transition-all placeholder:text-gray-600 focus:border-[#d4af37]/60 disabled:cursor-not-allowed disabled:opacity-50"
                            required
                        />

                    </div>


                    {/* Brand + Category */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                        {/* Brand */}
                        <div>

                            <label className="mb-2 block text-sm font-medium text-gray-300">
                                Brand
                            </label>

                            <input
                                type="text"
                                name="brand"
                                value={formData.brand}
                                onChange={handleChange}
                                placeholder="e.g. Dior"
                                disabled={loading}
                                className="w-full rounded-xl border border-white/10 bg-[#111] px-4 py-3 text-sm text-white outline-none transition-all placeholder:text-gray-600 focus:border-[#d4af37]/60 disabled:cursor-not-allowed disabled:opacity-50"
                                required
                            />

                        </div>


                        {/* Category */}
                        <div>

                            <label className="mb-2 block text-sm font-medium text-gray-300">
                                Category
                            </label>

                            <input
                                type="text"
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                placeholder="e.g. Men"
                                disabled={loading}
                                className="w-full rounded-xl border border-white/10 bg-[#111] px-4 py-3 text-sm text-white outline-none transition-all placeholder:text-gray-600 focus:border-[#d4af37]/60 disabled:cursor-not-allowed disabled:opacity-50"
                                required
                            />

                        </div>

                    </div>


                    {/* Price + Stock */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                        {/* Price */}
                        <div>

                            <label className="mb-2 block text-sm font-medium text-gray-300">
                                Price
                            </label>

                            <input
                                type="number"
                                name="price"
                                value={formData.price}
                                onChange={handleChange}
                                placeholder="Enter price"
                                min="0"
                                disabled={loading}
                                className="w-full rounded-xl border border-white/10 bg-[#111] px-4 py-3 text-sm text-white outline-none transition-all placeholder:text-gray-600 focus:border-[#d4af37]/60 disabled:cursor-not-allowed disabled:opacity-50"
                                required
                            />

                        </div>


                        {/* Stock */}
                        <div>

                            <label className="mb-2 block text-sm font-medium text-gray-300">
                                Stock
                            </label>

                            <input
                                type="number"
                                name="stock"
                                value={formData.stock}
                                onChange={handleChange}
                                placeholder="Enter stock"
                                min="0"
                                disabled={loading}
                                className="w-full rounded-xl border border-white/10 bg-[#111] px-4 py-3 text-sm text-white outline-none transition-all placeholder:text-gray-600 focus:border-[#d4af37]/60 disabled:cursor-not-allowed disabled:opacity-50"
                                required
                            />

                        </div>

                    </div>


                    {/* About */}
                    <div>

                        <label className="mb-2 block text-sm font-medium text-gray-300">
                            About Product
                        </label>

                        <textarea
                            name="about"
                            value={formData.about}
                            onChange={handleChange}
                            placeholder="Write something about this perfume..."
                            rows="4"
                            disabled={loading}
                            className="w-full resize-none rounded-xl border border-white/10 bg-[#111] px-4 py-3 text-sm text-white outline-none transition-all placeholder:text-gray-600 focus:border-[#d4af37]/60 disabled:cursor-not-allowed disabled:opacity-50"
                            required
                        />

                    </div>


                    {/* Buttons */}
                    <div className="flex flex-col-reverse gap-3 border-t border-white/10 pt-5 sm:flex-row sm:justify-end">

                        {/* Cancel */}
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={loading}
                            className="rounded-xl border border-white/10 px-5 py-3 text-sm font-medium text-gray-300 transition-all duration-300 hover:border-red-500/40 hover:text-red-400 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            Cancel
                        </button>


                        {/* Add Product */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex items-center justify-center gap-2 rounded-xl bg-[#d4af37] px-5 py-3 text-sm font-semibold text-black transition-all duration-300 hover:bg-[#f0d477] disabled:cursor-not-allowed disabled:opacity-60"
                        >

                            <FaPlus />

                            {loading
                                ? "Adding..."
                                : "Add Product"}

                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
};

export default AddProductDialog;