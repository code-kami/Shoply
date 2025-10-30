import React from 'react'

export default function Footer() {
  return (
    <footer className="mt-12 bg-white border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:pr-6">
          <h5 className="font-semibold mb-3">Shoply</h5>
          <div className="text-sm text-gray-600 leading-relaxed max-w-prose space-y-3">
            <p>
              Our journey began with just a few handpicked essentials, carefully chosen to blend modern design, practicality, and affordability. Today, our collection has expanded, but the heart of our mission hasn’t changed: to bring you products you’ll love, curated with care, delivered with ease.
            </p>
            <p>
              We’re not just selling goods; we’re building a community of explorers who appreciate thoughtful design and meaningful choices. When you shop with us, you’re not just making a purchase — you’re joining a movement towards smarter, simpler living.
            </p>
            <p>
              Welcome to Shoply. Your story starts here.
            </p>
          </div>
        </div>
        <div className="md:px-6">
          <h6 className="font-semibold mb-2">Company</h6>
          <ul className="mt-2 text-sm text-gray-600 space-y-2">
            <li><a href="#" className="hover:underline">About</a></li>
            <li><a href="#" className="hover:underline">Careers</a></li>
            <li><a href="#" className="hover:underline">Press</a></li>
          </ul>
        </div>
        <div className="md:pl-6">
          <h6 className="font-semibold mb-2">Support</h6>
          <ul className="mt-2 text-sm text-gray-600 space-y-2">
            <li><a href="#" className="hover:underline">Help center</a></li>
            <li><a href="#" className="hover:underline">Shipping</a></li>
            <li><a href="#" className="hover:underline">Returns</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t mt-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-sm text-gray-500">© {new Date().getFullYear()} Shoply — All rights reserved.</div>
      </div>
    </footer>
  )
}
