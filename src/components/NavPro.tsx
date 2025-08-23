"use client";
import React from "react";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import XIcon from "@mui/icons-material/X";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

function Navpro() {
  return (
    <nav className="bg-pink-bg py-6 flex justify-around items-center w-full shadow-md shadow-pink-primary/30">
      <ul className="flex space-x-4">
        <li>
          <a href="">
            <FacebookIcon fontSize="large" className="text-pink-primary " />
          </a>
        </li>
        <li>
          <a href="">
            <InstagramIcon fontSize="large" className="text-pink-primary" />
          </a>
        </li>
        <li>
          <a href="">
            <XIcon fontSize="large" className="text-pink-primary" />
          </a>
        </li>
      </ul>

      <ul>
        <li>
          <h1 className="font-ephesis text-6xl text-pastel-yellow text-shadow-lg text-shadow-pink-primary">
            CakeGlam
          </h1>
        </li>
      </ul>

      <ul className="flex space-x-4">
        <li>
          <div className="border-r-3 border-pink-primary pr-4">
            <button>
              <ShoppingCartIcon
                fontSize="large"
                className="text-pink-primary"
              />
            </button>
          </div>
        </li>
        <li>
          <a className="font-dm_serif text-pink-primary text-2xl">Log in</a>
        </li>
      </ul>
    </nav>
  );
}

export default Navpro;
