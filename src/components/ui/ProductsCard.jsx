import React from 'react'
import { Link } from 'react-router-dom'

const ProductsCard = ({img, heading, subheading, price,id}) => {
  return (
    <Link to={`/product/${id}`} className='w-[250px] shadow-md h-[420px] hover:shadow-2xl duration-300 rounded-xl cursor-pointer p-2 flex flex-col hover:scale-110'>
        <img src={img} alt="" className='w-[200px] h-[200px] m-auto' />
        <div className='flex flex-col gap-1'>
         <h2 className='font-bold'>{heading.slice(0,20) +"...."}</h2>
        <p className='text-gray-500'>{subheading.slice(0,50) +"..."}</p>
        </div>
     
       <p className='mt-4  text-md'>Price $ {price}</p>
       <button className='border border-green-500 px-5 py-2 rounded text-green-500 cursor-pointer mt-5 flex items-center justify-center gap-2 hover:bg-green-500 hover:text-white duration-300'>Add to Cart</button>
    </Link>
  )
}

export default ProductsCard
