import React from "react";
import { FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function AdminNavigation() {
  return (
    <>
      <div className="Header bg-blue-700 p-3 flex justify-between items-center">
        <div className="Logo text-3xl text-white font-bold">
          <h1>
            <Link to='/AdminDashBoard'>
            Wallmart{" "}
            </Link>
            <span>
              <FaStar className="inline-flex text-yellow-500" />{" "}
            </span>
          </h1>
        </div>
        <div className="NavItems">
          <ul className="flex justify-evenly items-center text-xl text-white font-bold space-x-2">
            <li>
              <Link className="bg-white text-black p-2 rounded-md hover:bg-blue-600 hover:shadow-sm hover:shadow-white transition hover:text-white" to='/AdminDashBoard/ManageUser'>
                Manage User
              </Link>
            </li>
            <li>
              <Link className="bg-white text-black p-2 rounded-md hover:bg-blue-600 hover:shadow-sm hover:shadow-white transition hover:text-white" to='/AdminDashBoard/ManageProducts'>
                Manage Products
              </Link>
            </li>
            <li>
              <Link className="bg-white text-black p-2 rounded-md hover:bg-blue-600 hover:shadow-sm hover:shadow-white transition hover:text-white" to='/AdminDashBoard/ManageWhishList'>
                Manage WhishList
              </Link>
            </li>
            <li>
              <Link className="bg-white text-black p-2 rounded-md hover:bg-blue-600 hover:shadow-sm hover:shadow-white transition hover:text-white" to='/AdminDashBoard/ManageOrders'>
                Manage Orders
              </Link>
            </li>
            <li>
              <Link className="bg-white text-black p-2 rounded-md hover:bg-blue-600 hover:shadow-sm hover:shadow-white transition hover:text-white" to='/AdminDashBoard/ManageContactus'>
                Manage Contact-us
              </Link>
            </li>
            <li>
              <Link className="bg-white text-black p-2 rounded-md hover:bg-blue-600 hover:shadow-sm hover:shadow-white transition hover:text-white" to='/AdminDashBoard/ManageCart'>
                Manage Cart
              </Link>
            </li>
          </ul>
        </div>
        <div className="Logout">
          <Link
            to="/"
            className="bg-white text-black p-2 font-bold rounded-md hover:bg-red-500 hover:text-white transition"
          >
            Logout
          </Link>
        </div>
      </div>
    </>
  );
}
