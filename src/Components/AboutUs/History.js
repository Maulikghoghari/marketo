import React from 'react'
import './History.css'
import img1 from '../img/about_us_img_111.png'

function History() {
    return (
        <div className='container-fluid pb-5'>
            <div className="row">
                <div className="col-md-7">
                    <div className="history-back-text">
                        <h1>HISTORY</h1>
                    </div>
                    <div className="history-front-text">
                        <h5>OUR HISTORY</h5>
                        <h1>Creative and renovate fashion trends</h1>
                        <p>Collaboratively administrate empowered markets via plug-and-play maintain networks. Dynamically usable procrastinate B2B users after installed base benefits. Dramatically visualize customer directed convergence without revolutionary ROI.</p>
                        <div className="about-content
                        ">
                            <div className="experience">
                                <h1>12</h1>
                                <p>Years Experience</p>
                            </div>
                            <div className="customer">
                                <h1>20K</h1>
                                <p>Happy Customers</p>
                            </div>
                            <div className="clinet">
                                <h1>100%</h1>
                                <p>Clients Satisfaction</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-5 history-img-container">
                    <img src={img1} alt="" className='history-img' />
                </div>
            </div>

        </div>
    )
}

export default History
