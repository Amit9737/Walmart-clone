import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaCartShopping, FaStar, FaTag } from "react-icons/fa6";
import { motion } from "framer-motion";
import axios from "axios";

export default function Content() {
  
  const [cat,setCat]=useState([]);
  const [product,setProduct]=useState([]);

  useEffect(()=>{
    axios.get(`http://localhost:5000/Category`)
    .then((res)=>{setCat(res.data)})
    .catch((err)=>{console.log("Error",err)})
  })
  useEffect(()=>{
    axios.get(`http://localhost:5000/Products`)
    .then((res)=>{setProduct(res.data)})
    .catch((err)=>{console.log("Error",err)})
  })

  return (
    <div className="bg-gray-50 min-h-screen pt-24 pb-10 p-10">
      {/* 🟡 Banner Section */}
      <motion.div
        className="relative bg-blue-600 text-white text-center py-20 mb-10 rounded-md"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <h1 className="text-4xl sm:text-5xl font-bold mb-3">Welcome to Walmart</h1>
        <p className="text-lg sm:text-xl opacity-90">
          Everything you need — all in one place.
        </p>
        <Link
          to="/Products"
          className="mt-5 inline-block bg-yellow-400 text-black px-8 py-3 rounded-full text-lg font-semibold hover:bg-yellow-500 transition"
        >
          Shop Now
        </Link>

        <div className="absolute bottom-0 left-0 right-0 h-2 bg-yellow-400"></div>
      </motion.div>

      {/* 🧩 Categories Section */}
      <div className="container mx-auto px-5 mb-14">
        <h2 className="text-3xl font-bold text-center text-blue-700 mb-8">
          Shop by Category
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {cat.map((Cat, index) => (
            <Link to='/Products'>
            <motion.div
              key={index}
              className="relative rounded-2xl overflow-hidden shadow-lg group cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <img
                src={Cat.CategoryImage}
                alt={Cat.CategoryName}
                className="w-full h-64 object-cover group-hover:opacity-90 transition"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition flex items-center justify-center">
                <h3 className="text-2xl font-semibold text-white">
                  {Cat.CategoryName}
                </h3>
              </div>
            </motion.div>
            </Link>
          ))}
        </div>
      </div>

      {/* 🌟 Featured Products Section */}
      <div className="container mx-auto px-5">
        <h2 className="text-3xl font-bold text-center text-blue-700 mb-8">
          Featured Products
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {product.map((item, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <img
                src={item.ProductImage}
                alt={item.ProductName}
                className="rounded-t-2xl w-full h-52 object-cover"
              />
              <div className="p-4 text-center">
                <h3 className="font-semibold text-lg mb-2 text-gray-800">
                  {item.ProductName}
                </h3>
                <p className="font-bold text-blue-600 text-xl">{item.Price}</p>
                <button className="mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 px-5 rounded-full transition flex items-center justify-center mx-auto gap-2">
                  <FaCartShopping /> Add to Cart
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 🏷️ Promo Section */}
      <motion.div
        className="mt-20 mx-auto max-w-4xl bg-yellow-400 text-center rounded-2xl py-10 px-5 shadow-md"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <FaTag className="mx-auto text-4xl mb-3 text-blue-700" />
        <h3 className="text-2xl font-bold text-blue-800 mb-2">
          Limited Time Offer!
        </h3>
        <p className="text-blue-800 text-lg mb-5">
          Get up to 50% off on selected electronics. Hurry up!
        </p>
        <Link
          to="/Products"
          className="bg-blue-700 text-white px-8 py-3 rounded-full hover:bg-blue-800 transition"
        >
          Explore Deals
        </Link>
      </motion.div>
    </div>
  );
}
