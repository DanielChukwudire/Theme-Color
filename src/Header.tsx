import React, { useEffect, useReducer, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router";

type State = boolean;
type Action = { type: "toggle" };

const reducer = (state: State, action: Action) => {
  switch (action.type) {
    case "toggle":
      return !state;
  }
};

const BurgerMenu: React.FC = () => {
  const [isOpen, dispatch] = useReducer(reducer, false);
  const [bgcolor, setbgcolor] = useState("");

  useEffect(() => {
    const changebgcolor = () => {
      const scroll = window.scrollY;

      if (scroll < 50) {
        setbgcolor("bg-red-300");
      } else if (scroll >= 50 && scroll < 750) {
        setbgcolor("bg-blue-300");
      } else if (scroll >= 50 && scroll < 1500) {
        setbgcolor("bg-white");
      } else if (scroll >= 50 && scroll < 2250) {
        setbgcolor("bg-indigo-300");
      } else if (scroll >= 50 && scroll < 3000) {
        setbgcolor("bg-yellow-300");
      } else if (scroll >= 50 && scroll < 3750) {
        setbgcolor("bg-pink-300");
      } else {
        setbgcolor("bg-green-300");
      }
    };
    window.addEventListener("scroll", changebgcolor);
    console.log("new color:", bgcolor);
  });

  return (
    <header
      className={`${bgcolor}  z-50 text-black flex fixed w-full h-20 justify-between items-center`}
    >
      <div className="text-xl font-bold">Logo</div>

      <button
        onClick={() => dispatch({ type: "toggle" })}
        className="md:hidden"
      >
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      <ul className="hidden md:flex gap-6">
        <Link to="/home">
          <li className="hover:text-blue-400 cursor-pointer">Home</li>
        </Link>
        <Link to="/about">
          <li className="hover:text-blue-400 cursor-pointer">About</li>
        </Link>

        <Link to="/contact">
          <li className="hover:text-blue-400 cursor-pointer">Contact</li>
        </Link>
      </ul>

      {isOpen && (
        <ul className="absolute top-16  w-full bg-gray-800 flex flex-col items-center gap-6 py-6 md:hidden shadow-lg">
          <Link to="/home">
            <li className="hover:text-blue-400 cursor-pointer">Home</li>
          </Link>
          <Link to="/about">
            <li className="hover:text-blue-400 cursor-pointer">About</li>
          </Link>
          <Link to="/contact">
            <li className="hover:text-blue-400 cursor-pointer">Contact</li>
          </Link>
        </ul>
      )}
    </header>
  );
};

export default BurgerMenu;
