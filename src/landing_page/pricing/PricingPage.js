import React from 'react'

import Brokerage from './Brokerage';
import Hero from './Hero';
import OpenAccount from '../OpenAccount'
import Pricing from './Pricing';

function PricingPage() {
    return ( 
        <>
        <Hero/>
        <OpenAccount/>
        <Pricing/>
        <Brokerage/>
        </>
     );
}

export default PricingPage;