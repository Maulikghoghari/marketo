import React from 'react'
import img1 from '../img/feature1-min.jpg'
import img2 from '../img/feature2-min.jpg'
import comLogo1 from '../img/1-min1.png'
import comLogo2 from '../img/2-min1.png'
import comLogo3 from '../img/3-min1.png'
import comLogo4 from '../img/4-min1.png'
import comLogo5 from '../img/6-min1.png'
import './Glasses.css'


function Glasses() {
    return (
        <>
            <div className='container my-5 glasses'>
                <div className="row">
                    <div className="col-sm-6 pt-3">
                        <a href="#">
                            <img src={img1} alt="" />
                        </a>
                    </div>
                    <div className="col-sm-6 pt-3">
                        <a href="#">
                            <img src={img2} alt="" />
                        </a>
                    </div>
                </div>
            </div>
            <div className="container">
                <div className="row d-flex justify-content-evenly">
                    <div className="col-sm-2">
                        <img src={comLogo1} className='com-logo' alt="" />
                    </div>
                    <div className="col-sm-2">
                        <img src={comLogo2} className='com-logo' alt="" />
                    </div>
                    <div className="col-sm-2">
                        <img src={comLogo3} className='com-logo' alt="" />
                    </div>
                    <div className="col-sm-2">
                        <img src={comLogo4} className='com-logo' alt="" />
                    </div>
                    <div className="col-sm-2">
                        <img src={comLogo5} className='com-logo' alt="" />
                    </div>
                </div>
            </div>
        </>
    )
}

export default Glasses
