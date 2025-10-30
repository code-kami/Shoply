import React from 'react'
import Hero from '../components/Hero'
import ProductGrid from '../components/ProductGrid'
import Contact from '../components/Contact'
import products from '../backend/models/products'
import Signup from '../components/Signup'
import SignIn from '../components/SignIn'

export default function Home(){
  return (
    <>
      <Hero />
      <ProductGrid products={products} />
      <Signup />
    </>
  )
}
