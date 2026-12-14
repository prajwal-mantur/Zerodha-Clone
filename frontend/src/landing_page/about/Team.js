import React from 'react'

function Team() {
    return ( 
        <>
        <div className='container'>
            <div className='row  border-top'>
                <h1 className='fs-3 text-center mt-5' style={{fontWeight:"500", color:"#444", lineHeight:1.5}} >
                 People
                 </h1>      
            </div>
        
            <div className='row text-muted mt-3' style={{lineHeight:1.8, fontSize:"1.05em"}}>
                  <div className='col-6 mt-5 text-center '>
                       <img src='media/images/nithinKamath.jpg' style={{borderRadius:"100%", width:"55%"}}></img> <br></br> <br></br>

                       <h4 className='' style={{fontWeight:"400", fontSize:"18px"}}>Nithin Kamath</h4>

                        <h5 style={{fontWeight:"400", fontSize:"14px"}}>Founder, CEO</h5>
                  </div>
                  <div className='col-6 mt-5'>
                    <p>Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry.</p>

                    <p>He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).</p>

                    <p>Playing basketball is his zen.</p>
                    <p> Connect on<a href="" style={{textDecoration:"none"}}> Homepage</a> / <a href="" style={{textDecoration:"none"}}>TradingQnA</a> / <a href="" style={{textDecoration:"none"}}>Twitter</a></p>
                  </div>
            </div>
        </div>
        </>
     );
}

export default Team;