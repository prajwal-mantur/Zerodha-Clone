import React, {useContext, useState} from "react";

import {GeneralContext} from './GeneralContext';
import {Link} from 'react-router-dom';
import './BuyActionWindow.css'
import axios  from "axios";

function BuyActionWindow({uid}) {

  const[stockQuantity, setStockQuantity] = useState(1);
  const[stockPrice, setStockPrice] = useState(1);

  const {closeBuyWindow} = useContext(GeneralContext);
  const handleBuyClick = ()=> {
    axios.post("http://localhost:3002/newOrder",{
        name: uid,
        qty: stockQuantity,
        price: stockPrice,
        mode: "BUY"
    }).then(()=>{
      console.log("Order created");
      closeBuyWindow();
    })
  }
    const handleCancelClick = ()=>{
        closeBuyWindow();
    }
  return (
    <div className="containerClass" id="buy-window" draggable="true">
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
            <Link className='btn btn-blue' onClick={handleBuyClick} to="">Buy</Link>
            <Link className="btn btn-grey" to="" onClick={handleCancelClick}>Cancel
            </Link>
        </div>
      </div>
    </div>
  );
}

export default BuyActionWindow;
