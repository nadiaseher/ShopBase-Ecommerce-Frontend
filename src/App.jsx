import { BrowserRouter, Routes, Route } from "react-router-dom";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import Product from "./components/Product";
import Categories from "./components/Categories";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import ProductDetails from "./pages/ProductDetails";
import Checkout from "./pages/Checkout";
function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/products"
          element={
            <>
              <Navbar />
              <Product />
              <Footer />
            </>
          }
        />

        <Route
          path="/categories"
          element={
            <>
              <Navbar />
              <Categories />
              <Footer />
            </>
          }
        />

        <Route
          path="/cart"
          element={
            <>
              <Navbar />
              <Cart />
              <Footer />
            </>
          }
        />

        <Route
          path="/wishlist"
          element={
            <>
              <Navbar />
              <Wishlist />
              <Footer />
            </>
          }
        />
        <Route
  path="/products/:id"
  element={
    <>
      <Navbar />
      <ProductDetails />
      <Footer />
    </>
  }
/>
<Route
  path="/contact"
  element={
    <>
      <Navbar />
      <Contact />
      <Footer />
    </>
  }
/>
<Route
  path="/checkout"
  element={
    <>
      <Navbar />
      <Checkout />
      <Footer />
    </>
  }
/>

      </Routes>

    </BrowserRouter>
  );
}

export default App;