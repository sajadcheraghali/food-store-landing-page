// import React from 'react'
import { MdShoppingCart } from "react-icons/md";
import { Link } from 'react-router-dom';
import logo from "../../assets/food-logo.png"

export default function Navbar() {
  return (
    <div className='shadow-md bg-white duration-200'>
        <div className='container py-3 sm:py-0'>
            <div className='flex justify-between items-center'>
                <div className='flex justify-between items-center gap-4'>
                    <button className='bg-gradient-to-r from-orange-500 to-orange-700 
                    rounded-full gap-3 text-white py-1 px-4 flex items-center'>
                      سفارش
                      <MdShoppingCart />
                    </button>
                    <ul className='hidden sm:flex items-center gap-4'>
                      <li>
                        <Link to="/" className='hover:text-orange-900 inline-block p-4'>خانه</Link>
                        <Link to="about" className='hover:text-orange-900 inline-block p-4'>درباره ما</Link>
                      </li>
                    </ul>
                </div>
                <div>
                  <Link to="/" className='font-bold text-2xl sm:text-3xl flex gap-2'>
                  دیجی فود
                  <img src={logo} alt="" className='w-10'/>
                  </Link>
                </div>
            </div>
        </div>
    </div>
  )
}
