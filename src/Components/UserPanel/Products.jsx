import React, { useEffect, useState } from "react";
import { FaFilter } from "react-icons/fa";
import Header from "./Header";
import Footer from "./Footer";
import axios from "axios";
import Swal from "sweetalert2";
import { useNavigate, useParams } from "react-router-dom";
export default function Products() {
  const [showFilter, setShowFilter] = useState(false);
  const [data, setData] = useState([]);
  const [cat, setCat] = useState([]);
  const { id } = useParams("");
  const navigate = useNavigate();
  useEffect(() => {
    try {
      axios.get(`http://localhost:5000/Products`).then((response) => {
        setData(response.data);
      });
    } catch (Error) {
      console.log("Error", Error);
    }
  });
  useEffect(() => {
    axios
      .get(`http://localhost:5000/Category`)
      .then((response) => {
        setCat(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  });
  // View Product
  const ViewProduct = (id) => {
    navigate(`/Products/ViewProduct/${id}`);
  };

  // Add To Whish List
  const AddtoWhishList = async(item) => {
   

    const Product = {
      ProductImage: item.ProductImage,
      ProductName: item.ProductName,
      Price: item.Price,
    };

    axios.post(`http://localhost:5000/WhishList/`,Product)
    .then(()=>{Swal.fire("Good!","Item Added to WhishList !","success")})
    .catch((err)=>{console.log("Error",err)})
    navigate("/WhishList");
  };

  return (
    <>
      <Header />
      {/* Page Container */}
      <div className="flex flex-col md:flex-row bg-gray-50 min-h-screen mt-18">
        {/* Sidebar */}
        <div
          className={`${
            showFilter ? "block" : "hidden"
          } md:block w-full md:w-1/4 bg-white p-5 border-r shadow-sm`}
        >
          <h2 className="text-xl font-bold mb-4 text-blue-700 flex items-center gap-2">
            <FaFilter /> Filters
          </h2>

          {/* Category Filter */}
          <div className="mb-6">
            <h3 className="font-semibold mb-2">Category</h3>
            <ul className="space-y-2 text-gray-700">
              {cat &&
                cat.map((items) => {
                  return (
                    <>
                      <li key={items.id}>
                        <button
                          type="button"
                          className="p-2 hover:bg-gray-200 w-full rounded-full text-left px-3"
                        >
                          {items.CategoryName}
                        </button>
                      </li>
                    </>
                  );
                })}
            </ul>
          </div>
        </div>

        {/* Product Section */}
        <div className="flex-1 p-5">
          {/* Mobile Filter Toggle */}
          <div className="flex justify-between items-center mb-5 md:hidden">
            <h1 className="text-2xl font-bold text-blue-800">All Products</h1>
            <button
              onClick={() => setShowFilter(!showFilter)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700"
            >
              <FaFilter />
            </button>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.map((item) => (
              <div
                key={item.id}
                className="bg-white p-4 rounded-2xl shadow-md hover:shadow-xl transition duration-300 transform hover:-translate-y-2"
              >
                <img
                  src={item.ProductImage}
                  alt={item.ProductName}
                  className="w-auto h-auto object-cover rounded-xl mb-4 p-2"
                />
                <h3 className="text-lg font-semibold text-gray-800">
                  {item.ProductName}
                </h3>
                <p className="text-blue-700 font-bold mt-1">
                  <span>Rs.{item.Price}</span>
                  <span className="mx-3">{item.Discount}off</span>
                </p>
                <p className="text-sm text-gray-500 mb-3">{item.Category}</p>
                <div className="flex items-center">
                  <button
                    className="w-full bg-blue-700 text-white py-2 rounded-xl hover:bg-blue-800 transition mx-1"
                    onClick={() => {
                      ViewProduct(item.id);
                    }}
                  >
                    View Product
                  </button>
                  <button className="w-full bg-blue-700 text-white py-2 rounded-xl hover:bg-blue-800 transition mx-1" onClick={()=>{AddtoWhishList(item)}}>
                    Add to Whishlist
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
