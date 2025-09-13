import Productdetalscard from '@/app/_component/Productdetalscard/Productdetalscard';
import { ProdectDetals, Data } from '@/tyape/productdeteails';
import React from 'react'
 
export default async function Page({ params }: { params: { id: string } }) {
  const { id } = params;
 
  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products/${id}`)
    
   
  const data: ProdectDetals = await res.json();

  const product:  Data = data.data;

  return ( 
    <div>
      <Productdetalscard product={product}/>
    </div>
  );
}
