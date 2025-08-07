import React from 'react'
import img1 from '../img/rewards.jpg'
import './Rewards.css'
import { LuBaggageClaim } from "react-icons/lu";


function Rewards() {
  return (
    <div className='rewards'>
        <div className="container">
            <div className="row">
                <div className="col-md-7 rewards-text">
                    <div className="rewards-back-text">
                        <h1>Summer</h1>
                    </div>
                    <div className="rewards-front-text">
                        <h1>join now & earn 5% rewards on every order.</h1>
                        <h3 className='price'>$350.00 <span className='old-price'>$460.00</span></h3>
                        <a href="" className='buy-btn'><LuBaggageClaim/> Buy Now</a>
                    </div>
                </div>
                <div className="col-md-5 img-container">
                    <img  src={img1} alt="" className='rewares-img' />
                </div>
            </div>
        </div>
    </div>
  )
}

export default Rewards
