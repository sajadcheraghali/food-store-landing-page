// import React from "react";
// import Slider from "react-slick";
// import img from "../../assets/pr-1.jpg"
// import img2 from "../../assets/pr-2.jpg"
// import img3 from "../../assets/pr-3.jpg"

// const testimonialData = [
//   {
//     id: 1,
//     name: "سارینا",
//     text: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و نیاز ",
//     img: img,
//   },
//   {
//     id: 1,
//     name: "ساتیار ",
//     text: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و نیاز ",
//     img: img2,
//   },
//   {
//     id: 1,
//     name: "عسل",
//     text: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و نیاز ",
//     img: img3,
//   },
// ];

// export default function SliderSection()  {
  
//   var settings = {
//     dots: true,
//     arrows: false,
//     infinite: true,
//     speed: 500,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     autoplay: true,
//     autoplaySpeed: 2000,
//     cssEase: "linear",
//     pauseOnHover: true,
//     pauseOnFocus: true,
//   };
//   return (
//     <>
//       <div data-aos="fade-up" data-aos-duration="300" className="py-10">
//         <div className="container">
//           <div className="text-center mb-20 max-w-[400px] mx-auto">
//             <h1 className="text-3xl font-bold">نظرات شما</h1>
//           </div>
//           <div
//             data-aos="zoom-in"
//             data-aos-duration="300"
//             className="grid grid-cols-1 max-w-[600px] mx-auto gap-6"
//           >
//             <Slider {...settings}>
//               {testimonialData.map((data) => {
//                 return (
//                   <div className="my-6">
//                     <div
//                       key={data.id}
//                       className="flex flex-col justify-center items-center gap-4 text-center   shadow-lg p-4 mx-4 rounded-xl dark:bg-gray-800 bg-primary/10 relative"
//                     >
                     
//                         <img
//                           className="rounded-full  mx-auto w-[100px] h-[100px] object-cover "
//                           src={data.img}
//                           alt=""
//                         />
                     
//                       <p className="text-gray-100 text-sm">{data.text}</p>
//                       <h1 className="text-xl text-yellow-500 font-bold">{data.name}</h1>
//                       <p className="text-gray-200 text-9xl font-serif absolute top-0 right-0">
//                         ,,
//                       </p>
//                     </div>
//                   </div>
//                 );
//               })}
//             </Slider>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// import React from "react";
import img from "../../assets/pr-1.jpg";
import img2 from "../../assets/pr-2.jpg";
import img3 from "../../assets/pr-3.jpg";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const testimonialData = [
  {
    id: 1,
    name: "سارینا",
    text: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و نیاز",
    img: img,
  },
  {
    id: 2,
    name: "ساتیار",
    text: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و نیاز",
    img: img2,
  },
  {
    id: 3,
    name: "عسل",
    text: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و نیاز",
    img: img3,
  },
];

export default function SliderSection() {
  return (
    <div data-aos="fade-up" data-aos-duration="300" className="py-10">
      <div className="container">
        <div className="text-center mb-20 max-w-[400px] mx-auto">
          <h1 className="text-3xl font-bold">نظرات شما</h1>
        </div>

        <div
          data-aos="zoom-in"
          data-aos-duration="300"
          className="max-w-[600px] mx-auto"
        >
          <Swiper
            modules={[Autoplay, Pagination]}
            slidesPerView={1}
            loop={true}
            pagination={{ clickable: true }}
            autoplay={{
              delay: 2000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            speed={500}
          >
            {testimonialData.map((data) => (
              <SwiperSlide key={data.id}>
                <div className="my-6">
                  <div className="flex flex-col justify-center items-center gap-4 text-center shadow-lg p-4 mx-4 rounded-xl dark:bg-gray-800 bg-primary/10 relative">
                    <img
                      className="rounded-full mx-auto w-[100px] h-[100px] object-cover"
                      src={data.img}
                      alt={data.name}
                    />

                    <p className="text-gray-100 text-sm">
                      {data.text}
                    </p>

                    <h1 className="text-xl text-yellow-500 font-bold">
                      {data.name}
                    </h1>

                    <p className="text-gray-200 text-9xl font-serif absolute top-0 right-0">
                      ,,
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
}