import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import { Route, Routes } from "react-router-dom";
import Products from "../Pages/Products";
import Home from "../pages/Home";
import AddProduct from "../Pages/AddProduct";
import ProductDetails from "../Pages/ProductDetails";

function App() {
  return (
    <>
      <div className="App">
        <Navbar />
        <div className="row">
          <div className="col-2 sidebar">
            <Sidebar />
          </div>
          <div className="col-10">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="products" element={<Products />} />
              <Route path="products/add" element={<AddProduct />} />
              <Route path="products/:productId" element={<ProductDetails />} />
            </Routes>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
