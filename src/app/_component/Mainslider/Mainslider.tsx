'use client'
import Image from "next/image";
import React from "react";
import Slider from "react-slick";

export default function  Mainslider() {
  const settings = {
      arrows:false,
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay:true,
    autoplaySpeed:2000
  };
  return (
   <div className=" m-6">
     <div className="w-full">
        <Slider {...settings}>
      <div>
        <Image src='/images/slider-image-1.jpeg'alt="slider1" width={1000} height={1000} className="w-full h-96 object-cover"/>
      </div>
      <div>
        <Image src='/images/slider-image-2.jpeg'alt="slider2" width={1000} height={1000}className="w-full h-96 object-cover"/>
      </div>
      <div>
        <Image src='/images/slider-image-3.jpeg'alt="slider3" width={1000} height={1000}className="w-full h-96 object-cover"/>
      </div> 
       
    </Slider>


     </div>
    
   </div>
  );
}