import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "./firebase";

import Navbar from "./components/Navbar";
import CartMessage from "./components/CartMessage";
import CataloguePage from "./pages/CataloguePage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import HomePage from "./pages/HomePage";
import ConfirmationPage from "./pages/ConfirmationPage";
import OrderHistory from "./pages/OrderHistory";
import BookDetails from "./pages/BookDetails";

function App() {
  const [user] = useAuthState(auth);

  return (
    <BrowserRouter>
      <Navbar />
      <CartMessage />
      
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/catalogue" element={<CataloguePage />} />
        <Route path="/catalogue/:category" element={<CataloguePage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/book/:id" element={<BookDetails />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/confirmation" element={<ConfirmationPage/>} />
        <Route path="/orders" element={<OrderHistory />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;