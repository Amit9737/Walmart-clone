import React, { useState } from "react";
import {
  Menu,
  X,
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Heart,
  Phone,
  Blocks,
  LayoutGrid,
  ListChecks,
  NotebookTabs,
  LogOut,
  Notebook,
  NotebookIcon,
  NotebookPenIcon,
  ListCheckIcon,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import AdminContent from "./AdminContent";
import Swal from "sweetalert2";

export default function AdminHeader() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const Logout = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "Are You Sure You Want to Logout!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, Logout",
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          text: "Your Logged Out Succsessfully !.",
          icon: "success",
          timer: 2000,
        });
        navigate("/");
      }
    });
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside
        className={`fixed md:static z-30 top-0 left-0 h-full w-64 bg-blue-700 text-white transform ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 transition-transform duration-300 ease-in-out`}
      >
        <div className="flex items-center justify-between px-4 py-4 border-b border-blue-500">
          <h1 className="text-2xl font-bold">Walmart Admin</h1>
          <button className="md:hidden" onClick={() => setSidebarOpen(false)}>
            <X size={24} />
          </button>
        </div>

        <nav className="mt-6 flex flex-col space-y-3 px-4">
          <Link
            to="/AdminDashBoard"
            className="flex items-center gap-3 hover:bg-blue-600 p-2 rounded-lg transition"
          >
            <LayoutDashboard size={20} />
            Dashboard
          </Link>
          <Link
            to="/AdminDashBoard/HandleUser"
            className="flex items-center gap-3 hover:bg-blue-600 p-2 rounded-lg transition"
          >
            <Users size={20} />
            Users
          </Link>
          <Link
            to="/AdminDashBoard/HandleProduct"
            className="flex items-center gap-3 hover:bg-blue-600 p-2 rounded-lg transition"
          >
            <Package size={20} />
            Products
          </Link>
          <Link
            to="/AdminDashBoard/HandleCategory"
            className="flex items-center gap-3 hover:bg-blue-600 p-2 rounded-lg transition"
          >
            <LayoutGrid size={20} />
            Category
          </Link>
          <Link
            to="/AdminDashBoard/HandleCart"
            className="flex items-center gap-3 hover:bg-blue-600 p-2 rounded-lg transition"
          >
            <ShoppingCart size={20} />
            Cart
          </Link>
          <Link
            to="/AdminDashBoard/HandleOrder"
            className="flex items-center gap-3 hover:bg-blue-600 p-2 rounded-lg transition"
          >
            <ListCheckIcon size={20} />
            Orders
          </Link>
          <Link
            to="/AdminDashBoard/HandleWhishList"
            className="flex items-center gap-3 hover:bg-blue-600 p-2 rounded-lg transition"
          >
            <Heart size={20} />
            WhishList
          </Link>
          <Link
            to="/AdminDashBoard/HandleContactus"
            className="flex items-center gap-3 hover:bg-blue-600 p-2 rounded-lg transition"
          >
            <Phone size={20} />
            Contact Us
          </Link>
          <button
            to="/"
            className="flex items-center gap-3 hover:bg-blue-600 p-2 rounded-lg transition"
            onClick={Logout}
          >
            <LogOut size={20} />
            Logout
          </button>
        </nav>
      </aside>

      {/* Main content */}
      <div className="flex flex-col flex-1">
        {/* Header */}
        <header className="flex items-center justify-between bg-white shadow-md px-4 py-3">
          <div className="flex items-center gap-3">
            <button
              className="md:hidden text-blue-700"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={26} />
            </button>
            <h2 className="text-xl font-semibold text-gray-700">
              Admin Dashboard
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:block text-gray-600">Welcome, Admin</div>
            <img
              src="https://img.icons8.com/color/96/000000/administrator-male.png"
              alt="Admin"
              className="w-10 h-10 rounded-full border border-blue-500"
            />
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 p-6 overflow-y-auto">
          <div className="text-gray-600 text-center md:text-left">
            <AdminContent />
          </div>
        </main>
      </div>
    </div>
  );
}
