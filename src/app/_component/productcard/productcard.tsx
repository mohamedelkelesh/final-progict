import React from 'react'
import {
    
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import   Image   from 'next/image';
import { product } from '@/tyape/product';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
 

export default function ProduCtcard({product}:{product:product}) {
    const {imageCover,title, ratingsAverage , price , category:{name} ,_id } =product
  return ( 
    <Card>
 <Link href={'/products/'+_id}>
 


  <CardHeader>
   <Image src= { imageCover} alt={title} width={200} height={100} className='w-full h-72 object-cover rounded-2xl' />
     
  </CardHeader>

  <CardContent>
     <CardTitle className='text-chart-2'> {name}</CardTitle>
     <CardTitle> {title.split(" ").slice(0,2).join(" ")}</CardTitle>
    <div className='flex justify-between items-center'>
        <span>
             {price} EGP 
        </span>
    
        <span> <i className="fa-solid rating-color fa-star"></i> {ratingsAverage} </span>
    </div>
  </CardContent>
  <CardFooter>
    <Button className='w-full bg-destructive rounded-2xl '>add to card</Button>
  </CardFooter>
 </Link>
    
</Card>
      
    
  )
}
