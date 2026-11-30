import { Link } from "react-router-dom";
import React from 'react'
import "./Navbar.css"

export default function Navbar(){
    return(
        <>

        {/* Top Shipping Bar  */}
        <div className="top-bar">
            <div className="container-fluid">
                <span className="new-badge">New</span>
                Free Shipping on orders above ₹499 | Easy 7-day Returns
            </div>
        </div>

        {/* Main Navbar */}
        <nav className="navbar navbar-expand-lg shop-navbar">
            <div className="container-fluid">

        {/* {Logo } */}
            <Link to="/">
            <img src="images/logo.png" alt="shopcart" className='shopKart-logo'/></Link>

            {/* All Categories Dropdown */}

            <div className="dropdown">
  <button className="btn btn-light dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
      All Categories
  </button>
  <ul className="dropdown-menu">
     <li><Link className="dropdown-item" to="/products">Electronics</Link></li>
        <li><Link className="dropdown-item" to="/products">Fashion</Link></li>
        <li><Link className="dropdown-item" to="/products">Shoes</Link></li>
        <li><Link className="dropdown-item" to="/products">Accessories</Link></li>
  </ul>
</div>

       {/* Navigation Links */}
<div className="nav-links">

    <Link to="/">Home</Link>
    <Link to="/products">Products</Link>
    <Link to="/deals">Deals</Link>
    <Link to="/about">About Us</Link>
    <Link to="/contact">Contact</Link>

</div>

{/* Search Bar */}
<div className="nav-search">
    <input
        type="text"
        placeholder="Search for products..."
    />
<button type="button">
    <i className="bi bi-search"></i>
</button></div>

{/* Wishlist */}
{/* Wishlist */}
<Link to="/wishlist" className="nav-icon">
    <i className="bi bi-heart"></i>
</Link>

{/* Cart */}
<Link to="/cart" className="nav-icon cart-icon">
    <i className="bi bi-cart3"></i>
    <span className="cart-count">3</span>
</Link>






            {/* <div className="dropdown px-3">
                <button class="btn btn-light dropdown-toggle ">Dropdown Button</button>
            </div> */}
</div>
        </nav>

        

       </>
    )
}


