import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function AdminFooter() {
  return (
    <footer className="bg-blue-700 text-white  shadow-inner">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        {/* About */}
        <div>
          <h2 className="text-xl font-semibold mb-3">Walmart Admin Panel</h2>
          <p className="text-gray-200 text-sm">
            Manage Walmart’s products, users, and orders efficiently using our
            powerful admin tools.
          </p>
        </div>
        

        {/* Social Media */}
        <div>
          <h2 className="text-xl font-semibold mb-3">Connect With Us</h2>
          <div className="flex justify-center md:justify-start gap-4 text-lg">
            <a
              href="#"
              className="bg-blue-600 p-2 rounded-full hover:bg-yellow-400 hover:text-blue-900 transition"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              className="bg-blue-600 p-2 rounded-full hover:bg-yellow-400 hover:text-blue-900 transition"
            >
              <FaTwitter />
            </a>
            <a
              href="#"
              className="bg-blue-600 p-2 rounded-full hover:bg-yellow-400 hover:text-blue-900 transition"
            >
              <FaLinkedinIn />
            </a>
            <a
              href="#"
              className="bg-blue-600 p-2 rounded-full hover:bg-yellow-400 hover:text-blue-900 transition"
            >
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-blue-600 text-center py-4 text-sm text-gray-200">
        © {new Date().getFullYear()} Walmart Admin Panel. All Rights Reserved.
      </div>
    </footer>
  );
}
