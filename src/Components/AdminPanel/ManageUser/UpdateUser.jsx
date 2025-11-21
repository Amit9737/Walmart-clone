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

export default function UpdateUsers() {
  const [data, setData] = useState([]);
  var Index = 1;
  const navigate=useNavigate();
  const {id} = useParams("");
  const UserName = useRef("");
  const FullName = useRef("");
  const Contact = useRef("");
  const Email = useRef("");
  const Password = useRef("");
  const Address = useRef("");
  useEffect(() => {
    try {
      axios.get(`http://localhost:5000/User/${id}`).then((respponse) => {
           UserName.current.value = respponse.data.UserName;
           FullName.current.value = respponse.data.FullName;
           Contact.current.value = respponse.data.Contact;
           Email.current.value = respponse.data.Email;
           Password.current.value = respponse.data.Password;
           Address.current.value = respponse.data.Address;
      });
    } catch (error) {
      console.log("error", error);
    }
  }, [data,id]);


  const UpdateUser = (e) => {
    e.preventDefault();
    var User = {
      UserName: UserName.current.value,
      FullName: FullName.current.value,
      Contact: Contact.current.value,
      Email: Email.current.value,
      Password: Password.current.value,
      Address: Address.current.value,
    };
    try {
      axios.put(`http://localhost:5000/User/${id}`, User).then(() => {
        Swal.fire("Good!", "User Updated !", "success");
        navigate("/AdminDashBoard/HandleUser")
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
            Update Users
          </h1>
          <div className=" lg:w-1/2 mx-auto p-6 bg-white shadow-lg backdrop:bg-black/50 text-gray-800 my-5 md:w-full sm:w-full">
            <h2 className="text-2xl font-bold mb-4 text-center">Update User</h2>
            <form className="space-y-3" onSubmit={UpdateUser}>
              <input
                type="text"
                placeholder="Username"
                ref={UserName}
                name="username"
                required
                className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="Full Name"
                name="fullname"
                ref={FullName}
                required
                className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="Mobile Number"
                ref={Contact}
                name="contact"
                required
                className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="email"
                placeholder="Email"
                name="email"
                ref={Email}
                required
                className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="password"
                placeholder="Password"
                name="password"
                ref={Password}
                required
                className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
              <textarea
                placeholder="Address"
                ref={Address}
                name="address"
                required
                className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                class="inline-flex w-full justify-center rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-500 sm:ml-3 sm:w-auto"
              >
                Submit
              </button>
              <button
                type="button"
                command="close"
                commandfor="dialog"
                class="mt-3 inline-flex w-full justify-center rounded-md bg-gray-700 px-3 py-2 text-sm font-semibold text-white inset-ring inset-ring-white/5 hover:bg-gray-600 sm:mt-0 sm:w-auto"
                onClick={()=>{
                  navigate('/AdminDashBoard/HandleUser')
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
