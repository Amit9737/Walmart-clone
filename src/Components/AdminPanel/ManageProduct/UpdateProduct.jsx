import React, { useState, useRef, useEffect } from "react";
import { FaUserPlus, FaEdit, FaTrash, FaSearch } from "react-icons/fa";
import AdminHeader from "../AdminHeader";
import AdminFooter from "../AdminFooter";
import Footer from "../../UserPanel/Footer";
import AdminNavHeader from "../AdminNavHeader";
import axios from "axios";
import Swal from "sweetalert2";
import { title } from "framer-motion/client";
import { useParams, useNavigate } from "react-router-dom";

export default function UpdateProduct() {
  const [data, setData] = useState([]);
  const [CatName, setCatName] = useState([]);
  var Index = 1;
  const {id}=useParams("");
  const navigate = useNavigate();
  const ProductName = useRef("");
  const Category = useRef("");
  const Price = useRef("");
  const Description = useRef("");
  const Quantity = useRef("");
  const ProductImage = useRef("");
  const BrandName = useRef("");
  const Discount = useRef("");

  useEffect(() => {
    try {
      axios.get(`http://localhost:5000/Category`).then((response) => {
        setCatName(response.data);
      });
    } catch (error) {
      console.log("Error", error);
    }
  }, []);
  useEffect(() => {
    try {
      axios.get(`http://localhost:5000/Products/${id}`).then((respponse) => {
        ProductImage.current.value = respponse.data.ProductImage;
        ProductName.current.value = respponse.data.ProductName;
        Price.current.value = respponse.data.Price;
        Category.current.value = respponse.data.Category;
        Description.current.value = respponse.data.Description;
        Quantity.current.value = respponse.data.Quantity;
        BrandName.current.value = respponse.data.BrandName;
        Discount.current.value = respponse.data.Discount;
      });
    } catch (error) {
      console.log("error", error);
    }
  }, [data, id]);

  const UpdateProduct = (e) => {
    e.preventDefault();
    var Product = {
      ProductName: ProductName.current.value,
      Category: Category.current.value,
      Price: Price.current.value,
      Description: Description.current.value,
      Quantity: Quantity.current.value,
      ProductImage: ProductImage.current.value,
      BrandName: BrandName.current.value,
      Discount: Discount.current.value,
    };
    try {
      axios.put(`http://localhost:5000/Products/${id}`, Product).then(() => {
        Swal.fire("Good!", "Product Updated !", "success");
        navigate("/AdminDashBoard/HandleProduct");
      });
    } catch (Error) {
      console.log("Error", Error);
    }
  };

  return (
    <>
      <AdminNavHeader />
      <div className="min-h-screen bg-gray-50 p-6">
        {/* Header Section */}
        <div className=" md:flex-row justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-blue-700 mb-3 md:mb-0 w-full text-center">
            Update Product
          </h1>
          <div className=" lg:w-1/2 mx-auto p-6 bg-white shadow-lg backdrop:bg-black/50 text-gray-800 my-5 md:w-full sm:w-full
          ">
            <h2 className="text-2xl font-bold mb-4 text-center">
              Update Product
            </h2>
            <form className="space-y-3" onSubmit={UpdateProduct}>
                  <input
                    type="text"
                    placeholder="Product Image Url" 
                    ref={ProductImage}
                    name="ProductImage"
                    required
                    className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="text"
                    placeholder="Product Name"
                    ref={ProductName}
                    name="Product Name"
                    required
                    className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                  <select
                    type="text"
                    placeholder="Category Name"
                    ref={Category}
                    name="username"
                    required
                    className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">-- Select Category --</option>
                    {CatName && CatName.map((Cat)=>{
                        return(
                          <>
                            <option value={Cat.CategoryName}>{Cat.CategoryName}</option>
                          </>
                        )
                    })}
                  </select>
                  <input
                    type="text"
                    placeholder="Product Price"
                    ref={Price}
                    name="Product Name"
                    required
                    className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="text"
                    placeholder="Product Description"
                    ref={Description}
                    name="Product Name"
                    required
                    className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="text"
                    placeholder="Product Quantity"
                    ref={Quantity}
                    name="Product Name"
                    required
                    className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="text"
                    placeholder="Product Brand Name"
                    ref={BrandName}
                    name="Product Name"
                    required
                    className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="text"
                    placeholder="Product Discount"
                    ref={Discount}
                    name="Product Name"
                    required
                    className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    type="submit"
                    class="inline-flex w-full justify-center rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-500 sm:ml-3 sm:w-auto mx-2"
                  >
                    Submit
                  </button>
                  <button
                    type="button"
                    command="close"
                    commandfor="dialog"
                    class="mt-3 inline-flex w-full justify-center rounded-md bg-gray-700 px-3 py-2 text-sm font-semibold text-white inset-ring inset-ring-white/5 hover:bg-gray-600 sm:mt-0 sm:w-auto"
                    onClick={()=>{
                      navigate(`/AdminDashBoard/HandleProduct`)
                    }}
                  >
                    Cancel
                  </button>
                </form>
          </div>

          {/* Search and Add */}
        </div>

        {/* Table Section */}
      </div>
      <AdminFooter />
    </>
  );
}
