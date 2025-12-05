import React from 'react'
import { Outlet } from 'react-router-dom'
// import Navbar from '../Navbar/navbar'
import Navbar3 from '../Navbar3/navbar3'
import Footer from '../Footer/footer'
import Poster from '../Poster/poster'
import Navbar4 from '../Navbar4/Navbar4'
import BackToTop from '../BackToTop/backToTop'
import CommonBanner from '../CommonBanner/commonBanner'

const Layout1 = () => {
  return (
    <div className="layout-container">
      <Navbar3/>
      <Navbar4 />
      <CommonBanner />
      
      {/* Main content area */}
      <main>
            <div className="" style={{maxWidth:'100vw' , overflowX:'hidden'}}>
        <Outlet />
        </div>
      </main>
      
      <div>
      <Poster/>
      <Footer />
      <BackToTop/>
      </div>
    </div>
  )
}

export default Layout1