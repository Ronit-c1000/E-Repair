import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../Navbar/navbar'
import Navbar2 from '../Navbar2/navbar2'
import Footer from '../Footer/footer'
import Poster from '../Poster/poster'
import Navbar3 from '../Navbar3/navbar3'
import BackToTop from '../BackToTop/backToTop'

const Layout = () => {
  return (
    <div className="layout-container">
     <Navbar/>
      <Navbar2 />
      <main>
      <div className="" style={{maxWidth:'100vw' , overflowX:'hidden'}}>
        <Outlet />
        </div>
      </main>
      
      <div>
      <Poster/>
      <Footer />
      <BackToTop />
      </div>
    </div>
  )
}

export default Layout