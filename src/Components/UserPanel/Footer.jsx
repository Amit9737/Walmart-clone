import React from "react";
import { motion } from "framer-motion";
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="bg-blue-700 text-white pt-12 pb-6"
    >
      <div className="container mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {/* 🏪 About Walmart */}
        <div>
          <h2 className="text-xl font-semibold mb-4 text-yellow-400">About Walmart</h2>
          <ul className="space-y-2 text-gray-200">
            <li><a href="#" className="hover:text-yellow-400 transition">Our Story</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition">Careers</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition">Press & News</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition">Sustainability</a></li>
          </ul>
        </div>

        {/* 📦 Customer Service */}
        <div>
          <h2 className="text-xl font-semibold mb-4 text-yellow-400">Customer Service</h2>
          <ul className="space-y-2 text-gray-200">
            <li><a href="#" className="hover:text-yellow-400 transition">Help Center</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition">Returns & Refunds</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition">Shipping Info</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition">Track Orders</a></li>
          </ul>
        </div>

        {/* 🛒 Shopping Categories */}
        <div>
          <h2 className="text-xl font-semibold mb-4 text-yellow-400">Shop Departments</h2>
          <ul className="space-y-2 text-gray-200">
            <li><a href="#" className="hover:text-yellow-400 transition">Electronics</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition">Groceries</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition">Home & Furniture</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition">Toys & Games</a></li>
          </ul>
        </div>

        {/* 🌍 Connect With Us */}
        <div>
          <h2 className="text-xl font-semibold mb-4 text-yellow-400">Connect With Us</h2>
          <div className="flex space-x-5 text-2xl">
            <a href="#" className="hover:text-yellow-400 transition"><FaFacebookF /></a>
            <a href="#" className="hover:text-yellow-400 transition"><FaTwitter /></a>
            <a href="#" className="hover:text-yellow-400 transition"><FaInstagram /></a>
            <a href="#" className="hover:text-yellow-400 transition"><FaYoutube /></a>
            <a href="#" className="hover:text-yellow-400 transition"><FaLinkedin /></a>
          </div>
          <p className="mt-6 text-gray-300 text-sm leading-relaxed">
            Stay updated with the latest deals, offers, and product launches.
          </p>
          <form className="mt-4 flex bg-white rounded-full overflow-hidden">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-2 w-full text-black focus:outline-none"
            />
            <button
              type="submit"
              className="bg-yellow-400 text-blue-900 px-5 font-semibold hover:bg-yellow-500 transition"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-blue-500 mt-10 mb-5"></div>

      {/* Copyright */}
      <div className="text-center text-gray-200 text-sm">
        <p>© {new Date().getFullYear()} Walmart Inc. All rights reserved.</p>
        <p className="mt-1">
          Built with ❤️ by <span className="text-yellow-400 font-semibold">Walmart Team</span>
        </p>
      </div>
    </motion.footer>
  );
}
