import React, { useState,useEffect } from 'react'
import Category from '../components/ui/Category'
import { Link } from 'react-router-dom'
import axios from 'axios'
const Home = () => {
  const[categories,setCategories]=useState([])
const url = "https://api.escuelajs.co/api/v1/categories"
 const getProductCatogory = async()=>{
        try {
      
            const res = await axios.get(url);
            
            setCategories(res.data);

        } catch (error) {
         
           console.log(error)
    };
  }
    useEffect(()=>{
        getProductCatogory()
    },[])
  
  
  return (
  <>
<section className="flex items-center justify-between bg-white shadow-md px-20 py-16">
  {/* content */}
  <div className="w-1/2 flex flex-col gap-6">
    <h1 className="text-6xl font-extrabold text-green-500 leading-tight">
      Shop Smart, Live Better
    </h1>

    <p className="text-xl font-semibold leading-relaxed">
      Discover premium products handpicked for your lifestyle. From tech to trends — experience seamless shopping, fast delivery, and quality you can trust.
    </p>

    

    <Link to='/product'className="w-fit px-10 py-3 border-2 border-green-500 text-green-500 rounded-md text-lg font-semibold hover:bg-green-500 hover:text-white transition-all duration-300 shadow">
      Explore Our Products
    </Link>
  </div>

  {/* img-box */}
  <div className="w-1/2 flex justify-end">
    <img
      src="/home.webp"
      alt="home"
      className="w-[500px] h-[350px] object-cover rounded-xl shadow-xl"
    />
  </div>
</section>

<section className="px-20 py-16 overflow-x-auto bg-white ">
 <div className='border-2 w-[280px] h-[50px] mx-auto flex items-center  justify-center bg-green-500  border-green-500'><h2 className="text-4xl  text-white font-semibold  "> Categories</h2></div> 

  <div className="flex gap-6 overflow-x-auto overflow-y-hidden whitespace-nowrap py-4 ">
  
    {
      categories.map((ele,index)=>(
        <Category key={index}
        image={ele.image}
        name={ele.name}
        id={ele.id}
        
        />
      )

      )
    }
       
   
  </div>
</section>





  </>
  )
}

export default Home
