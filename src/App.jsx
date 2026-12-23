import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import ProductCatalog from './components/ProductCatalog'
import OurStory from './components/OurStory'
import ContactForm from './components/ContactForm'

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <Hero />
      <ProductCatalog />
      <OurStory />
      <ContactForm />
    </div>
  )
}

export default App