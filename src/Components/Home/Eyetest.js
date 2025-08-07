import React from 'react'
import img1 from '../img/eye-test-img.jpg'
import './Eyetest.css'

function Eyetest() {
  return (
    <div>
      <div className="container pt-5">
        <div className="row">
            <div className="col-md-6 my-auto eyetest-content">
                <h1>Book a home eye test</h1>
                <h3>Get 6 sigma Eye Test % 150+ trendy
                    frames to choose from</h3>
                <button className='booknow-btn'>Book now</button>
            </div>
            <div className="col-md-6 pt-2">
                <img src={img1} className='eye-test-img' alt="" />
            </div>
        </div>
      </div>
    </div>
  )
}

export default Eyetest
