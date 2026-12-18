import React, { useEffect } from 'react'
import { useProduct } from '../stores/ProductContex'
import { useParams } from 'react-router-dom'
import Navbar from '../Components/Navbar'
import ProductCard from '../Cards.jsx/ProductCard'
import { useCart } from '../stores/CartContexAPI'

const ProductId = () => {
    const { fetchProductId, productid, relatedProduct } = useProduct()
    const { id } = useParams()

    useEffect(() => {
        fetchProductId(id)
    }, [id])

    const { addToCart } = useCart()


    const addtoCartHandler = () => {
        addToCart({
            product: productid._id
        })
    }

    

    return (
        <>
            <Navbar />

            {/* Product Section */}
            <section className="min-h-screen bg-[#080808] px-4 py-10 sm:px-6 md:py-14 lg:px-10">
                <div className="mx-auto max-w-7xl">

                    {/* Product Details */}
                    <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-[#d4af37]/20 bg-[#101010] shadow-[0_20px_60px_rgba(0,0,0,0.5)] md:grid-cols-2">

                        {/* Image */}
                        <div className="relative flex min-h-[400px] items-center justify-center overflow-hidden bg-[#0b0b0b] p-8 sm:min-h-[500px] md:min-h-[600px]">

                            {/* Gold Glow */}
                            <div className="absolute h-72 w-72 rounded-full bg-[#d4af37]/5 blur-3xl"></div>

                            {productid.image && (
                                <img
                                    src={productid.image.url}
                                    alt={productid.title}
                                    className="relative z-10 h-full max-h-[540px] w-full max-w-[500px] object-contain transition duration-700 hover:scale-105"
                                />
                            )}

                        </div>


                        {/* Product Details */}
                        <div className="flex flex-col justify-center border-t border-[#d4af37]/10 p-7 sm:p-10 md:border-l md:border-t-0 lg:p-14">

                            {/* Brand */}
                            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-[#d4af37]">
                                {productid.brand}
                            </p>

                            {/* Title */}
                            <h1 className="mt-4 font-serif text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                                {productid.title}
                            </h1>

                            {/* Gold Line */}
                            <div className="mt-6 h-[2px] w-16 bg-[#d4af37]"></div>

                            {/* About */}
                            <p className="mt-7 text-base leading-8 text-gray-400 sm:text-lg">
                                {productid.about}
                            </p>

                            {/* Price */}
                            <div className="mt-8">
                                <p className="text-xs uppercase tracking-[0.25em] text-gray-500">
                                    Price
                                </p>

                                <h2 className="mt-2 font-serif text-3xl font-bold text-[#d4af37] sm:text-4xl">
                                    Rs. {productid.price}
                                </h2>
                            </div>

                            {/* Stock */}
                            <div className="mt-7">
                                {
                                    productid.stock <= 0
                                        ?
                                        <p className="inline-flex items-center rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2 text-sm font-semibold text-red-400">
                                            ● &nbsp; Out of Stock
                                        </p>
                                        :
                                        <p className="inline-flex items-center rounded-full border border-green-500/30 bg-green-500/10 px-5 py-2 text-sm font-semibold text-green-400">
                                            ● &nbsp; In Stock
                                        </p>
                                }
                            </div>

                            {/* Add To Cart */}
                            {
                                productid.stock > 0 &&
                                <button
                                    onClick={addtoCartHandler}
                                    className="mt-8 w-full rounded-xl border border-[#d4af37] bg-[#d4af37] px-7 py-4 text-sm font-bold uppercase tracking-wider text-black transition-all duration-300 hover:bg-transparent hover:text-[#d4af37] active:scale-95 sm:w-fit sm:min-w-[240px]"
                                >
                                    Add to Cart
                                </button>
                            }

                        </div>

                    </div>


                    {/* Related Products */}
                    <div className="mt-20 sm:mt-24">

                        {
                            relatedProduct?.length > 0 &&
                            <div>

                                {/* Heading */}
                                <div className="mb-10 text-center">
                                    <p className="text-xs font-semibold uppercase tracking-[0.4em] text-[#d4af37]">
                                        You May Also Like
                                    </p>

                                    <h2 className="mt-3 font-serif text-3xl font-bold text-white sm:text-4xl">
                                        Related Products
                                    </h2>

                                    <div className="mx-auto mt-4 h-[2px] w-16 bg-[#d4af37]"></div>
                                </div>


                                {/* Products */}
                                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

                                    {
                                        relatedProduct.map((e) => (
                                            <ProductCard
                                                key={e._id}
                                                product={e}
                                            />
                                        ))
                                    }

                                </div>

                            </div>
                        }

                    </div>

                </div>
            </section>
        </>
    )
}

export default ProductId

