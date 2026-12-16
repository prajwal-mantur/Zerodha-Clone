import React, { useState } from 'react'
import BuyActionWindow from './BuyActionWindow'
import SellActionWindow from './SellActionWindow';

export const GeneralContext = React.createContext({
    openBuyWindow : (uid)=>{},
    closeBuyWindow: (uid)=> {},
    openSellWindow: (uid)=> {},
    closeSellWindow: (uid)=> {}
});



export const GeneralContextProvider = (props)=>{
    const[isBuyWindowOpen, setIsBuyWindowOpen] = useState(false);
    const[selectedStockUID, setSelectedStockUID] = useState("");
    const[isSellWindowOpen, setIsSellWindowOpen] = useState(false);
    

    const handleOpenBuyWindow = (uid)=>{
        setIsSellWindowOpen(false);
        setIsBuyWindowOpen(true);
        setSelectedStockUID(uid);
    };
    // handleing close open window
    const handleCloseWindow = ()=>{
        setIsBuyWindowOpen(false);
        setSelectedStockUID("");
    }

    const handleOpenSellWindow = (uid)=>{
        setIsSellWindowOpen(true);
        setIsBuyWindowOpen(false);
        setSelectedStockUID(uid);
    }

    const handleCloseSellWindow = (uid)=>{
        setIsSellWindowOpen(false);
        setSelectedStockUID(uid);
    }

    return (
        <GeneralContext.Provider value={{openBuyWindow: handleOpenBuyWindow, closeBuyWindow: handleCloseWindow, openSellWindow: handleOpenSellWindow, closeSellWindow: handleCloseSellWindow}}>
            {props.children}
            {isBuyWindowOpen && <BuyActionWindow uid={selectedStockUID}/>}
            {isSellWindowOpen && <SellActionWindow uid={selectedStockUID}/>}
        </GeneralContext.Provider>
    );
};

export default GeneralContext;