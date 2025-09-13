 import React from 'react'
 import { Data } from '@/tyape/productdeteails';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Productslider from '../productslider/productslider';
 
 export default function Productdetalscard({product} : {product : Data}) {
   const {imageCover,title, ratingsAverage , price , category:{name} ,_id , description ,images} =product
   return (
     <div className="w-3/4 mx-auto py-6">
  <div className="flex flex-col md:flex-row gap-8 items-start">
    
    
    <div className="w-full md:w-1/3 gap-10">
     {/* <Image src= { imageCover} alt={title} width={200} height={100} className='w-full   object-cover rounded-2xl' /> */}
     <Productslider images={images}/>
    </div>

    
    <div className="w-full md:w-2/3 space-y-6 justify-between items-center m-auto ">
      <h1 className="text-2xl font-bold">{title}</h1>
      <p className="text-gray-600 leading-relaxed">{description}</p>
      <h5 className="text-main font-medium text-lg">{name}</h5>

      <div className="flex justify-between items-center text-lg font-semibold">
        <span>{price} EGP</span>
        <span className="flex items-center gap-2">
          <i className="fa-solid rating-color fa-star text-yellow-500"></i> 
          {ratingsAverage}
        </span>
      </div>

      <Button className="w-full bg-destructive rounded-2xl h-12 text-lg">
        Add to Cart
      </Button>
    </div>

  </div>
</div>

   )
 }
 