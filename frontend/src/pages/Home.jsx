import React from 'react'
import Hero from '../components/Hero'
import LatestCollections from '../context/LatestCollections'
import BestSellers from '../components/BestSellers'
import NewsLetter from '../components/NewsLetter'

const home = () => {
  return (
    <div>
      <Hero />
      <LatestCollections />
      <BestSellers />
      <NewsLetter />
    </div>
  )
}

export default home
