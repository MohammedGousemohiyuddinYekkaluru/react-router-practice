import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link, Outlet } from "react-router-dom";
import Navbar2 from "../components/Navbar2";

const Products = () => {
  return (
    <>
      <Navbar />
      <Navbar2 />
      <div className="flex items-center text-2xl justify-center gap-20 py-4">
        <p className="cursor-pointer">
          <Link to="/products/mens">Men</Link>
        </p>
        <p className="cursor-pointer">
          <Link to="/products/womens">Women</Link>
        </p>
        <p className="cursor-pointer">
          <Link to="/products/kids">Kids</Link>
        </p>
      </div>
      <Footer />
      <Outlet />
    </>
  );
};

export default Products;
