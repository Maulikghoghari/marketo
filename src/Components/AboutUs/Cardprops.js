import React from 'react'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import './Cardpro.css';

function Cardprops(props) {
    return (
        <div className='col-md-3 my-3 image-container'>
            <Card sx={{ maxWidth: 345 }} className='product-card'>
                <CardActionArea>
                    <div>
                        <CardMedia
                            component="img"
                            height="170"
                            image={props.image}
                            alt="green iguana"
                            className='glasses-img'
                        />
                        <div className="about-icons">
                            <a href=""><FaFacebookF/></a>
                            <a href=""><FaTwitter/></a>
                            <a href=""><FaInstagram/></a>
                        </div>
                    </div>
                    <CardContent>
                        <Typography gutterBottom  className='text-center card-text card-title'>
                            {props.title}
                        </Typography>
                        <Typography gutterBottom  className='text-center card-name'>
                            {props.name}
                        </Typography>
                    </CardContent>
                </CardActionArea>
            </Card>
        </div>
    )
}
export default Cardprops
