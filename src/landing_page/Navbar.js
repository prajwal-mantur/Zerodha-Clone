
import React from "react";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg border-bottom" style={{backgroundColor:"#FFF"}}>
      <div className="container">

        {/* Brand */}
        <a className="navbar-brand" href="#">
          <img src="media/images/logo.svg" style={{width:"25%"}}></img>
        </a>

        {/* Mobile Toggle Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Content */}
        <div className="collapse navbar-collapse" id="navbarContent">

          {/* Navigation Links */}
          

          {/* Search Form */}
          <form className="d-flex" role="search">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">

            <li className="nav-item">
              <a className="nav-link active active" aria-current="page" href="#">
                Signup
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link active" href="#">
                About
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link active" href="#">
                Product
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link active" href="#">
                Pricing
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link active" href="#">
                Support
              </a>
            </li>

            <li className="nav-item">
                <a className="nav-link active" href="#">
                <i class="fa-solid fa-bars"></i>
              </a>
              
            </li>

          </ul>
          </form>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
