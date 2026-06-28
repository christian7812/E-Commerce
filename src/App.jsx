import Home from "./Home"
import Navbar from "./Navbar"
import { Route, Routes } from "react-router-dom"
import Product from "./Product"
import Cart from "./Cart"
import LogIn from "./LogIn"
import { CartProvider } from "./CartContext"

function App() {
  
  return (
    <CartProvider>
       <Navbar />  

       <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/products" element={<Product/>} />
        <Route path="/cart" element={<Cart/>} />
        <Route path="/login" element={<LogIn />} />
       </Routes>
    </CartProvider>
  )
}

export default App
