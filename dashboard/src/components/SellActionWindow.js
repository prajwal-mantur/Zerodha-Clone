import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

import {GeneralContext} from "./GeneralContext";
import "./BuyActionWindow.css";

function SellActionWindow({ uid }) {
  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(1);

  const { closeSellWindow } = useContext(GeneralContext);
  const handleSellClick = () => {
    axios
      .post("http://localhost:3002/newOrder", {
        name: uid,
        qty: stockQuantity,
        price: stockPrice,
        mode: "SELL",
      })
      .then(() => {
        console.log("Sell order created");
        closeSellWindow();
      });
  };

  const handleCancelClick = () => {
    closeSellWindow();
  };

  return (
    <div className="containerClass" id="sell-window" draggable="true">
      <div className="regular-order">
        <div className="inputs">
          <fieldset>
            <legend>Qty</legend>
            <input type="number" name="qty" id="qty" onChange={(e)=>setStockQuantity(e.target.value)} value={stockQuantity}/>
          </fieldset>
          <fieldset>
            <legend>Price</legend>
            <input type="number" name="price" id="price" step={0.05} onChange={(e)=>setStockPrice(e.target.value)} value={stockPrice}/>
          </fieldset>
        </div>
      </div>

      <div className="buttons">
        <span>Margin required &#8377;140.65</span>
        <div>
          <Link className="btn btn-orange" onClick={handleSellClick} to="">
            Sell
          </Link>
          <Link className="btn btn-grey" to="" onClick={handleCancelClick}>
            Cancel
          </Link>
        </div>
      </div>
    </div>
  );
}

export default SellActionWindow;


// http://www.freecodecamo.or/news/how-to-secure-your-mern-stack-application