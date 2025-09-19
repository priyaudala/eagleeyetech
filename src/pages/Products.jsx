import React from "react";
import Mid2AI from "../components/products/Mid2AI";
import TeaTimeTelugu from "../components/products/TeaTimeTelugu";
import CloudNestPMS from "../components/products/CloudNestPMS";

const Products = () => {
  return (
    <div className="min-h-screen bg-black text-white pt-24 px-6">
      <h1 className="text-4xl font-bold text-center text-[#FD4A18] mb-10">
        Our Products
      </h1>
      <div className="grid md:grid-cols-3 gap-6">
        <Mid2AI />
        <TeaTimeTelugu />
        <CloudNestPMS />
      </div>
    </div>
  );
};

export default Products;
