// import React from 'react'
import image from "../../assets/image-4.png"
// import banner from "../../assets/banner.png"
import { IoFastFood } from "react-icons/io5";
import { GrSecure } from "react-icons/gr";
import { GiFoodTruck } from "react-icons/gi";

export default function Banner() {
  return (
    <div className='min-h-[550px]'>
        <div className='min-h-[550px] flex justify-center items-center backdrop-blur-xl py-12 sm:py-0'>
            <div className='container'>
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
                    <div>
                      <img src={image} alt="" 
                      className='max-w-[430px] w-full mx-auto drop-shadow-[-10px_10px_12px_rgba(0,0,0,1)]'/>
                    </div>
                    <div className='flex flex-col justify-center gap-6 sm:pt-0'>
                        <h1 className='text-4xl font-bold text-center'>چرا دیجی فود</h1>
                        <p dir='rtl' className='text-justify'>
                          لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد، کتابهای زیادی در شصت و سه درصد گذشته حال و آینده، شناخت فراوان جامعه و متخصصان را می طلبد، تا با نرم افزارها شناخت بیشتری را برای طراحان رایانه ای علی الخصوص طراحان خلاقی، و فرهنگ پیشرو در زبان فارسی ایجاد کرد، در این صورت می توان امید داشت که تمام و دشواری موجود در ارائه راهکارها، و شرایط سخت تایپ به پایان رسد و زمان مورد نیاز شامل حروفچینی دستاوردهای اصلی، و جوابگوی سوالات پیوسته اهل دنیای موجود طراحی اساسا مورد استفاده قرار گیرد.
                        </p>
                        <div className='flex justify-center gap-6'>
                          <div>
                            <GrSecure className='text-4xl h-20 w-20 shadow-sm p-5 rounded-full bg-violet-500'/>
                          </div>
                            <div>
                              <IoFastFood className='text-4xl h-20 w-20 shadow-sm p-5 rounded-full bg-orange-500'/>  
                            </div>
                             <div>
                              <GiFoodTruck className='text-4xl h-20 w-20 shadow-sm p-5 rounded-full bg-green-500'/>  
                            </div>
                        </div>
                        <div className='flex justify-center'>
                              <button className='bg-gradient-to-r from-orange-500 to-orange-700 
                                     rounded-full gap-3 text-white py-1 px-4 flex items-center'>
                                    ثبت سفارش
                               </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}
