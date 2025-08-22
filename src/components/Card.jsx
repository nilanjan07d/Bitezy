import React from 'react'
import image1 from "../assets/image1.avif"
import { LuLeafyGreen } from "react-icons/lu";
import { GiChickenOven } from "react-icons/gi";
import { useDispatch } from 'react-redux';
import { AddItem } from '../redux/cartSlice';
import { toast } from 'react-toastify';

function Card({name,image,id,price,type}) {
  let dispatch=useDispatch()
  return (
    <div className="w-[300px] h-[400px] bg-white p-3 shadow-lg rounded-lg overflow-hidden flex 
    flex-col gap-3 hover:border-4 border-red-300 cursor-pointer">
      <img src={image} alt="Pancakes" className="w-full h-[60%] object-cover rounded-lg" />
      <div className="p-1 flex-1 flex flex-col justify-between">
        <div>
          <div className="text-2xl font-semibold">{name}</div>
          <div className="w-full flex justify-between items-center mt-2">
            <span className="text-lg font-bold text-red-500">Rs {price}/-</span>
            <div className="flex justify-center items-center gap-2 text-red-500 text-lg 
            font-semibold">{type==="veg"?<LuLeafyGreen />:<GiChickenOven />} <span>{type}</span>
            </div>
          </div>
        </div>
        <div className='mt-2 w-full p-3 rounded-lg bg-red-500 text-white hover:bg-red-400 transition-all flex 
        justify-center items-center' onClick={()=>{dispatch(AddItem({id:id, name:name, price:price, image:image, qty:1}));""
        toast.success("Item Added")}}>
          <button>Add to dish</button>
        </div>
      </div>
    </div>
  )
}

export default Card;

