
import axios from 'axios';
import {useState, useEffect } from 'react';
import { useParams } from 'react-router-dom'
import ProductCardDetail from '../components/ui/ProductCardDetail';
import Loader from '../components/ui/Loader';

const ProductDetail = () => {
  const[productData,setProductData]=useState({});
  const[isLoading,setIsLoading]= useState(false);
    const {productId}=useParams();
    
    const url = `http://api.escuelajs.co/api/v1/products/${productId}`;
    const singleProductData= async()=>{
        try {
          setIsLoading(true)
            const res= await axios.get(url)
            // console.log(res.data)
            setProductData(res.data)
        } catch (error) {
            console.log("api error" ,error)
        }finally{
          setIsLoading(false)
        }
    }
  useEffect(()=>{
    singleProductData()
  },[])
  return (
    <>
        <div className='flex py-6 items-center  justify-center'>

      <ProductCardDetail
      img={productData.images}
      heading={productData.title}
      subheading={productData.description}
      price={productData.price}
    
      />
      </div>

      
      {
        isLoading && <Loader/>
      }
    </>
    
  )
}

export default ProductDetail
