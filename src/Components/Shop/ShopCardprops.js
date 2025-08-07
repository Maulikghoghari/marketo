import React from 'react'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import { CiShoppingCart } from "react-icons/ci";
import { FaRegEye } from "react-icons/fa";
import { CiHeart } from "react-icons/ci";
import './ShopCardpro.css';

function ShopCardprops(props) {
  return (
        <div className='col-md-3 my-3 shop-image-container'>
                    <Card sx={{ maxWidth: 345 }} className='shop-product-card'>
                        <CardActionArea>
                            <div>
                                <CardMedia
                                    component="img"
                                    height="170"
                                    image={props.image}
                                    alt="green iguana"
                                    className='shop-glasses-img'
                                />
                                <div className="shop-icons">
                                    <a href=""><CiShoppingCart/></a>
                                    <a href=""><FaRegEye/></a>
                                    <a href=""><CiHeart/></a>
                                </div>
                            </div>
                            <CardContent>
                                <Typography gutterBottom component="div" className='text-center shop-card-title'>
                                    {props.title}
                                </Typography>
                                <Typography gutterBottom component="div" className='d-flex justify-content-center gap-2'>
                                    <div className="shop-oldPrice">${props.oldprice}.00</div><div className="shop-newPrice">${props.newprice}.00</div>
                                </Typography>
                                <Typography variant="body2" gutterBottom sx={{ color: 'text.secondary' }} className='text-center shop-card-text'>
                                    {props.text}
                                </Typography>
                            </CardContent>
                        </CardActionArea>
                    </Card>
                </div>
  )
}

export default ShopCardprops
