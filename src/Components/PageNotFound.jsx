import React from "react";
import { FaArrowLeft } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa6";
import { Link } from "react-router-dom";

export default function PageNotFound() {
  return (
    <>
    
      <div className="4o4Msg text-2xl text-center bg-blue-500 text-white font-bold p-3">
        <h1>Page Not Found ...!</h1>
      </div>
      <div className="404Img h-auto w-full">
        <img
          src="https://assets-v2.lottiefiles.com/a/f0470cd6-117f-11ee-a4ed-1b2d7fb6aaaf/i83iUdPISg.gif"
          alt=""
          className="m-auto h-133 "
        />
      </div>
      <div className="NavigateHome text-3xl bg-blue-500 font-bold p-2 text-white">
        <p className="text-center">Click <FaArrowRight className="inline-flex"/> <Link to='/' className="m-auto underline">here</Link> <FaArrowLeft className="inline-flex"/> to go Home Page</p>
      </div>
      
    </>
  );
}
