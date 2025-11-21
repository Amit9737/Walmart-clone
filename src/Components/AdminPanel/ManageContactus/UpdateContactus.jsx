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

export default function UpdateContactus() {
  const [data, setData] = useState([]);
  var Index = 1;
  const navigate=useNavigate();
  const {id} = useParams("");
  const Name = useRef("");
  const Email = useRef("");
  const Subject = useRef("");
  const Message = useRef("");

  useEffect(() => {
    try {
      axios.get(`http://localhost:5000/ContactUs/${id}`).then((respponse) => {
           Name.current.value = respponse.data.Name;
           Email.current.value = respponse.data.Email;
           Subject.current.value = respponse.data.Subject;
           Message.current.value = respponse.data.Message;
      });
    } catch (error) {
      console.log("error", error);
    }
  }, [data,id]);


  const UpdateCategory = (e) => {
    e.preventDefault();
    var Inbox = {
      Name:Name.current.value,
      Email:Email.current.value,
      Subject:Subject.current.value,
      Message:Message.current.value,
    };
    try {
      axios.put(`http://localhost:5000/ContactUs/${id}`, Inbox).then(() => {
        Swal.fire("Good!", "Contact Updated !", "success");
        navigate("/AdminDashBoard/HandleContactus")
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
                placeholder="Name"
                ref={Name}
                name="username"
                required
                className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="Email"
                ref={Email}
                name="username"
                required
                className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="Subject"
                ref={Subject}
                name="username"
                required
                className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
              <textarea
                rows={4}
                placeholder="Message"
                ref={Message}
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
                  navigate("/AdminDashBoard/HandleContactus")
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
