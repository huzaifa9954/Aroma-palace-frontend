import React, { useEffect, useState } from "react";
import { FaTimes, FaEdit, FaImage } from "react-icons/fa";
import toast from "react-hot-toast";

const EditProductDialog = ({
    product,
    onClose,
    onUpdated,
}) => {

    const [loading, setLoading] = useState(false);
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState("");
    const [formData, setFormData] = useState({
        title: "",
        about: "",
        category: "",
        price: "",
        stock: "",
        brand: "",
    });


    // Product data modal mein show karna
    useEffect(() => {

        if (product) {

            setFormData({
                title: product.title || "",
                about: product.about || "",
                category: product.category || "",
                price: product.price || "",
                stock: product.stock || "",
                brand: product.brand || "",
            });

            setPreview(product.image?.url || "");
            setImage(null);
        }

    }, [product]);


    // Input change
    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));

    };

    const handleImage = (e) => {

        const file = e.target.files[0];

        if (!file) {
            return;
        }

        setImage(file);

        const imageUrl = URL.createObjectURL(file);

        setPreview(imageUrl);
    };


    // Update Product
  const handleSubmit = async (e) => {

    e.preventDefault();

    const token = localStorage.getItem("token");

    if (!token) {
        toast.error("Please login first");
        return;
    }

    try {

        setLoading(true);

        // -----------------------------
        // 1. Update Product Information
        // -----------------------------

        const response = await fetch(
             `${import.meta.env.VITE_API_URL}/v1/product/${product._id}`,
            {
                method: "PUT",

                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json",
                },

                body: JSON.stringify({
                    title: formData.title,
                    about: formData.about,
                    category: formData.category,
                    price: formData.price,
                    stock: formData.stock,
                    brand: formData.brand,
                }),
            }
        );

        const result = await response.json();

        if (!response.ok) {

            toast.error(
                result.message || "Product update nahi hua"
            );

            return;
        }


        // -----------------------------
        // 2. Update Image
        // -----------------------------

        if (image) {

            const imageData = new FormData();

            imageData.append("file", image);

            const imageResponse = await fetch(
                 `${import.meta.env.VITE_API_URL}/v1/product/${product._id}`,
                {
                    method: "POST",

                    headers: {
                        Authorization: `Bearer ${token}`,
                    },

                    body: imageData,
                }
            );

            const imageResult = await imageResponse.json();

            if (!imageResponse.ok) {

                toast.error(
                    imageResult.message || "Image update nahi hui"
                );

                return;
            }

        }


        // -----------------------------
        // Success
        // -----------------------------

        toast.success("Product updated successfully!");

        await onUpdated();


    } catch (error) {

        console.log(
            "Update Product Error:",
            error
        );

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
                            Edit Product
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

                    {/* Product Image */}

                    <div>

                        <label className="mb-2 block text-sm font-medium text-gray-300">
                            Product Image
                        </label>

                        <div className="overflow-hidden rounded-xl border border-white/10 bg-[#111]">

                            {preview && (
                                <img
                                    src={preview}
                                    alt={product?.title}
                                    className="h-64 w-full object-cover"
                                />
                            )}

                            <label className="flex cursor-pointer items-center justify-center gap-2 border-t border-white/10 px-4 py-4 text-sm font-medium text-[#d4af37] transition-all duration-300 hover:bg-[#d4af37]/10">

                                <FaImage />

                                {image ? "Change Selected Image" : "Choose New Image"}

                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImage}
                                    disabled={loading}
                                    className="hidden"
                                />

                            </label>

                        </div>

                        {image && (
                            <p className="mt-2 text-xs text-gray-500">
                                Selected: {image.name}
                            </p>
                        )}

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
                            disabled={loading}
                            className="w-full rounded-xl border border-white/10 bg-[#111] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-600 focus:border-[#d4af37]/60 disabled:cursor-not-allowed disabled:opacity-50"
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
                                disabled={loading}
                                className="w-full rounded-xl border border-white/10 bg-[#111] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-600 focus:border-[#d4af37]/60 disabled:cursor-not-allowed disabled:opacity-50"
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
                                disabled={loading}
                                className="w-full rounded-xl border border-white/10 bg-[#111] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-600 focus:border-[#d4af37]/60 disabled:cursor-not-allowed disabled:opacity-50"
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
                                min="0"
                                disabled={loading}
                                className="w-full rounded-xl border border-white/10 bg-[#111] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-600 focus:border-[#d4af37]/60 disabled:cursor-not-allowed disabled:opacity-50"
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
                                min="0"
                                disabled={loading}
                                className="w-full rounded-xl border border-white/10 bg-[#111] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-600 focus:border-[#d4af37]/60 disabled:cursor-not-allowed disabled:opacity-50"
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
                            rows="4"
                            disabled={loading}
                            className="w-full resize-none rounded-xl border border-white/10 bg-[#111] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-600 focus:border-[#d4af37]/60 disabled:cursor-not-allowed disabled:opacity-50"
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



                        {/* Update */}

                        <button
                            type="submit"
                            disabled={loading}
                            className="flex items-center justify-center gap-2 rounded-xl bg-[#d4af37] px-5 py-3 text-sm font-semibold text-black transition-all duration-300 hover:bg-[#f0d477] disabled:cursor-not-allowed disabled:opacity-60"
                        >

                            <FaEdit />

                            {loading
                                ? "Updating..."
                                : "Update Product"}

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );
};


export default EditProductDialog;