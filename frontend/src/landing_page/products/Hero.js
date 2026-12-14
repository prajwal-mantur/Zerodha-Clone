import React from 'react'

function Hero() {
    return ( 
        <div className='container p-5 mb-3 border-bottom'>
            <div className='row text-center' >
                
                <h1 className='mt-5 fs-3 mb-4' style={{lineHeight:0.7}}>Zerodha Products</h1>
                <p className='text-muted mb-4' style={{fontSize:"20px", fontWeight:"400"}}>
                    Sleek, modern, and intuitive trading platforms
                </p>
                <p style={{fontSize:"17px"}} className='text-muted' >Check out our <a href="" style={{ textDecoration: "none" }}>
                     investment offerings <i class="fa-solid fa-arrow-right-long"></i>
                </a>
                </p>
            </div>

        </div>
    );
}

export default Hero;