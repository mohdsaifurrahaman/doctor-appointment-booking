import React from 'react'
import Header from '../components/Header'
import MenuSpeciality from '../components/MenuSpeciality'
import TopDoctors from '../components/TopDoctors'
import Banner from '../components/Banner'

const Home = () => {
  return (
    <div>
        <Header />
        <MenuSpeciality />
        <TopDoctors />
        <Banner />
    </div>
  )
}

export default Home