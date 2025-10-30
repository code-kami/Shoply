import React from 'react'

export default function Hero() {
  return (
    <section id="home" className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight">Quality goods. Simple shopping.</h1>
          <div className="mt-6 flex gap-3">
            <a href="#products" className="px-5 py-3 bg-indigo-600 text-white rounded-md shadow">Shop now</a>
            <a href="/about" className="px-5 py-3 border rounded-md">Learn more</a>
          </div>
        </div>
        <div className="order-first md:order-last">
          <img src="https://picsum.photos/seed/shoply/800/600" alt="Shop hero" className="rounded-lg shadow-sm" />
        </div>
      </div>
    </section>
  )
}
