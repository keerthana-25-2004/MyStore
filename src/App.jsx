
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import ProductLists from "./pages/ProductLists";
import ProductDetails from "./pages/ProductDetails";
import AddToCart from "./pages/AddToCart"



function App() {
  return (
    <>
      <Header />
      <Routes>

        <Route path="/" element={<ProductLists />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<AddToCart />} />
      </Routes>
    </>
  );
}

export default App;

