import { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";

export const CartContex = createContext();

export const CartProvider = ({ children }) => {
    const [totalItem, settotalItem] = useState(0);
    const [subTotal, setsubTotal] = useState(0);
    const [cart, setcart] = useState([]);

    // =========================
    // Fetch Cart
    // =========================
    async function fetchCart() {
        const token = localStorage.getItem("token");

        if (!token) {
            setcart([]);
            setsubTotal(0);
            settotalItem(0);
            return;
        }

        try {
            const response = await fetch(
                 `${import.meta.env.VITE_API_URL}/v1/cart/all`,
                {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setcart([]);
                setsubTotal(0);
                settotalItem(0);
                return;
            }

            setcart(data.cart || []);
            setsubTotal(data.subTotal || 0);
            settotalItem(data.sumOfQuantity || 0);

        } catch (error) {
            console.log("Fetch Cart Error:", error);

            setcart([]);
            setsubTotal(0);
            settotalItem(0);
        }
    }

    useEffect(() => {
        fetchCart();
    }, []);


    // =========================
    // Add To Cart
    // =========================
    async function addToCart({ product }) {
        const token = localStorage.getItem("token");

        if (!token) {
            toast.error("Please login first");
            return;
        }

        try {
            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/v1/cart/add`,
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        product: product,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                toast.error(data.message || "Failed to add product");
                return;
            }

            await fetchCart();

            toast.success(data.message || "Product added to cart");

        } catch (error) {
            console.log("Add Cart Error:", error);
            toast.error("Something went wrong");
        }
    }


    // =========================
    // Update Cart Quantity
    // =========================
    async function updateCart(action, id) {
        const token = localStorage.getItem("token");

        if (!token) {
            toast.error("Please login first");
            return;
        }

        try {
            const response = await fetch(
                 `${import.meta.env.VITE_API_URL}/v1/cart/update?action=${action}`,
                {
                    method: "PUT",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        id: id,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                toast.error(data.message || "Unable to update cart");
                return;
            }

            await fetchCart();

        } catch (error) {
            console.log("Update Cart Error:", error);
            toast.error("Something went wrong");
        }
    }


    // =========================
    // Remove From Cart
    // =========================
    async function removeFromCart(id) {
        const token = localStorage.getItem("token");

        if (!token) {
            toast.error("Please login first");
            return;
        }

        try {
            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/v1/cart/remove/${id}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = await response.json();

            if (!response.ok) {
                toast.error(data.message || "Unable to remove product");
                return;
            }

            await fetchCart();

            toast.success(data.message || "Product removed from cart");

        } catch (error) {
            console.log("Remove Cart Error:", error);
            toast.error("Something went wrong");
        }
    }


    return (
        <CartContex.Provider
            value={{
                cart,
                totalItem,
                subTotal,
                fetchCart,
                addToCart,
                updateCart,
                removeFromCart,
            }}
        >
            {children}
        </CartContex.Provider>
    );
};


export const useCart = () => {
    return useContext(CartContex);
};