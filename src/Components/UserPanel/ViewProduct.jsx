import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Footer from "./Footer";
import Header from "./Header";
import Swal from "sweetalert2";

export default function ViewProduct() {
  const [quantity, setQuantity] = useState(1);
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/Products/${id}`);
        setData(response.data);
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };
    fetchProduct();
  }, [id]);

  const AddtoCart = async () => {
    if (!data) return;

    const item = {
      ProductImage: data.ProductImage,
      ProductName: data.ProductName,
      Price: data.Price,
      Quantity: quantity,
    };

    try {
      await axios.post(`http://localhost:5000/Cart`, item);
      Swal.fire("Success!", "Item added to cart!", "success");
      navigate("/Cart");
    } catch (error) {
      console.error("Error adding to cart:", error);
      Swal.fire("Oops!", "Something went wrong!", "error");
    }
  };

  if (!data) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center text-gray-600 text-lg">
          Loading product details...
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="my-20"></div>
      <div className="bg-gray-50 py-8">
        <div className="max-w-6xl mx-auto bg-white p-6 rounded-xl shadow-md">
          <div className="flex flex-col md:flex-row gap-10">
            <div className="flex-1 flex justify-center items-center">
              <img
                src={data.ProductImage}
                alt={data.ProductName}
                className="w-80 h-80 object-contain rounded-lg shadow-sm"
              />
            </div>

            <div className="flex-1 space-y-4">
              <h1 className="text-3xl font-bold text-blue-700">
                {data.ProductName}
              </h1>
              <p className="text-xl text-gray-500">{data.Category}</p>
              <p className="text-2xl font-semibold text-gray-800">
                Rs. {data.Price}
              </p>
              <p className="text-gray-600 leading-relaxed">{data.Description}</p>
              <p className="text-gray-700 font-medium">
                <span className="font-semibold">Brand:</span> {data.BrandName}
              </p>
              {data.Discount && (
                <p className="text-green-600 font-semibold">
                  Discount: {data.Discount}%
                </p>
              )}

              {/* Quantity & Buttons */}
              <div className="flex items-center gap-4 mt-4">
                <button
                  className="bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-800 transition"
                  onClick={AddtoCart}
                >
                  Add to Cart
                </button>

                <button className="bg-yellow-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-yellow-600 transition">
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
