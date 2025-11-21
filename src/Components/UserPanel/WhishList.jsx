import React, { useEffect, useState } from "react";
import { FaHeart, FaTrash } from "react-icons/fa";
import Header from "./Header";
import Footer from "./Footer";
import axios from "axios";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";

export default function Wishlist() {
 
  const [data,setData]=useState([]);
  useEffect(()=>{
    axios.get(`http://localhost:5000/WhishList`)
    .then((res)=>{setData(res.data)})
    .catch((err)=>{console.log("Error",err)})
  },[data])

  const removeFromWishlist = (id) => {
    try{
        axios.delete(`http://localhost:5000/WhishList/${id}`)
        .then(()=>{
          Swal.fire("Good!","Item Deleted !","success")
        })
        .catch((err)=>{console.log("Error",err)})
    }
    catch(error){
      console.log("Error",error)
    }
  };

  return (
    <>
    <Header/>
    <div className="bg-gray-100 h-10"></div>
      <div className=" bg-gray-100 py-10 px-5">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold text-blue-700 mb-6 flex items-center">
            <FaHeart className="mr-3 text-red-500" /> My Wishlist
          </h1>

          {data.length === 0 ? (
            <div className="text-center mt-20">
              <FaHeart className="text-6xl text-gray-300 mx-auto mb-4" />
              <h2 className="text-gray-600 text-xl">Your wishlist is empty!</h2>
              <p className="text-gray-500 mt-2">
                Browse <Link to='/Products' className="text-blue-500">Products</Link> and add your favorites here.
              </p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
              {data.map((item) => (
                <div
                  key={item.id}
                  className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl transition duration-300"
                >
                  <img
                    src={item.ProductImage}
                    alt={item.ProductName}
                    className="w-full h-56 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-semibold text-lg text-gray-800 mb-2">
                      {item.ProductName}
                    </h3>
                    <p className="text-blue-700 font-bold mb-3">
                      ${item.Price}
                    </p>

                    <div className="flex justify-between items-center">
                      <button
                        onClick={() => {removeFromWishlist(item.id)}}
                        className="flex items-center gap-2 bg-red-100 text-red-600 px-3 py-1 rounded-md hover:bg-red-200 transition duration-300"
                      >
                        <FaTrash /> Remove
                      </button>
                      <button className="bg-blue-700 text-white px-3 py-1 rounded-md hover:bg-blue-800 transition duration-300">
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer/>
    </>
  );
}
