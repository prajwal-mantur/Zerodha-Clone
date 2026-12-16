import React from "react";
import{Link, useNavigate} from 'react-router-dom';

import Menu from "./Menu";
import { useState } from "react";
import { useEffect } from "react";

const TopBar = () => {
  const[isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  

  return (
    <div className="topbar-container">
      <div className="indices-container">
        <div className="nifty">
          <p className="index">NIFTY 50</p>
          <p className="index-points">{100.2} </p>
          <p className="percent"> </p>
        </div>
        <div className="sensex">
          <p className="index">SENSEX</p>
          <p className="index-points">{100.2}</p>
          <p className="percent"></p>
        </div>
      </div>

      <Menu />
    </div>
  );
};

export default TopBar;