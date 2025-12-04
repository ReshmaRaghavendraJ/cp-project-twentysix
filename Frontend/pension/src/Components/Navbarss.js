import { useState } from "react";
import { Link } from "react-router-dom";


export default function Navbarss() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="bg-yellow-500 border border-gray-200 dark:border-gray-700 px-2 sm:px-4 py-2.5 rounded dark:bg-gray-800 shadow">
        <div className="container flex flex-wrap justify-between items-center mx-auto">

          <Link to="/" className="flex items-center">
            <span className="self-center text-xl font-semibold whitespace-nowrap dark:text-white">
              Pension Eligibility & Expiry Tracking System
            </span>
          </Link>

          {/* Mobile Button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center p-2 ml-3 text-sm text-gray-500 rounded-lg 
                         hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 
                         dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16m-7 6h7"
                />
              </svg>
            </button>
          </div>

          {/* Menu Items */}
          <div className={`w-full md:block md:w-auto ${isOpen ? "" : "hidden"}`}>
            <ul className="flex flex-col mt-4 md:flex-row md:space-x-8 md:mt-0 md:text-sm md:font-medium">
              <li>
                <Link
                  to="/"
                  className="block py-2 pr-4 pl-3 text-white bg-blue-700 rounded 
                             md:bg-transparent md:text-blue-700 md:p-0 dark:text-white"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/About"
                  className="block py-2 pr-4 pl-3 text-gray-700 hover:text-blue-700 
                             md:p-0 dark:text-gray-400 dark:hover:text-white"
                >
                  About
                </Link>
              </li>

              <li>
                <Link
                  to="/Register"
                  className="block py-2 pr-4 pl-3 text-gray-700 hover:text-blue-700 
                             md:p-0 dark:text-gray-400 dark:hover:text-white"
                >
                  Register
                </Link>
              </li>

              <li>
                <Link
                  to="/Login"
                  className="block py-2 pr-4 pl-3 text-gray-700 hover:text-blue-700 
                             md:p-0 dark:text-gray-400 dark:hover:text-white"
                >
                  Login
                </Link>
              </li>

              <li>
                <Link
                  to="/Contact"
                  className="block py-2 pr-4 pl-3 text-gray-700 hover:text-blue-700 
                             md:p-0 dark:text-gray-400 dark:hover:text-white"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

        </div>
      </nav>
    </>
  );
}
