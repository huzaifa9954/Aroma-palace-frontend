import React, { useState } from 'react'
import { useProduct } from '../stores/ProductContex'
import Navbar from './Navbar'
import Footer from './Footer'
import ProductCard from '../Cards.jsx/ProductCard'

const Product = () => {
  const {
    product,
    search,
    setsearch,
    categories,
    category,
    setcategory,
    brand,
    setbrand,
    price,
    setprice,
    brands,
  } = useProduct()

  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const clearFilter = () => {
    setsearch("")
    setprice("")
    setcategory("")
    setbrand("")
  }

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[#080808] px-4 py-8 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mx-auto mb-8 max-w-7xl">
          <p className="mb-2 text-sm uppercase tracking-[0.35em] text-[#d4af37]">
            AROMA PALACE
          </p>

          <h1 className="font-serif text-4xl font-bold text-white sm:text-5xl">
            Our Collection
          </h1>

          <p className="mt-3 max-w-xl text-gray-400">
            Discover premium fragrances carefully selected for your style.
          </p>
        </div>

        {/* Mobile Filter Button */}
        <div className="mx-auto mb-6 max-w-7xl lg:hidden">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="w-full rounded-xl border border-[#d4af37]/40 bg-[#111] px-5 py-3 font-semibold text-[#d4af37] transition hover:bg-[#d4af37] hover:text-black"
          >
            {isSidebarOpen ? "✕ Close Filters" : "☰ Open Filters"}
          </button>
        </div>

        <div className="mx-auto flex max-w-7xl flex-col gap-8 lg:flex-row">

          {/* Sidebar */}
          <aside
            className={`
              ${isSidebarOpen ? "block" : "hidden"}
              lg:block
              w-full lg:w-72
              shrink-0
            `}
          >
            <div className="rounded-2xl border border-[#d4af37]/20 bg-[#101010] p-5 shadow-xl lg:sticky lg:top-24">

              {/* Filter Heading */}
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-white">
                    Filters
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Find your perfect fragrance
                  </p>
                </div>

                <button
                  onClick={() => setIsSidebarOpen(false)}
                  className="text-xl text-gray-500 transition hover:text-[#d4af37] lg:hidden"
                >
                  ✕
                </button>
              </div>

              <div className="my-5 h-px bg-white/10" />

              {/* Search */}
              <div className="mb-6">
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#d4af37]">
                  Search
                </label>

                <input
                  type="text"
                  placeholder="Search product..."
                  value={search}
                  onChange={(e) => setsearch(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-[#080808] px-3 py-3 text-sm text-white outline-none placeholder:text-gray-600 transition focus:border-[#d4af37]"
                />
              </div>

              {/* Category */}
              <div className="mb-6">
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#d4af37]">
                  Category
                </label>

                <select
                  value={category}
                  onChange={(e) => setcategory(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-[#080808] px-3 py-3 text-sm text-white outline-none transition focus:border-[#d4af37]"
                >
                  <option value="">All Categories</option>

                  {categories.map((e) => {
                    return (
                      <option value={e} key={e}>
                        {e}
                      </option>
                    )
                  })}
                </select>
              </div>

              {/* Brand */}
              <div className="mb-6">
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#d4af37]">
                  Brand
                </label>

                <select
                  value={brand}
                  onChange={(e) => setbrand(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-[#080808] px-3 py-3 text-sm text-white outline-none transition focus:border-[#d4af37]"
                >
                  <option value="">All Brands</option>

                  {brands.map((e) => {
                    return (
                      <option value={e} key={e}>
                        {e}
                      </option>
                    )
                  })}
                </select>
              </div>

              {/* Price */}
              <div className="mb-6">
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#d4af37]">
                  Sort By Price
                </label>

                <select
                  value={price}
                  onChange={(e) => setprice(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-[#080808] px-3 py-3 text-sm text-white outline-none transition focus:border-[#d4af37]"
                >
                  <option value="">Select Price</option>

                  <option value="low to high">
                    Low to High
                  </option>

                  <option value="high to low">
                    High to Low
                  </option>
                </select>
              </div>

              {/* Clear */}
              <button
                className="w-full rounded-lg border border-[#d4af37]/50 py-3 text-sm font-semibold uppercase tracking-wider text-[#d4af37] transition hover:bg-[#d4af37] hover:text-black"
                onClick={clearFilter}
              >
                Clear Filters
              </button>

            </div>
          </aside>

          {/* Main Products */}
          <main className="min-w-0 flex-1">

            {/* Product Count */}
            <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
              <h2 className="font-serif text-2xl font-semibold text-white">
                All Products
              </h2>

              <span className="rounded-full border border-[#d4af37]/30 bg-[#111] px-4 py-1.5 text-sm text-[#d4af37]">
                {product?.length || 0} Products
              </span>
            </div>

            {/* Products */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">

              {product && product.length > 0 ? (
                product.map((e) => (
                  <ProductCard
                    key={e._id}
                    product={e}
                    latest="no"
                  />
                ))
              ) : (
                <div className="col-span-full flex min-h-64 items-center justify-center rounded-2xl border border-[#d4af37]/10 bg-[#101010]">
                  <p className="text-lg text-gray-500">
                    No Product Yet
                  </p>
                </div>
              )}

            </div>

          </main>

        </div>
      </div>

      <Footer />
    </>
  )
}

export default Product

