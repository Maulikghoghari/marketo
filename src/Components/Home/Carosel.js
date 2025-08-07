import {React,useEffect}  from 'react'
import Carousel from 'react-bootstrap/Carousel';
import img1 from '../img/banner1.jpg';
import img2 from '../img/banner2-min.jpg';
import img3 from '../img/banner3.jpg';
import './Carosel.css'
import AOS from 'aos';

function Carosel() {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);
  return (
    <div>
      <Carousel>
        <Carousel.Item interval={10000}>
          <img src={img1} className='carousel-img' alt="" />
          <Carousel.Caption className='carousel-caption-1'>
            <p className='slide-1-code' data-aos="fade-down">Code: 25Market</p>
            <h1 className='slide-1-heding' data-aos="fade-right">Protect Eyes</h1>
            <p className='slide-1-text' data-aos="fade-left">Titanium Grade 2 folding clasp and safety push buttons with black carbide coating stocking the finest luxury</p>
            <a href='#' className='slide-1-btn' data-aos="fade-down">View Collections</a>
          </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item interval={10000} >
          <img src={img3} className='carousel-img' alt="" />
          <Carousel.Caption className='carousel-caption-2'>
            <div className="back-text">
              <h1>SUmmer</h1>
            </div>
            <div className="front-text">
              <p className='slide-2-code' data-aos="fade-left">Code: 25Market</p>
              <h1 className='slide-2-heding '>Buy 1 Get 1 Free</h1>
              <p className='slide-2-text ' data-aos="fade-left">Titanium Grade 2 folding clasp and safety push buttons <br /> with black carbide coating stocking the finest luxury</p>
              <a href='#' className='slide-2-btn'>View Collections</a>
            </div>

          </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item interval={10000}>
          <img src={img2} className='carousel-img' alt="" />
          <Carousel.Caption className='carousel-caption-3 '>
              <p className='slide-3-text'>Protect your eyes</p>
              <h1 className='slide-3-heding'>Get 25% OFF</h1>
              <p className='slide-3-code '>Code: 25Market</p>
              <a href='#' className='slide-2-btn'>View Collections</a>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>
    </div>
  )
}

export default Carosel
