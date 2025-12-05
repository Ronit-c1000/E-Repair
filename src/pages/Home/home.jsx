import React from 'react'
import './home.css'
import BannerSlider from '../../components/BannerSlider/bannerSlider'
import DetailCard from '../../components/DetailCard/detailCard'
import KnowUs from '../../components/knowUs/knowUs'
import Service from '../../components/Service/service'
import Testimonial from '../../components/Testimonial/testimonial'
// import Testimonial1 from '../../components/Testimonial/Tesimonial1'
import Contact from '../../components/Contact/contact'
import Gallery from '../../components/Gallery/gallery'
import PriceCard from '../../components/PriceCard/priceCard'
import BlogsNews from '../../components/BlogsNews/blogsNews'
import Poster from '../../components/Poster/poster'

const home = () => {
  return (
    <div className='homePage-main'>
        <BannerSlider />
        <DetailCard />
        <KnowUs />
        <Service />
        <Testimonial />
        {/* <Testimonial1/> */}
        <Contact/>
        <Gallery />
        <PriceCard />
        <BlogsNews />
        {/* <Poster /> */}
    </div>
  )
}

export default home