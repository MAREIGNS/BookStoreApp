import React from 'react'
import Navbar from '../components/Navbar'
import Banner from '../components/Banner'
import Footer from '../components/Footer'
import Freebooks from '../components/Freebooks'

function Home() {
  return (
    <div>
      <Navbar/>
      <Banner />
      <Freebooks />
      <Footer />
    </div>
  )
}

export default Home
