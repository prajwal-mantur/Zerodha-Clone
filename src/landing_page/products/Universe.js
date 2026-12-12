import React from 'react'

function Universe() {
    return ( 
        <div className='container p-5 mb-3'>
            <div className='row text-center'>
                <h4 className='mt-5 mb-4' style={{lineHeight:0.7, color:"#444", fontWeight:400}}>The Zerodha Universe</h4>
                <p className='text-muted mb-5' style={{fontSize:"18px", fontWeight:"400"}}>
                    Extend your trading and investment experience even further with our partner platforms
                </p>
            </div>

            {/* Row 1 */}
            <div className="row text-center mb-4">
                <div className='col-md-4 p-3 text-muted'>
                    <img src='media/images/zerodhaFundhouse.png' style={{ height: "50px", objectFit: "contain" }} className='mb-3' />
                    <p style={{fontSize:"12px", fontWeight:"600"}}>
                        Our asset management venture <br />
                        that is creating simple and transparent index<br />
                        funds to help you save for your goals.
                    </p>
                </div>

                <div className='col-md-4 p-3 text-muted'>
                    <img src='media/images/sensibullLogo.svg' style={{ height: "50px", objectFit: "contain" }} className='mb-3' />
                    <p style={{fontSize:"12px", fontWeight:"600"}}>
                        Options trading platform that lets you <br />
                        create strategies, analyze positions, and examine <br />
                        data points like open interest, FII/DII, and more.
                    </p>
                </div>

                <div className='col-md-4 p-3 text-muted'>
                    <img src='media/images/tijori.svg' style={{ height: "50px", objectFit: "contain" }} className='mb-3' />
                    <p style={{fontSize:"12px", fontWeight:"600"}}>
                        Investment research platform<br />
                        that offers detailed insights on stocks,<br />
                        sectors, supply chains, and more.
                    </p>
                </div>
            </div>

            {/* Row 2 */}
            <div className="row text-center">
                <div className="col-md-4 p-3 text-muted">
                    <img src='media/images/streakLogo.png' style={{ height: "50px", objectFit: "contain" }} className='mb-3' />
                    <p style={{fontSize:"12px", fontWeight:"600"}}>
                        Systematic trading platform <br />
                        that allows you to create and backtest <br />
                        strategies without coding.
                    </p>
                </div>

                <div className='col-md-4 p-3 text-muted'>
                    <img src='media/images/smallCaseLogo.png' style={{ height: "50px", objectFit: "contain" }} className='mb-3' />
                    <p style={{fontSize:"12px", fontWeight:"600"}}>
                        Thematic investing platform<br />
                        that helps you invest in diversified<br />
                        baskets of stocks on ETFs.
                    </p>
                </div>

                <div className='col-md-4 p-3 text-muted'>
                    <img src='media/images/dittoLogo.png' style={{ height: "50px", objectFit: "contain" }} className='mb-3' />
                    <p style={{fontSize:"12px", fontWeight:"600"}}>
                        Personalized advice on life<br />
                        and health insurance. No spam<br />
                        and no mis-selling.
                    </p>
                </div>
            </div>

            <div className='row mt-3 p-3'>
                <button className='p-2 btn btn-primary fs-5  mt-3' style={{width:"20%", margin: "0 auto"}}>Sign up for free</button>
            </div>
        </div>
     );
}

export default Universe;