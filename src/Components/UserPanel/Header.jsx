import React, { useEffect, useRef, useState } from "react";
import {
  FaStar,
  FaSearch,
  FaHeart,
  FaUser,
  FaPhoneAlt,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { FaCartShopping, FaShop } from "react-icons/fa6";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import axios from "axios";

export default function Header() {
  const navigate = useNavigate();
  const UserName = useRef("");
  const FullName = useRef("");
  const Contact = useRef("");
  const Email = useRef("");
  const Password = useRef("");
  const Address = useRef("");

  const InsertUser = async (e) => {
    e.preventDefault();
    const NewUser = {
      UserName: UserName.current.value,
      FullName: FullName.current.value,
      Contact: Contact.current.value,
      Email: Email.current.value,
      Password: Password.current.value,
      Address: Address.current.value,
    };
    try {
      await axios.post("http://localhost:5000/User", NewUser);
      Swal.fire("Good!", "Registered Successfully!", "success");
      document.getElementById("registerModal").close();
      e.target.reset();
      navigate("/");
    } catch (error) {
      console.log("Error:", error);
    }
  };

  const [CountCart, setCountCart] = useState([]);
  useEffect(() => {
    axios
      .get(`http://localhost:5000/Cart`)
      .then((res) => {
        setCountCart(res.data);
      })
      .catch((error) => {
        console.log("Error", error);
      });
  });

  const toggleMobileMenu = () => {
    document.getElementById("mobileMenu").classList.toggle("hidden");
  };

  return (
    <>
      {/* Header */}
      <header className="bg-blue-600 text-white shadow-md fixed top-0 left-0 w-full z-50">
        <div className="container mx-auto px-5 py-3 flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center text-2xl font-bold">
            <span>WallMart</span>
            <FaStar className="ml-1 text-yellow-400" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 text-lg font-medium">
            <Link
              to="/Products"
              className="hover:text-yellow-300 transition duration-200 flex items-center"
            >
              <FaShop className="mr-1" /> Products
            </Link>
            <Link
              className="hover:text-yellow-300 transition duration-200 flex items-center"
              to={"/WhishList"}
            >
              <FaHeart className="mr-1" /> My Items
            </Link>
            <Link
              className="hover:text-yellow-300 transition duration-200 flex items-center"
              to={"/ContactUs"}
            >
              <FaPhoneAlt className="mr-1" /> Contact Us
            </Link>
          </nav>

          {/* Search Bar */}
          <div className="hidden md:flex items-center bg-white rounded-full overflow-hidden w-1/3">
            <input
              type="search"
              placeholder="Search Walmart..."
              className="flex-grow px-4 py-2 text-black outline-none"
            />
            <button className="bg-yellow-400 text-black px-3 py-3 hover:bg-yellow-500 transition rounded-full">
              <FaSearch />
            </button>
          </div>

          {/* Right Icons */}
          <div className="flex items-center space-x-5">
            <button
              onClick={() => document.getElementById("loginModal").showModal()}
              className="flex items-center hover:text-yellow-300"
            >
              <FaUser className="mr-1" /> Sign In
            </button>

            <Link
              to="/Cart"
              className="relative flex items-center hover:text-yellow-300"
            >
              <FaCartShopping className="text-xl" />
              {CountCart.map((items) => {
                return (
                  <>
                    <span className="absolute -top-2 -right-3 bg-yellow-400 text-black text-xs rounded-full px-1" key={items.id}>{items.length}</span>
                  </>
                );
              })}
            </Link>

            {/* Mobile Menu Button */}
            <button className="md:hidden text-2xl" onClick={toggleMobileMenu}>
              <FaBars />
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          id="mobileMenu"
          className="hidden md:hidden flex-col bg-blue-700 text-white px-5 py-3 space-y-3"
        >
          <button className="flex items-center">
            <FaSearch className="mr-2" /> Search
          </button>
          <Link to="/Products" className="flex items-center">
            <FaShop className="mr-2" /> Products
          </Link>
          <button className="flex items-center">
            <FaHeart className="mr-2" /> My Items
          </button>
          <button className="flex items-center">
            <FaPhoneAlt className="mr-2" /> Contact Us
          </button>
        </div>
      </header>

      {/* ===== Login Modal ===== */}
      <dialog
        id="loginModal"
        className="rounded-lg w-96 p-6 bg-white shadow-lg backdrop:bg-black/50 text-gray-800 mx-auto mt-35"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>
        <form className="space-y-4">
          <div>
            <label className="block mb-1 font-medium">Email or Username</label>
            <input
              type="email"
              required
              className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Password</label>
            <input
              type="password"
              required
              className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <p className="text-sm text-center">
            New User?{" "}
            <button
              type="button"
              className="text-blue-600 hover:underline"
              onClick={() => {
                document.getElementById("loginModal").close();
                document.getElementById("registerModal").showModal();
              }}
            >
              Register Here
            </button>
          </p>
          <div className="flex justify-center space-x-3 mt-3">
            <button
              type="submit"
              className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => document.getElementById("loginModal").close()}
              className="bg-gray-400 text-white px-5 py-2 rounded-lg hover:bg-gray-500 transition"
            >
              Cancel
            </button>
          </div>
        </form>
      </dialog>

      {/* ===== Register Modal ===== */}
      <dialog
        id="registerModal"
        className="rounded-lg w-96 p-6 bg-white shadow-lg backdrop:bg-black/50 text-gray-800 mx-auto mt-10"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Register</h2>
        <form onSubmit={InsertUser} className="space-y-3">
          <input
            type="text"
            placeholder="Username"
            ref={UserName}
            required
            className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="text"
            placeholder="Full Name"
            ref={FullName}
            required
            className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="text"
            placeholder="Mobile Number"
            ref={Contact}
            required
            className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="email"
            placeholder="Email"
            ref={Email}
            required
            className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="password"
            placeholder="Password"
            ref={Password}
            required
            className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
          <textarea
            placeholder="Address"
            ref={Address}
            required
            className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
          <div className="flex justify-center space-x-3 mt-3">
            <button
              type="submit"
              className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Register
            </button>
            <button
              type="button"
              onClick={() => document.getElementById("registerModal").close()}
              className="bg-gray-400 text-white px-5 py-2 rounded-lg hover:bg-gray-500 transition"
            >
              Cancel
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}
