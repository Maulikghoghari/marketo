import React from 'react'
import ShopCardprops from './ShopCardprops'
import cardImage1 from '../img/01-min.png'
import cardImage2 from '../img/02-min.png'
import cardImage3 from '../img/3-min.jpg'
import cardImage4 from '../img/04-min.png'
import cardImage5 from '../img/05-min.png'
import cardImage6 from '../img/6-min.jpg'
import cardImage7 from  '../img/5-min.jpg'
import cardImage8 from '../img/6_hover-min.jpg'
import cardImage9 from  '../img/2-min.jpg'
import cardImage10 from  '../img/5-min.jpg'
import cardImage11 from  '../img/5-min.jpg'
import cardImage12 from  '../img/5-min.jpg'
// import cardImage13 from  '../img/5-min.jpg'

const CardData = [
    { image:cardImage1, text:"UV Protection Rectangular Sunglasses (15)  (For Women, Brown)", title:"Haute Sauce ", oldprice:"190",newprice:"160"},
    { image:cardImage2, text:"UV Protection Rectangular Sunglasses (15)  (For Women, Brown)", title:"Haute Sauce ", oldprice:"190",newprice:"160"},
    { image:cardImage3, text:"UV Protection Rectangular Sunglasses (15)  (For Women, Brown)", title:"Haute Sauce ", oldprice:"190",newprice:"160"},
    { image:cardImage4, text:"UV Protection Rectangular Sunglasses (15)  (For Women, Brown)", title:"Haute Sauce ", oldprice:"190",newprice:"160"},
    { image:cardImage5, text:"UV Protection Rectangular Sunglasses (15)  (For Women, Brown)", title:"Haute Sauce ", oldprice:"190",newprice:"160"},
    { image:cardImage6, text:"UV Protection Rectangular Sunglasses (15)  (For Women, Brown)", title:"Haute Sauce ", oldprice:"190",newprice:"160"},
    { image:cardImage7, text:"UV Protection Rectangular Sunglasses (15)  (For Women, Brown)", title:"Haute Sauce ", oldprice:"190",newprice:"160"},
    { image:cardImage9, text:"UV Protection Rectangular Sunglasses (15)  (For Women, Brown)", title:"Haute Sauce ", oldprice:"190",newprice:"160"},
    { image:cardImage10, text:"UV Protection Rectangular Sunglasses (15)  (For Women, Brown)", title:"Haute Sauce ", oldprice:"190",newprice:"160"},
    { image:cardImage11, text:"UV Protection Rectangular Sunglasses (15)  (For Women, Brown)", title:"Haute Sauce ", oldprice:"190",newprice:"160"},
    { image:cardImage12, text:"UV Protection Rectangular Sunglasses (15)  (For Women, Brown)", title:"Haute Sauce ", oldprice:"190",newprice:"160"},
    { image:cardImage8, text:"UV Protection Rectangular Sunglasses (15)  (For Women, Brown)", title:"Haute Sauce ", oldprice:"190",newprice:"160"},
]

function ShopCard() {
  return (
    <div>
        <div className="container pt-5">
                <div className="row">
                    {
                        CardData.map((el)=>{
                            return <ShopCardprops
                                image = {el.image}
                                title = {el.title}
                                oldprice = {el.oldprice}
                                newprice = {el.newprice}
                                text = {el.text}
                            />
                        })
                    }
                </div>
            </div>
    </div>
  )
}

export default ShopCard
