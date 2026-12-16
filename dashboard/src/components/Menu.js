import React, { useState, useEffect } from "react";

import { Link, useNavigate } from "react-router-dom";

const Menu = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  const [selectedMenu, setSelectedMenu] = useState(0);
  const [isProfileDropDown, setIsProfileDropDown] = useState(false);

  const handleMenuClick = (index) => {
    setSelectedMenu(index);
  };

  const handleProfileClick = () => {
    setIsProfileDropDown(!isProfileDropDown);
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token); //true if token exists false if not
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    navigate("/login");
  };

  const menuClass = "menu";
  const activeMenuClass = "menu selected";
  return (
    <div className="menu-container">
      <img src="media/images/kite-logo.svg" style={{ width: "50px" }} />
      <div className="menus">
        <ul>
          <Link
            style={{ textDecoration: "none" }}
            to="/"
            onClick={() => handleMenuClick(0)}
          >
            <li>
              <p className={selectedMenu === 0 ? activeMenuClass : menuClass}>
                Dashboard
              </p>
            </li>
          </Link>

          <Link
            style={{ textDecoration: "none" }}
            to="/orders"
            onClick={() => handleMenuClick(1)}
          >
            <li>
              <p className={selectedMenu === 1 ? activeMenuClass : menuClass}>
                Orders
              </p>
            </li>
          </Link>

          <Link
            style={{ textDecoration: "none" }}
            to="/holdings"
            onClick={() => handleMenuClick(2)}
          >
            <li>
              <p className={selectedMenu === 2 ? activeMenuClass : menuClass}>
                Holdings
              </p>
            </li>
          </Link>

          <Link
            style={{ textDecoration: "none" }}
            to="/positions"
            onClick={() => handleMenuClick(3)}
          >
            <li>
              <p className={selectedMenu === 3 ? activeMenuClass : menuClass}>
                Positions
              </p>
            </li>
          </Link>

          <Link
            style={{ textDecoration: "none" }}
            to="/funds"
            onClick={() => handleMenuClick(4)}
          >
            <li>
              <p className={selectedMenu === 4 ? activeMenuClass : menuClass}>
                Funds
              </p>
            </li>
          </Link>

          <Link
            style={{ textDecoration: "none" }}
            to="/apps"
            onClick={() => handleMenuClick(5)}
          >
            <li>
              <p className={selectedMenu === 5 ? activeMenuClass : menuClass}>
                Apps
              </p>
            </li>
          </Link>

          {!isLoggedIn ? (
            <>
              <Link
                style={{ textDecoration: "none" }}
                to="/signup"
                onClick={() => handleMenuClick(6)}
              >
                <li>
                  <p
                    className={selectedMenu === 6 ? activeMenuClass : menuClass}
                  >
                    Signup
                  </p>
                </li>
              </Link>
              <Link
                style={{ textDecoration: "none" }}
                to="/login"
                onClick={() => handleMenuClick(7)}
              >
                <li>
                  <p
                    className={selectedMenu === 7 ? activeMenuClass : menuClass}
                  >
                    Login
                  </p>
                </li>
              </Link>
            </>
          ) : (
            <>
              <Link
                style={{ textDecoration: "none" }}
                to="/login"
                onClick={() => handleLogout()}
              >
                <li>
                  <p
                    className={selectedMenu === 7 ? activeMenuClass : menuClass}
                  >
                    Logout
                  </p>
                </li>
              </Link>
            </>
          )}
        </ul>
        <hr />
        <div className="profile" onClick={handleProfileClick}>
          <div className="avatar">ZU</div>
          <p className="username">USERID</p>
        </div>
      </div>
    </div>
  );
};

export default Menu;
