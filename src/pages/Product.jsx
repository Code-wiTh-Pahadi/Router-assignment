import React, {useState, useEffect } from 'react'
import ProductsCard from '../components/ui/ProductsCard';
import axios from 'axios'
import Loader from '../components/ui/Loader';

const Product = () => {
    const[productData,setProductData]=useState([])
    const[isLoading,setIsLoading]=useState(false);
    const url = "http://api.escuelajs.co/api/v1/products";
    const fetchData = async()=>{
        try {
            setIsLoading(true)
            const res = await axios.get(url);
            
            setProductData(res.data);

        } catch (error) {
            
        }finally{
          setIsLoading(false)
        }

    };
    useEffect(()=>{
        fetchData()
    },[])
  return (
    <div className='flex flex-wrap gap-5  justify-center py-10 px-2'>
      {
        productData.map((product)=>(
            <ProductsCard key={product.id}  img={product.images[0]} heading={product.title} subheading={product.description} price={product.price} id={product.id} />
        ))
      }

      {
        isLoading && <Loader/>
      }
    </div>
  )
}

export default Product
