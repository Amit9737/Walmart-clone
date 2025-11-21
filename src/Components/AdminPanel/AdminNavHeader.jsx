import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaUserCircle, FaBars, FaTimes } from "react-icons/fa";

export default function AdminNavHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* Header */}
      <header className="bg-blue-700 text-white shadow-md">
        <div className="flex justify-between items-center px-6 py-4">
          {/* Logo */}
          <div className="text-2xl font-bold">
            <Link
              to="/AdminDashBoard"
              className="hover:text-yellow-300 transition"
            >
              Walmart Admin
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-6 text-sm font-medium">
            <Link
              to="/AdminDashBoard"
              className="hover:text-yellow-300 transition"
            >
              Dashboard
            </Link>
            <Link
              to="/AdminDashBoard/HandleUser"
              className="hover:text-yellow-300 transition"
            >
              User
            </Link>
            <Link
              to="/AdminDashBoard/HandleProduct"
              className="hover:text-yellow-300 transition"
            >
              Product
            </Link>
            <Link
              to="/AdminDashBoard/HandleCategory"
              className="hover:text-yellow-300 transition"
            >
              Category
            </Link>
            <Link
              to="/AdminDashBoard/HandleCart"
              className="hover:text-yellow-300 transition"
            >
              Cart
            </Link>
            <Link
            to="/AdminDashBoard/HandleOrder"
              
              className="hover:text-yellow-300 transition"
            >
              Order
            </Link>
            <Link
              to="/AdminDashBoard/HandleWhishList"
              className="hover:text-yellow-300 transition"
            >
              WhishList
            </Link>
            <Link
              to="/AdminDashBoard/HandleContactus"
              className="hover:text-yellow-300 transition"
            >
              Contact us
            </Link>
          </nav>

          {/* Profile Icon */}
          <div className="flex items-center gap-4">
            <FaUserCircle className="text-3xl cursor-pointer hover:text-yellow-300 transition" />
            {/* Mobile Menu Icon */}
            <button
              className="md:hidden text-2xl"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="bg-blue-600 md:hidden flex flex-col text-center space-y-3 py-4">
            <Link
              to="/AdminDashBoard"
              onClick={() => setMenuOpen(false)}
              className="hover:text-yellow-300"
            >
              Dashboard
            </Link>
            <Link
              to="/AdminDashBoard/HandleUser"
              onClick={() => setMenuOpen(false)}
              className="hover:text-yellow-300"
            >
              Users
            </Link>
            <Link
              to="/AdminDashBoard/HandleProduct"
              onClick={() => setMenuOpen(false)}
              className="hover:text-yellow-300"
            >
              Products
            </Link>
            <Link
              to="/AdminDashBoard/HandleOrder"
              onClick={() => setMenuOpen(false)}
              className="hover:text-yellow-300"
            >
              Orders
            </Link>
            <Link
              to="/AdminDashBoard/HandleCart"
              onClick={() => setMenuOpen(false)}
              className="hover:text-yellow-300"
            >
              Cart
            </Link>
            <Link
              to="/AdminDashBoard/HandleCategory"
              onClick={() => setMenuOpen(false)}
              className="hover:text-yellow-300"
            >
              Category
            </Link>
            <Link
              to="/AdminDashBoard/HandleWhishList"
              onClick={() => setMenuOpen(false)}
              className="hover:text-yellow-300"
            >
              Whish List
            </Link>
            <Link
              to="/AdminDashBoard/HandleContactus"
              onClick={() => setMenuOpen(false)}
              className="hover:text-yellow-300"
            >
              Contact Us
            </Link>
          </div>
        )}
      </header>
    </>
  );
}
