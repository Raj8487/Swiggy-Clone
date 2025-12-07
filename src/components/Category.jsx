import React, { useEffect, useState } from 'react'
import { FaArrowRight,FaArrowLeft } from "react-icons/fa6";

const Category = () => {
  const [categories,setcategory] = useState([]);

  const fetchCategory = async() => {
    const response = await fetch("https://www.bitesbee.com/a-to-z-indian-food-list/")
    const data = await response.json();
    setcategory(data);

  }

  useEffect(
    () => {
      fetchCategory();
    },[]
  )
  return (
    <div className=' text-[30px] font-bold max-w-[1200px] mx-auto flex justify-between m-2'>
        <div>Whats on your mind?</div>
        <div>
            <div className='flex '>
                <div className='cursor-pointer flex justify-center items-center w-[30px] h-[30px] bg-[#e2e2e7] rounded-full mx-2'><FaArrowLeft /></div>
                <div className='cursor-pointer flex justify-center items-center w-[30px] h-[30px] bg-[#e2e2e7] rounded-full mx-2'><FaArrowRight /></div>
            </div>
        </div>
        <div className='flex'></div>
        {
          categories.map(
            (cat,index) => {
              return(
                <div>
                  <img src={"Biryani.jpg"} alt="" />
                  </div>
              )

            }
          )
        }
    </div>
  )
}

export default Category