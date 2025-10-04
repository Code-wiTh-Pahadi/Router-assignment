import React from 'react'

const ProductCardDetail = ({img , heading,subheading, price}) => {
  return (
    <div className='flex w-[1000px]  gap-20  mt-10'>
        <img src={img} alt="" className='w-[200px]  rounded-md '/>
        <div className='flex flex-col gap-3'>
            <h2 className='font-bold text-xl'>{heading}</h2>
            <p className=' text-gray-400 '>{subheading}</p>
            <p className='text-3xl font-bold'>Price: <span className='text-green-600'>${price}</span></p>
            <button className='bg-green-500 py-2 rounded-lg text-lg text-white cursor-pointer hover:green-600 duration-300 mt-3'>Go Back</button>
        </div>
      
    </div>
  )
}

export default ProductCardDetail
