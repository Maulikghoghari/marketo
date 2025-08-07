import React from 'react'
import Filter from './Filter'
import ShopHeader from './ShopHeader'
import ProductByRating from './ProductByRating'
import ShopCard from './ShopCard'

function ShopMain() {
  return (
    <div className='container'>
        <div className="row">
            <div className="col-sm-4">
              <div className="row">
                <div className="col-sm-12 pb-5">
                <Filter/>
                </div>
                <div className="col-sm-12">
                  <ProductByRating/>
                </div>
              </div>
            </div>
            <div className="col-sm-8">
                <ShopHeader/>
                <ShopCard/>
            </div>
        </div>
      
    </div>
  )
}

export default ShopMain
