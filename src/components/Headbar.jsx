import React from 'react'
import { FaArrowRight, FaBars, FaPhone } from "react-icons/fa"
import logo from "../assets/EEDImages/bag2.png"

const Headbar = () => {
  return (
    <div>
      <header className="header">
                <nav className="nav-bar">
                    <div className="logo">
                        <img src={logo} alt="logo" />
                        <span className="text">[ Shop Name ]</span>
                    </div>
                    <ul className="ul-list">
                        <li>Home</li>
                        <li>Shop</li>
                        <li>About Us</li>
                    </ul>

                </nav>

                <div className="button-container">
                    <button className="join header-btn">
                      Join Us
                      <FaArrowRight />
                    </button>
                    <div className="contact">
                     <button className="contact-btn header-btn">
                      <span>Contact Us</span>
                      <FaPhone size={20} color="white"/>
                    </button>
                    </div>
                </div>

                <div className="menu-bar">
                    <FaBars size={30} color='white'/>
                </div>
             </header>
    </div>
  )
}

export default Headbar