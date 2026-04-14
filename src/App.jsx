import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Home from "./pages/Home";
import Watches from "./pages/Watches";
import Collections from "./pages/Collections";
import Contact from "./pages/Contact";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import CartSidebar from "./components/CartSidebar/CartSidebar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import Orders from "./pages/Orders";
import ProtectedRoute from "./components/ProtectedRoute";
import Footer from "./components/Footer/Footer";
import CollectionPage from "./pages/CollectionPage";
import Wishlist from "./pages/Wishlist";
import Checkout from "./pages/Checkout";
import AdminSupport from "./pages/AdminSupport";
import AdminRoute from "./components/AdminRoute";
import OrderSuccess from "./pages/OrderSuccess";

function App() {
  return (
    <>
      <Navbar />
      <CartSidebar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/watches" element={<Watches />} />
        <Route path="/collections" element={<Collections />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />}/>
        <Route path="/cartSidebar" element={<CartSidebar />}/>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/profile" element={<ProtectedRoute> <Profile /> </ProtectedRoute>}/>

        <Route path="/collections/:name" element={<CollectionPage />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/checkout" element={<Checkout />}/>

        <Route path="/admin/support" element={<AdminRoute><AdminSupport /></AdminRoute>}/>
        
        <Route path="/order-success" element={<OrderSuccess />} />
        <Route path="/orders" element={<Orders />} />
      </Routes>
      
      <Footer />
      </>
  );
}

export default App;