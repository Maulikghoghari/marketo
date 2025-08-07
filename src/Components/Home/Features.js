import React from 'react'
import { FaCar } from "react-icons/fa";
import { IoIosPeople } from "react-icons/io";
import { RiArrowTurnBackFill } from "react-icons/ri";
import { PiBank } from "react-icons/pi";
import { LuHeadset } from "react-icons/lu";
import './features.css'

function Features() {
    return (
        <div className='features pt-5'>
            <div className="container">
                <div className="row gap-2 d-flex justify-content-center features-item">
                    <div className="col-sm-2 d-flex gap-2 justify-content-center">
                        <div className="icon">
                            <h2><FaCar /></h2>
                        </div>
                        <div className="text pt-1">
                            <h5>Free Delivery</h5>
                            <p>from $79</p>
                        </div>
                    </div>
                    <div className="col-sm-2 d-flex gap-2 justify-content-center">
                        <div className="icon">
                            <h2><IoIosPeople /></h2>
                        </div>
                        <div className="text pt-1">
                            <h5>99% Customer</h5>
                            <p>feedbacks</p>
                        </div>
                    </div>
                    <div className="col-sm-2 d-flex gap-2 justify-content-center">
                        <div className="icon">
                            <h2> <RiArrowTurnBackFill /></h2>
                        </div>
                        <div className="text pt-1">
                            <h5>10 Days</h5>
                            <p>for free return</p>
                        </div>
                    </div>
                    <div className="col-sm-2 d-flex gap-2 justify-content-center">
                        <div className="icon">
                            <h2><PiBank /></h2>
                        </div>
                        <div className="text pt-1">
                            <h5>Payment</h5>
                            <p>secure system</p>
                        </div>
                    </div>
                    <div className="col-sm-2 d-flex gap-2 justify-content-center">
                        <div className="icon">
                            <h2><LuHeadset /></h2>
                        </div>
                        <div className="text pt-1">
                            <h5>24/7</h5>
                            <p>online supports</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Features
