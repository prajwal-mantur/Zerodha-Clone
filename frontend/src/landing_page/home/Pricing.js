import React from 'react'

function Pricing() {
    return ( 
        <div className='container'>
            <div className='row'>
                <div className='col-6'>
                    <h1 className='mb-3 fs-4 ' >Unbeatable pricing</h1>
                    <p className=''>We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
                    <a href='' style={{textDecoration:"none"}}>See pricing <i class="fa-solid fa-arrow-right-long"></i></a>
                </div>
                <div className='col-6 text-center'>
                    <div className='row '>
                        <div className='col'>
                            <img src='media/images/pricing-eq.svg' style={{width:"75%"}} className='mb-1'></img>  
                            <p className='px-3 text-muted'>
                                 Free account opening
                            </p>
                        </div>
                        <div className='col'>
                            <img src='media/images/pricing-eq.svg' style={{width:"75%"}} className='mb-1'></img>
                            <p className='px-3 text-muted'>
                                Free equity delivery and direct mutual funds
                            </p>
                        </div>
                        <div className='col'>
                            <img src='media/images/other-trades.svg' style={{width:"75%"}} className='mb-1'></img>
                            <p className='px-3 text-muted'>
                                 Intraday and
F&O
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
     );
}

export default Pricing;

