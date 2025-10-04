import React from 'react'
import { Link } from 'react-router-dom'
const Category = ({image,name,id}) => {
  return (
    <Link to={`/category/${id}`} className="flex flex-col  items-center cursor-pointer">
      
      
      <div className="w-40 h-40 rounded-full border-4 p-1 border-green-500 overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
        <img
          src={image}
          alt="Shoes"
          className="w-full h-full rounded-full object-cover transition-transform duration-300 hover:scale-110"
        />
      </div>
      <h3 className="mt-4 text-xl font-semibold text-gray-700">{name}</h3>
    
    </Link>
  )
}

export default Category
