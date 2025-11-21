import React, { useRef, useState } from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import Header from "./Header";
import Footer from "./Footer";
import axios from "axios";
import Swal from "sweetalert2";

export default function ContactUs() {
  const [data,setData]=useState([]);

  const Name=useRef("");
  const Email=useRef("");
  const Subject=useRef("");
  const Message=useRef("");

  const InsertContactUs = (e) =>{
    e.preventDefault();
    var Inbox = {
      Name:Name.current.value,
      Email:Email.current.value,
      Subject:Subject.current.value,
      Message:Message.current.value,
    }
      try{
        axios.post(`http://localhost:5000/ContactUs`,Inbox)
        .then(()=>{
          Swal.fire("Good!","Message Send Successfully..!","success");
        })
      }
      catch(error){
        console.log("Error",error)
      }
  }
  return (
    <>
    <Header/>
    <div className="bg-gray-100 h-10"></div>
      <div className="min-h-screen bg-gray-100 flex flex-col justify-center items-center p-6">
        <div className="w-full max-w-5xl bg-white shadow-2xl rounded-2xl overflow-hidden flex flex-col md:flex-row">
          {/* Left Side - Info */}
          <div className="md:w-1/2 bg-blue-700 text-white p-8 flex flex-col justify-center">
            <h2 className="text-3xl font-bold mb-4">Contact Walmart Support</h2>
            <p className="text-sm mb-6">
              Have any questions or need help with your order?  
              We’re here to assist you anytime.
            </p>

            <div className="space-y-4">
              <div className="flex items-center">
                <FaPhoneAlt className="mr-3 text-lg" />
                <p>1800-123-4567</p>
              </div>
              <div className="flex items-center">
                <FaEnvelope className="mr-3 text-lg" />
                <p>support@walmart.com</p>
              </div>
              <div className="flex items-center">
                <FaMapMarkerAlt className="mr-3 text-lg" />
                <p>Walmart HQ, Bentonville, AR, USA</p>
              </div>
            </div>

            {/* Google Map */}
            <div className="mt-6 rounded-lg overflow-hidden shadow-md">
              <iframe
                title="Walmart Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3356.7100204074183!2d-94.22004318481657!3d36.37285389999224!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x87c93bf516baaaab%3A0x8b1c4d401a3a70d0!2sWalmart%20Home%20Office!5e0!3m2!1sen!2sin!4v1696512345678!5m2!1sen!2sin"
                width="100%"
                height="200"
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div className="md:w-1/2 p-8">
            <h2 className="text-2xl font-semibold text-gray-700 mb-4">
              Send Us a Message
            </h2>
            <form className="space-y-4" onSubmit={InsertContactUs}>
              <div>
                <label className="block text-sm font-medium text-gray-600">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  ref={Name}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-600">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  ref={Email}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-600">
                  Subject
                </label>
                <input
                  type="text"
                  placeholder="Enter your Subject"
                  className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  ref={Subject}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-600">
                  Message
                </label>
                <textarea
                  rows="4"
                  placeholder="Write your message..."
                  className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  ref={Message}
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-700 text-white py-2 rounded-md font-semibold hover:bg-blue-800 transition duration-300"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
      <Footer/>
    </>
  );
}
