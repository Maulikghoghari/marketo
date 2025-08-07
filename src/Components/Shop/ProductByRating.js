import React from 'react'
import './ProductByRating.css'
import img1 from '../img/01-min-100x100.png'
import img2 from '../img/02-min.png'
import img3 from '../img/03-min.png'

const products = [
    {
        name: 'Round',
        price: 425.0,
        image: img1,
    },
    {
        name: 'Cat-Eye',
        price: 570.0,
        image: img2,
    },
    {
        name: 'Clubmaster',
        price: 725.0,
        image: img3,
    },
];

const StarRating = () => (
    <div className="stars">★★★★★</div>
);


function ProductByRating() {
    return (
        <div className="product-list">
            <h2 className="title">Products By Rating</h2>
            {products.map((product, index) => (
                <div key={index} className="product">
                    <div>
                        <div className="product-name">{product.name}</div>
                        <StarRating />
                        <div className="price">${product.price.toFixed(2)}</div>
                    </div>
                    <img src={product.image} className="product-image" />
                </div>
            ))}
        </div>
    )
}

export default ProductByRating
