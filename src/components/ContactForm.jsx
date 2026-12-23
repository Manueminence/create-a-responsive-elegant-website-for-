import React, { useState } from 'react'

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
  }

  return (
    <section className="py-12">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-brown-800 mb-8">Contact Us</h2>
        <form onSubmit={handleSubmit} className="max-w-md mx-auto">
          <div className="mb-4">
            <label htmlFor="name" className="block text-brown-700 font-bold mb-2">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-brown-300 rounded-lg focus:outline-none focus:border-brown-500"
              required
            />
          </div>
          <div className="mb-4">
            <label htmlFor="email" className="block text-brown-700 font-bold mb-2">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-brown-300 rounded-lg focus:outline-none focus:border-brown-500"
              required
            />
          </div>
          <div className="mb-4">
            <label htmlFor="message" className="block text-brown-700 font-bold mb-2">Message</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-brown-300 rounded-lg focus:outline-none focus:border-brown-500"
              rows="5"
              required
            ></textarea>
          </div>
          <button type="submit" className="bg-brown-800 text-white px-6 py-3 rounded-lg hover:bg-brown-700">Submit</button>
        </form>
      </div>
    </section>
  )
}

export default ContactForm