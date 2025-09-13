import { product, productdata } from "@/tyape/product";
import ProduCtcard from "./_component/productcard/productcard";
import Mainslider from "./_component/Mainslider/Mainslider";

 

export default async function Home() {

const res =await fetch (`https://ecommerce.routemisr.com/api/v1/products`)
const data:productdata = await res.json() 
const productList :product[] =data.data 
console.log(data);










  return (
      <>
      <Mainslider/>
      <h1>home</h1>
      <div  className="grid lg:grid-cols-5 md:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-4">
        {
        productList.map((product)=>{
     
          return  <ProduCtcard key={product._id} product={product}/>
        })
      }
      </div>
      </>
  );
}
