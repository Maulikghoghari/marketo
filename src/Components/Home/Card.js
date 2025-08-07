import React from 'react'
import Cardprops from './Cardprops'
import cardImage1 from '../img/01-min.png'
import cardImage2 from '../img/02-min.png'
import cardImage3 from '../img/3-min.jpg'
import cardImage4 from '../img/04-min.png'
import cardImage5 from '../img/05-min.png'
import cardImage6 from '../img/6-min.jpg'
import cardImage7 from  '../img/5-min.jpg'
import cardImage8 from '../img/6_hover-min.jpg'

const CardData = [
    { image:cardImage1, text:"UV Protection Rectangular Sunglasses (15)  (For Women, Brown)", title:"Haute Sauce ", oldprice:"190",newprice:"160"},
    { image:cardImage2, text:"UV Protection Rectangular Sunglasses (15)  (For Women, Brown)", title:"Haute Sauce ", oldprice:"190",newprice:"160"},
    { image:cardImage3, text:"UV Protection Rectangular Sunglasses (15)  (For Women, Brown)", title:"Haute Sauce ", oldprice:"190",newprice:"160"},
    { image:cardImage4, text:"UV Protection Rectangular Sunglasses (15)  (For Women, Brown)", title:"Haute Sauce ", oldprice:"190",newprice:"160"},
    { image:cardImage5, text:"UV Protection Rectangular Sunglasses (15)  (For Women, Brown)", title:"Haute Sauce ", oldprice:"190",newprice:"160"},
    { image:cardImage6, text:"UV Protection Rectangular Sunglasses (15)  (For Women, Brown)", title:"Haute Sauce ", oldprice:"190",newprice:"160"},
    { image:cardImage7, text:"UV Protection Rectangular Sunglasses (15)  (For Women, Brown)", title:"Haute Sauce ", oldprice:"190",newprice:"160"},
    { image:cardImage8, text:"UV Protection Rectangular Sunglasses (15)  (For Women, Brown)", title:"Haute Sauce ", oldprice:"190",newprice:"160"},

]

function Card() {

    

    return (
        <div>
            <div className="container pt-5">
                <h2 className='text-center pb-5'>Recommended for you</h2>
                <div className="row">
                    {
                        CardData.map((el)=>{
                            return <Cardprops
                                image = {el.image}
                                text = {el.text}
                                title = {el.title}
                                oldprice = {el.oldprice}
                                newprice = {el.newprice}
                            />
                        })
                    }
                </div>
            </div>
        </div>
    )
}

export default Card
