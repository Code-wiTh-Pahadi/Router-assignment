import React from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'
import { useEffect,useState } from 'react'
const CategoryPage = () => {
    const {categoryId}= useParams()
    const [products,setProducts]=useState([])
    useEffect(() => {
    const fetchProducts = async () => {
        const url = `https://api.escuelajs.co/api/v1/products/?categorySlug=clothes${categoryId}`
      try {
        const res = await axios.get(url)
        console.log(res.data)
        setProducts(res.data)
        
      } catch (error) {
        console.error(error)
      } 
    }

    fetchProducts()
  }, [categoryId])
  console.log("Category ID:", categoryId)
console.log("Products:", products)

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold capitalize mb-6"> Products</h1>
      <div className="flex items-center justify-center gap-10 flex-wrap p-2 ">
        {products.map((product) => (
          <div key={product.id} className="w-[240px]  border border-gray-400  rounded p-4 shadow-xl cursor-pointer hover:scale-110">
            <img src={product.images[0]} alt={product.title} className="w-[180px] h-[180px]  object-cover m-auto " />
            <h2 className="text-lg pt-2 font-semibold">{product.title.slice(0,20)+ '...'}</h2>
            <p className="text-xl text-green-500"><span className='text-black font-semibold'>Price:</span> ${product.price}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default CategoryPage
