// import React from 'react'
import app_store from "../../assets/app_store.png"
import play_store from "../../assets/play_store.png"
import mobile_bike from "../../assets/mobile_bike.gif"


export default function 
() {
  return (
    <div className='bg-gray-100 py-14'>
        <div className='container'>
            <div className='grid sm:grid-cols-2 grid-cols-1 items-center gap-4'>
                <div className='space-y-6 max-w-xl mx-auto'>
                    <h1 className='text-2xl text-center sm:text-4xl text-gray-500'>
                        اپلیکیشن دیجی فود برای Android , IOS
                    </h1>
                    <div className='flex flex-wrap justify-center sm:justify-start items-center'>
                        <img src={app_store} alt="" className='max-w-[150px] max-w-[120px] md:max-w-[200px]' />
                        <img src={play_store} alt="" className='max-w-[150px] max-w-[120px] md:max-w-[200px]' />
                    </div>
                </div>
                <div className=''>
                    <img src={mobile_bike} alt="" className='
                    w-full sm:max-w-[60%] block rounded-md mx-auto mix-blend-multiply'/>
                </div>
            </div>
        </div>
    </div>
  )
}
