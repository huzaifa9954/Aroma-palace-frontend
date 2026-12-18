import React from 'react'
import Navbar from './Components/Navbar'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Footer from './Components/Footer'
import Hero from './Components/Hero'
import Registration from './PAGES/Registration'
import Login from './PAGES/Login'
import Logout from './PAGES/Logout'
import { Toaster } from "react-hot-toast";
import { useAuth } from './stores/UserContex'
import Product from './Components/Product'
import LatestProduct from './PAGES/LatestProduct'
import ErrorPage from './PAGES/ErrorPage'
import ProductId from './PAGES/ProductId'
import Cart from './Components/Cart'
import Checkout from './Components/Checkout'
import Payment from './PAGES/Payment'
import Order from './PAGES/Order'
import OrderId from './PAGES/OrderId'
// admin
import AdminDashboar from './Admin/AdminDashboard'
import AdminHome from './Admin/Pages/AdminHome'
import AdminOrders from './Admin/Pages/AdminOrders'

// Protected
import ProtectedRoute from './Components/ProtectedRoute'
import AdminRoute from './Components/AdminRoute'


const App = () => {
  const { isLogined } = useAuth()
  return (
    <>
      <Toaster position="top-right" />
      <BrowserRouter>
        <Routes>
          <Route path='/' element={
            <>
              <Navbar />
              <Hero />
              <LatestProduct />
              <Footer />
            </>
          } />
          <Route path='/registration' element={<Registration />} />
          <Route path='/login' element={<Login />} />
          <Route path='/logout' element={<Logout />} />
          <Route path='/product' element={<Product />} />
          <Route path='/product/:id' element={<ProductId />} />

          {/* Protected */}
          <Route element={<ProtectedRoute />}>
            <Route path='/cart' element={<Cart />} />
            <Route path='/checkout' element={<Checkout />} />
            <Route path='/payment/:id' element={<Payment />} />
            <Route path='/order' element={<Order />} />
            <Route path='/order/:id' element={<OrderId />} />
          </Route>
          {/* Protected end */}
          <Route path='/*' element={<ErrorPage />} />


          {/* ================= ADMIN PROTECTED ROUTES ================= */}
          <Route element={<AdminRoute />}>
            <Route path="/admin" element={<AdminDashboar />}>
              <Route
                index
                element={<AdminHome />}
              />
              <Route
                path="orders"
                element={<AdminOrders />}
              />
            </Route>
          </Route>


        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App