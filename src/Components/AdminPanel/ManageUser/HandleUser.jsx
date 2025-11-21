import React, { useState, useRef, useEffect } from "react";
import { FaUserPlus, FaEdit, FaTrash, FaSearch } from "react-icons/fa";
import AdminHeader from "../AdminHeader";
import AdminFooter from "../AdminFooter";
import Footer from "../../UserPanel/Footer";
import AdminNavHeader from "../AdminNavHeader";
import axios from "axios";
import Swal from "sweetalert2";
import { title } from "framer-motion/client";
import { useNavigate,useParams } from "react-router-dom";

export default function HandleUsers() {
  const [searchTerm, setSearchTerm] = useState("");
  const [data, setData] = useState([]);
  var Index = 1;
  const navigate = useNavigate();
  
  const UserName = useRef("");
  const FullName = useRef("");
  const Contact = useRef("");
  const Email = useRef("");
  const Password = useRef("");
  const Address = useRef("");
  useEffect(() => {
    try {
      axios.get(`http://localhost:5000/User`).then((respponse) => {
        setData(respponse.data);
      });
    } catch (error) {
      console.log("error", error);
    }
  }, [data]);

  const DeleteUSer = (id) => {
    try {
      axios.delete(`http://localhost:5000/User/${id}`).then(() => {
        Swal.fire("Good!", "User Deleted !", "success");
      });
    } catch (Error) {
      console.log("Error", Error);
    }
  };

  const InsertUser = (e) => {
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
      axios.post(`http://localhost:5000/User`, User).then(() => {
        Swal.fire("Good!", "User Inserted !", "success");
        document.getElementById("dialog").hidden = true;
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
        <div className="flex flex-col md:flex-row justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-blue-700 mb-3 md:mb-0">
            Handle Users
          </h1>

          {/* Search and Add */}
          <div className="flex flex-col md:flex-row items-center gap-3">
            <div className="relative w-full md:w-64">
              <input
                type="text"
                placeholder="Search user..."
                className="w-full border border-gray-300 rounded-xl py-2 pl-10 pr-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <FaSearch className="absolute top-3 left-3 text-gray-400" />
            </div>

            <button
              className="flex items-center gap-2 bg-blue-700 text-white px-5 py-2 rounded-xl hover:bg-blue-800 transition duration-300"
              command="show-modal"
              commandfor="dialog"
            >
              <FaUserPlus /> Add User
            </button>
          </div>
        </div>

        {/* Table Section */}
        <div className="bg-white rounded-2xl shadow-md overflow-x-auto">
          <table className="min-w-full border-collapse">
            <thead>
              <tr className="bg-blue-700 text-white uppercase text-sm leading-normal">
                <th className="py-4 px-6 text-left">#</th>
                <th className="py-4 px-6 text-left">User Name</th>
                <th className="py-4 px-6 text-left">Full Name</th>
                <th className="py-4 px-6 text-left">Contact</th>
                <th className="py-4 px-6 text-left">Email</th>
                <th className="py-4 px-6 text-left">Password</th>
                <th className="py-4 px-6 text-left">Address</th>
                <th className="py-4 px-6 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="text-gray-700 text-sm">
              {data &&
                data.map((items) => {
                  return (
                    <>
                      <tr
                        className="border-b border-gray-200 hover:bg-blue-50 transition duration-200"
                        key={items.id}
                      >
                        <td className="py-4 px-6 font-medium">
                          {(items.Index = Index++)}
                        </td>
                        <td className="py-4 px-6 font-medium">
                          {items.UserName}
                        </td>
                        <td className="py-4 px-6 font-medium">
                          {items.FullName}
                        </td>
                        <td className="py-4 px-6 font-medium">
                          {items.Contact}
                        </td>
                        <td className="py-4 px-6 font-medium">{items.Email}</td>
                        <td className="py-4 px-6 font-medium">
                          {items.Password}
                        </td>
                        <td className="py-4 px-6 font-medium">
                          {items.Address}
                        </td>
                        <td className="py-4 px-6 flex justify-center gap-3">
                          <button
                           className="flex items-center gap-1 bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-full transition"
                           onClick={()=>{
                              navigate(`/AdminDashBoard/UpdateUser/${items.id}`)
                           }}
                           >
                            <FaEdit size={14} /> Edit
                          </button>
                          <button
                            className="flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-full transition"
                            onClick={() => {
                              DeleteUSer(items.id);
                            }}
                          >
                            <FaTrash size={14} /> Delete
                          </button>
                        </td>
                      </tr>
                    </>
                  );
                })}
            </tbody>
          </table>
        </div>
      </div>
      <AdminFooter />
      <el-dialog>
        <dialog
          id="dialog"
          aria-labelledby="dialog-title"
          class="fixed inset-0 size-auto max-h-none max-w-none overflow-y-auto bg-transparent backdrop:bg-transparent"
        >
          <el-dialog-backdrop class="fixed inset-0 bg-gray-900/50 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"></el-dialog-backdrop>

          <div
            tabindex="0"
            class="flex min-h-full items-end justify-center p-4 text-center focus:outline-none sm:items-center sm:p-0"
          >
            <el-dialog-panel class="relative transform overflow-hidden rounded-lg bg-gray-800 text-left shadow-xl outline -outline-offset-1 outline-white/10 transition-all data-closed:translate-y-4 data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in sm:my-8 sm:w-full sm:max-w-lg data-closed:sm:translate-y-0 data-closed:sm:scale-95">
              <div className=" w-full p-6 bg-white shadow-lg backdrop:bg-black/50 text-gray-800 ">
                <h2 className="text-2xl font-bold mb-4 text-center">
                  Register
                </h2>
                <form className="space-y-3" onSubmit={InsertUser}>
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
                  >
                    Cancel
                  </button>
                </form>
              </div>
            </el-dialog-panel>
          </div>
        </dialog>
      </el-dialog>
    </>
  );
}
