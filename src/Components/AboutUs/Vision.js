import React from 'react'
import img1 from '../img/about_us_img_211.png'
import './Vision.css'

function Vision() {
    return (
        <div className='container-fluid py-5 vision'>
            <div className="row">
                <div className="col-md-6 vision-img-container">
                    <img src={img1} alt="" className='vision-img' />
                </div>
                <div className="col-md-6">
                    <div className="vision-back-text">
                        <h1>VISION</h1>
                    </div>
                    <div className="vision-front-text">
                        <h5>OUR vision</h5>
                        <h1>We are marketpress</h1>
                        <p>Dynamically procrastinate B2C users after installed base benefits. Dramatically visualize customer directed convergence without revolutionary ROI.</p>
                        <div className="vision-content">
                            <p>Credibly innovate granular internal</p>
                            <p>Grantedly underconstructions reloaded</p>
                            <p>Interactively procrastinate high-payoff</p>
                            <p>Completely synergize resource taxing relationships</p>
                        </div>
                    </div>
                </div>

            </div>

        </div>
    )
}

export default Vision
