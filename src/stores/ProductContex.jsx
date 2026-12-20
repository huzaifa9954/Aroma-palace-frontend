import { createContext, useContext, useEffect, useState } from "react";

export const ProductContex = createContext()


export const ProductProvider = ({ children }) => {
    const [product, setproduct] = useState([])
    const [newProduct, setnewProduct] = useState([])
    const [search, setsearch] = useState("")
    const [category, setcategory] = useState("")
    const [brand, setbrand] = useState("")
    const [price, setprice] = useState("")
    const [categories, setcategories] = useState([])
    const [brands, setbrands] = useState([])


    async function fetchProduct() {
        try {
            const response = await fetch( `${import.meta.env.VITE_API_URL}/v1/product/all?search=${search}&category=${category}&brand=${brand}&sortByPrice=${price}`, {
                method: "GET"
            })
            const data = await response.json()
            setproduct(data.products)
            setnewProduct(data.newProduct)
            setcategories(data.categories)
            setbrands(data.brands)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        fetchProduct()
    }, [search, category, price, brand])


    // id product
    const [productid, setproductid] = useState([])
    const [relatedProduct, setrelatedProduct] = useState([])

    async function fetchProductId(id) {
        try {
            const response = await fetch( `${import.meta.env.VITE_API_URL}/v1/product/${id}`, {
                method: "GET"
            })
            const data = await response.json()
            setproductid(data.product)
            setrelatedProduct(data.relatedProduct)
        } catch (error) {
            console.log(error)
        }
    }
    return (
        <ProductContex.Provider value={{
            product, newProduct,fetchProduct,
            search, setsearch, brands, categories, category, setcategory, brand, setbrand, price, setprice,
            fetchProductId,productid,relatedProduct

        }}>
            {children}
        </ProductContex.Provider>
    )
}


export const useProduct = () => {
    return useContext(ProductContex)
}