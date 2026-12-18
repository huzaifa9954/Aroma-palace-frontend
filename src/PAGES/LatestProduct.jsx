import React from "react";
import { useProduct } from "../stores/ProductContex";
import ProductCard from "../Cards.jsx/ProductCard";

const LatestProduct = () => {
    const { newProduct } = useProduct();

    return (
        <>
            <div className="p-8">
                {newProduct && newProduct.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {newProduct.map((e) => {
                            return (
                                <ProductCard
                                    key={e._id}
                                    product={e}
                                    latest={"yes"}
                                />
                            );
                        })}
                    </div>
                ) : (
                    <p className="text-center text-gray-400 py-10">
                        No Product Yet
                    </p>
                )}
            </div>
        </>
    );
};

export default LatestProduct;

