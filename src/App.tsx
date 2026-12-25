
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Layout from './layout'
import Home from './components/Home/Home'
import About from './components/About/About'
import { useEffect } from 'react'

import AOS from "aos";
import "aos/dist/aos.css";

function App() {

    useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 500,
      easing: "ease-in-sine",
      delay: 100,
    });
    AOS.refresh();
  }, []);

  return (
    <>
      <Routes >
        <Route element = {<Layout />}>
          <Route index element = {<Home />} />
          <Route path='about' element = {<About />}/>
        </Route>
      </Routes>
    </>
  )
}

export default App
