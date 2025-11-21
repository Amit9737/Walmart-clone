import React, { useEffect, useState } from "react";
import Header from "./Header";
import Footer from "./Footer"
import axios from "axios";
import Swal from "sweetalert2";
export default function Cart() {
  const [data, setData] = useState([]);

  useEffect(()=>{
    axios.get(`http://localhost:5000/Cart`)
    .then((res)=>{setData(res.data)})
    .catch((error)=>{console.log("Error",error)})
  },[data])
  const increaseQty = (id) => {
    setData(
      data.map((item) =>
        item.id === id ? { ...item, Quantity: item.Quantity + 1 } : item
      )
    );
  };

  const decreaseQty = (id) => {
    setData(
      data.map((item) =>
        item.id === id && item.Quantity > 1
          ? { ...item, Quantity: item.Quantity - 1 }
          : item
      )
    );
  };

  const removeItem = (id) => {
    try{
      axios.delete(`http://localhost:5000/Cart/${id}`)
      .then(()=>{
        Swal.fire("Good!","Item Deleted !","success");
      });
    }
    catch(error){
      console.log("Error",error)
    }
  };

  const totalPrice = data.reduce(
    (total, item) => total + item.price * item.Quantity,
    0
  );

  return (
    <>
    <Header />
    <div className="bg-gray-50 h-30" ></div>
    <div className="bg-gray-50">
      <div className="max-w-6xl mx-auto p-4 bg-white shadow-md rounded-lg">
        <h1 className="text-3xl font-bold text-blue-700 mb-6 text-center">
           Your Cart
        </h1>

        {data.length === 0 ? (
          <p className="text-center text-gray-600">Your cart is empty!</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Left Section - Cart Items */}
            <div className="md:col-span-2 space-y-4">
              {data.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col md:flex-row items-center justify-between border p-4 rounded-lg shadow-sm hover:shadow-md transition"
                >
                  <div className="flex items-center space-x-4">
                    <img
                      src={item.ProductImage}
                      alt={item.ProductName}
                      className="w-24 h-24 object-cover rounded-md"
                    />
                    <div>
                      <h2 className="font-semibold text-lg">{item.ProductName}</h2>
                      <p className="text-gray-500">Rs.{item.Price}</p>
                    </div>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center mt-3 md:mt-0 space-x-3">
                    <button
                      onClick={() => decreaseQty(item.id)}
                      className="bg-gray-200 px-3 py-1 rounded-full hover:bg-gray-300"
                    >
                      -
                    </button>
                    <span className="font-semibold">{item.Quantity}</span>
                    <button
                      onClick={() => increaseQty(item.id)}
                      className="bg-gray-200 px-3 py-1 rounded-full hover:bg-gray-300"
                    >
                      +
                    </button>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-red-500 hover:underline mt-3 md:mt-0"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            {/* Right Section - Summary */}
            <div className="border rounded-lg p-6 bg-gray-100 shadow-sm">
              <h2 className="text-xl font-bold mb-4 text-gray-700">
                Order Summary
              </h2>
              <div className="flex justify-between text-gray-600 mb-2">
                <span>Subtotal</span>
                <span>Rs.{totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600 mb-2">
                <span>Shipping</span>
                <span>Rs.10.00</span>
              </div>
              <hr className="my-2" />
              <div className="flex justify-between text-lg font-semibold text-gray-800 mb-4">
                <span>Total</span>
                <span>Rs.{(totalPrice + 10).toFixed(2)}</span>
              </div>
              <button className="w-full bg-blue-700 text-white py-2 rounded-lg font-semibold hover:bg-blue-800 transition">
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
    <div className="bg-gray-50 h-10"></div>
    <Footer/>
    </>
  );
}
