import React, { useReducer, useState, useEffect } from "react";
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
        setbgcolor("bg-green-300");
      } else if (scroll >= 50 && scroll < 550) {
        setbgcolor("bg-yellow-400");
      } else if (scroll >= 50 && scroll < 1100) {
        setbgcolor("bg-indigo-400");
      } else if (scroll >= 50 && scroll < 1650) {
        setbgcolor("bg-blue-400");
      } else {
        setbgcolor("bg-black");
      }
    };
    window.addEventListener("scroll", changebgcolor);
    console.log("new color:", bgcolor);
  });
  return (
    <>
      <header
        className={`z-50 fixed w-full h-25 flex flrx-col items-center justify-between ${bgcolor}`}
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
            <li className="hover:text-white text-xl"></li>
          </Link>
          <Link to="/about">
            <li className="hover:text-white text-xl"></li>
          </Link>
          <Link to="/contact">
            <li className="hover:text-white text-xl"></li>
          </Link>
        </ul>
        {isOpen && (
          <ul className="absolute top-16 w-full bg-blue-600 flex flex-col items-center gap-6 py-10 md:hidden shadow-lg">
            <Link to="/home">
              <li className="hover:text-white text-xl"></li>
            </Link>
            <Link to="/about">
              <li className="hover:text-white text-xl"></li>
            </Link>
            <Link to="/contact">
              <li className="hover:text-white text-xl"></li>
            </Link>
          </ul>
        )}
      </header>
    </>
  );
};
export default BurgerMenu;
