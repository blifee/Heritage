import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/navbar.css";
import {
  FaSearch,
  FaMapMarkerAlt,
  FaHeadset,
  FaShoppingCart,
  FaUser,
} from "react-icons/fa";

const Navbar = () => {
  const [openMenu, setOpenMenu] = useState(false);

  return (

    <header className="navbar">
        
      {/* Logo */}
      <Link to="/" className="logo">
        <span className="logo-text">
            <img className="lo" src="src\images\logo.png" alt="" />
        </span>
        
      </Link>

      {/* Search + Category Wrapper */}
      <div className="search-category-wrap">
        {/* Category Dropdown */}
        <div
          className="category"
          onMouseEnter={() => setOpenMenu(true)}
          onMouseLeave={() => setOpenMenu(false)}
        >
          <button className="category-btn">
            All Category <span>▾</span>
          </button>

          {openMenu && (
            <div className="dropdown">
              <ul className="left-menu">
                <li>
                  <Link to="/water-heaters">Water Heaters</Link>
                </li>

                <li className="has-sub">
                  <span>Tower & Kitchen Cooling Fans ›</span>
                  <div className="sub-menu">
                    <Link to="/tower-fans">Tower Fans</Link>
                    <Link to="/kitchen-fans">Kitchen Cooling Fan</Link>
                  </div>
                </li>

                <li>
                  <Link to="/air-coolers">Air Coolers</Link>
                </li>
              </ul>
            </div>
          )}
        </div>

        {/* Search Bar */}
        <div className="search-bar">
          <input type="text" placeholder="Search for BLDC Cooler" />
          <button>
            <FaSearch className="search" />
          </button>
        </div>
      </div>

      {/* Right Icons */}
      <div className="nav-icons">
        <Link to="/location" className="icon-box">
          <FaMapMarkerAlt />
        </Link>
        <Link to="/support" className="icon-box">
          <FaHeadset />
        </Link>
        <Link to="/cart" className="icon-box cart">
          <FaShoppingCart />
          {/* <span className="count">4</span> */}
        </Link>
        <Link to="/account" className="icon-box">
          <FaUser />
        </Link>
      </div>
    </header>
  );
};

export default Navbar;
