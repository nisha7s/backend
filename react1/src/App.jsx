import { Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Home from "./Home";
// import Products from "./Products";
import ProductDetails from "./ProductDetails";
import Products from "./Product";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />

        {/* useParams */}
        <Route path="/product/:id" element={<ProductDetails />} />
      </Routes>
    </>
  );
}

export default App;