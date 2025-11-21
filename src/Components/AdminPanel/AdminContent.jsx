import React from "react";
import { Link } from "react-router-dom";
import {
  FaUsers,
  FaBoxOpen,
  FaComments,
  FaShoppingCart,
  FaClipboardList,
  FaHeart,
  FaLayerGroup,
} from "react-icons/fa";

export default function AdminContent() {
  const cards = [
    {
      title: "Handle Users",
      icon: <FaUsers className="text-5xl mb-4 text-blue-600" />,
      link: "/AdminDashBoard/HandleUser",
      color: "from-blue-100 to-blue-50 hover:from-blue-400 hover:to-blue-400 hover:text-white",
    },
    {
      title: "Handle Products",
      icon: <FaBoxOpen className="text-5xl mb-4 text-green-600" />,
      link: "/AdminDashBoard/HandleProduct",
      color: "from-green-100 to-green-50 hover:from-green-400 hover:to-green-400 hover:text-white",
    },
    {
      title: "Handle Contact Us",
      icon: <FaComments className="text-5xl mb-4 text-purple-600" />,
      link: "/AdminDashBoard/HandleContactus",
      color: "from-purple-100 to-purple-50 hover:from-purple-400 hover:to-purple-400 hover:text-white",
    },
    {
      title: "Handle Cart",
      icon: <FaShoppingCart className="text-5xl mb-4 text-yellow-600" />,
      link: "/AdminDashBoard/HandleCart",
      color: "from-yellow-100 to-yellow-50 hover:from-yellow-400 hover:to-yellow-400 hover:text-white",
    },
    {
      title: "Handle Orders",
      icon: <FaClipboardList className="text-5xl mb-4 text-pink-600" />,
      link: "/AdminDashBoard/HandleOrder",
      color: "from-pink-100 to-pink-50 hover:from-pink-400 hover:to-pink-400 hover:text-white",
    },
    {
      title: "Handle Wishlist",
      icon: <FaHeart className="text-5xl mb-4 text-red-600" />,
      link: "/AdminDashBoard/HandleWhishList",
      color: "from-red-100 to-red-50 hover:from-red-400 hover:to-red-400 hover:text-white",
    },
    {
      title: "Handle Category",
      icon: <FaLayerGroup className="text-5xl mb-4 text-gray-600" />,
      link: "/AdminDashBoard/HandleCategory",
      color: "from-gray-100 to-gray-50 hover:from-gray-400 hover:to-gray-400 hover:text-white",
    },
  ];

  return (
    
      

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {cards.map((card, index) => (
          <Link
            to={card.link}
            key={index}
            className={`bg-gradient-to-br ${card.color} p-10 rounded-2xl shadow-md transform hover:scale-105 hover:shadow-2xl transition duration-300 text-center font-semibold text-2xl`}
          >
            <div className="flex flex-col items-center justify-center h-full animate-fadeIn">
              {card.icon}
              <h2>{card.title}</h2>
            </div>
          </Link>
        ))}
      </div>
    
  );
}
