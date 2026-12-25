// import React from 'react'
import Hero from '../Hero/Hero'
import Services from '../Services/Services'
import Banner from '../Banner/Banner'
import AppStore from '../AppStore/AppStore'
import Footer from '../Footer/Footer'
import SliderSection from '../SliderSection/SliderSection'


export default function Home() {
  return (
    <div>
      <Hero />
      <Services />
      <Banner />
      <AppStore />
      <SliderSection />
      <Footer />
    </div>
  )
}
