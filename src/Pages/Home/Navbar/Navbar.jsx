import React from "react";
import img from "../../../../public/img/logo-light.png";

function Navbar() {
  return (
    <div className="container mx-auto h-full w-[90%]">
      <div className="main-nav h-20 flex items-center justify-between">
        <div className="logo">
          <img className="w-full" src={img} alt="" />
        </div>
        <div className="sub flex items-center justify-between gap-24">
          <div className="links text-amber-50 flex gap-5">
            <a href="/">Home</a>
            <a href="/services">Services</a>
            <a href="/about">About</a>
            <a href="/pages">Pages</a>
            <a href="/blocks">Blocks</a>
            <a href="/contact">Contact</a>
          </div>
          <a className="text-amber-100" href="/buy">
            Buy Now
          </a>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
