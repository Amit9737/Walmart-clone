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

export default function UpdateCategory() {
  const [data, setData] = useState([]);
  var Index = 1;
  const navigate=useNavigate();
  const {id} = useParams("");
  const CategoryName = useRef("");
  const CategoryImage = useRef("");

  useEffect(() => {
    try {
      axios.get(`http://localhost:5000/Category/${id}`).then((respponse) => {
           CategoryName.current.value = respponse.data.CategoryName;
           CategoryImage.current.value = respponse.data.CategoryImage;
      });
    } catch (error) {
      console.log("error", error);
    }
  }, [data,id]);


  const UpdateCategory = (e) => {
    e.preventDefault();
    var Category = {
      CategoryName: CategoryName.current.value,
      CategoryImage: CategoryImage.current.value,
    };
    try {
      axios.put(`http://localhost:5000/Category/${id}`, Category).then(() => {
        Swal.fire("Good!", "Category Updated !", "success");
        navigate("/AdminDashBoard/HandleCategory")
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
            Update Category
          </h1>
          <div className=" w-1/2 mx-auto p-6 bg-white shadow-lg backdrop:bg-black/50 text-gray-800 my-5 ">
            <h2 className="text-2xl font-bold mb-4 text-center">Update Category</h2>
            <form className="space-y-3" onSubmit={UpdateCategory}>
              <input
                type="text"
                placeholder="Category Name"
                ref={CategoryName}
                name="username"
                required
                className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="Category Image URL"
                ref={CategoryImage}
                name="username"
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
                  navigate("/AdminDashBoard/HandleCategory")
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
