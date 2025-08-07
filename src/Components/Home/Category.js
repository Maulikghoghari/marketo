import React from 'react'
import './Category.css'
import img1 from '../img/04-min.png'

function Category() {
    return (
        <div>
            <h1 className='text-center py-5'>Top Categories</h1>
            <div className="container-fluid">
                <div className="row d-flex justify-content-center">
                    <div className="col-md-5 mt-3 category-container-1">
                        <h5>Hooper</h5>
                        <h2>Black Full Rim Wayfarer</h2>
                        <img src={img1} alt="" />
                        <button type="button" className='category-btn'>25% <span>offer</span></button>
                    </div>
                    <div className="col-md-6 ms-2">
                        <div className="container-fluid ms-3">
                            <div className="row gap-4">
                                <div className="col-md-5 mt-3 category-container">
                                    <h5>Hooper</h5>
                                    <h4>Black Full Rim Wayfarer</h4>
                                    <img src={img1} alt="" />
                                </div>
                                <div className="col-md-5 mt-3  category-container">
                                    <h5>Hooper</h5>
                                    <h4>Black Full Rim Wayfarer</h4>
                                    <img src={img1} alt="" />
                                </div>
                            </div>
                        </div>
                        <div className="container-fluid ms-3">
                            <div className="row gap-4">
                                <div className="col-md-5 mt-3 category-container">
                                    <h5>Hooper</h5>
                                    <h4>Black Full Rim Wayfarer</h4>
                                    <img src={img1} alt="" />
                                </div>
                                <div className="col-md-5 mt-3 category-container">
                                    <h5>Hooper</h5>
                                    <h4>Black Full Rim Wayfarer</h4>
                                    <img src={img1} alt="" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Category
