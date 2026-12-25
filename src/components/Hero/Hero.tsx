import  { useState } from 'react'
import image1 from "../../assets/1/1.jpg"
import image2 from "../../assets/1/2.jpg"
import image3 from "../../assets/1/3.jpg"
import styled from "./Hero.module.css"


const imageList = [
  {
    id:1,
    img:image1
  },
  {
    id:2,
    img:image2
  },
  {
    id:3,
    img:image3
  },
]

const Hero = () => {

  const [imageId , setImageId] = useState (image3)
  return (
    <div className={`${styled.bgImage} mih-h-[550px] sm:min-h-[600px]  bg-gray-100
    flex justify-center items-center duration-200`}>
      <div className='container pb-8 sm:pb-0'>
        <div className='grid grid-cols-1 sm:grid-cols-2'>
          {/* text section */}
          <div className='flex flex-col justify-center gap-4 pt-12 sm:pt-0 text-center'>
              <div>
                  <h1 className='text-5xl sm:text-6xl lg:text-7xl font-bold'>به دیجی فود  {" "}
                    <span className='text-amber-300'>خوش آمدید</span>
                  </h1>
                  <p className='text-sm'>لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.
                  لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.
                  لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.
                  </p>
              </div>
              <button className='bg-gradient-to-r from-orange-400 to-orange-800 hover:scale-105
              duration-200 text-white py-2 px-4 rounded-full self-start m-auto'>
                ثبت سفارش
              </button>
          </div>
          {/* image section */}
          <div className='min-h-[450px] sm:min-h-[500px] flex justify-center items-center relative order-1 sm:order-2'>
              <div className='h-[300px] sm:h-[450px] overflow-hidden flex justify-center items-center rounded-full'>
                  <img 
                    src={imageId}
                    className={`${styled.spin} w-[300px] sm:w-[450px] sm:scale-125 mx-auto spin `}
                  />
              </div>
              <div className='flex lg:flex-col lg:top-1/2 lg:translate-y-0.5 lg:py-2 justify-center bg-amber-950
              gap-4 absolute bottom-[0px] lg:-right-1 bg-white/35 rounded-full cursor-pointer'>
                {
                  imageList.map(x => (
                   <img className='max-w-[80px] max-h-[80px]  object-contain inline-block hover:scale-105 rounded-full '
                   src={x.img} key={x.id}
                   onClick={() => {
                    setImageId(x.img)}}/>
                  ))
                }
              </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero
