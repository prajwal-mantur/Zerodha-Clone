import React from 'react'

function Pricing() {
    return ( 
        <>
            <div className='container' >
                <div className='row text-center align-items-start text-muted'>
                    <div className='col-md-4 p-3'>
                        <img src='media/images/pricing-eq.svg' style={{width:"70%", objectFit:"contain"}} className='mb-4'></img>
                        <h3 style={{color:"#424242"}} className='mb-4'>Free equity delivery</h3>
                        <p>All equity delivery investments (NSE, BSE),<br></br> are absolutely free — ₹ 0 brokerage.</p>

                    </div>
                    <div className='col-md-4 p-3'>
                        <img src='media/images/other-trades.svg' style={{width:"70%", objectFit:"contain"}} className='mb-4'></img>
                        <h3 style={{color:"#424242"}} className='mb-4'>Intraday and F&O trades</h3>
                        <p>
                            Flat ₹ 20 or 0.03% (whichever is lower) per <br></br> executed order on intraday trades across <br></br>equity, currency, and commodity trades.<br></br> Flat ₹20 on all option trades.
                        </p>
                    </div>
                    <div className='col-md-4 p-3'>
                        <img src='media/images/pricing-eq.svg' style={{width:"70%", objectFit:"contain"}} className='mb-4'></img>
                        <h3 style={{color:"#424242"}} className='mb-4'>Free direct MF</h3>
                        <p>
                            All direct mutual fund investments<br></br> are absolutely free — ₹ 0 commissions & DP charges.
                        </p>
                    </div>
                </div>
            </div>
        
        </>
     );
}

export default Pricing;