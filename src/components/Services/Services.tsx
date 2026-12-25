// import React from 'react'
import image1 from "../../assets/cheese.png"
import image2 from "../../assets/image-2.png"
import image3 from "../../assets/image-3.png"
import { FaStar } from 'react-icons/fa'

const servicesData =[
    {
        id : 1,
        img: image1 ,
        name:"برگر",
        desc : "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است"
    },
    {
        id : 2,
        img: image2 ,
        name:"مرغ سوخاری",
        desc : "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است"
    },
    {
        id : 3,
        img: image3 ,
        name:"مرغ و برنج",
        desc : "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است"
    }
]

export default function Services() {
  return (
    <div className='py-10'>
        <div className='container'>
            <div className='text-center mb-20 max-w-[400px] mx-auto'>
                <h1 className='text-3xl font-bold'>خدمات ما</h1>
            </div>
            <div data-aos="fade-zoom-in" data-aos-offset="200" data-aos-easing="ease-in-sine" data-aos-duration="600"
            className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-14 md:gap-5 place-items-center'>
                {
                    servicesData.map((service) => (
                        <div key={service.id} className='rounded-2xl  bg-emerald-950 hover:bg-yellow-500 hover:text-white
                        relative shadow-xl duration-high group max-w-[300px]'>
                            <div className='h-[100px]'>
                                <img src={service.img}  alt="" className='
                                max-w-[200px] block mx-auto transform -translate-y-14 group-hover:scale-105 
                                group-hover:rotate-6 '/>
                            </div>
                            <div className='p-4 text-center'>
                                <div className='w-full flex justify-center p-2'>
                                      {[...Array(5)].map((_, i) => (
                                            <FaStar key={i} className="text-yellow-400" />
                                        ))}
                                </div>
                                <h1 className='text-xl font-bold p-4 text-white'>{service.name}</h1>
                                <p dir='rtl' className='text-gray-500 hover:text-white text-sm line-clamp-2'>{service.desc}</p>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    </div>
  )
}
