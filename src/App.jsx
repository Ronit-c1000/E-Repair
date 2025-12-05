import React from 'react'
import '@fortawesome/fontawesome-free/css/all.min.css';
import 'bootstrap/dist/css/bootstrap.min.css';


import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import Home from './pages/Home/home.jsx'
import Contact from './pages/ContactPage/contactPage.jsx'
import ServicePage from './pages/ServicePage/servicePage.jsx'
import Layout from './components/Layout/layout'
import Layout1 from './components/Layout/Layout1.jsx'
import ServiceDetails from './pages/ServiceDetailsPage/serviceDetails.jsx'
import AboutPage from './pages/AboutPage/aboutPage.jsx'

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
        </Route>

        <Route path="/contact" element={<Layout1 />}>
          <Route index element={<Contact />} />
        </Route>
        
      <Route path="/about" element={<Layout1 />}>
          <Route index element={<AboutPage />} />
        </Route>

        <Route path="/service" element={<Layout1 />}>
          <Route index element={<ServicePage />} />
          {/* <Route path="serviceDetails" element={<ServiceDetails />} /> */}
          <Route path=":slug" element={<ServiceDetails />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App