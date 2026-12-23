import React, { useState } from 'react';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = {
      name: e.target.name.value,
      email: e.target.email.value,
      message: e.target.message.value
    };

    try {
      const response = await fetch('http://localhost:3001/submissions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        alert('Message sent successfully!');
        e.target.reset();
      } else {
        alert('Failed to send message.');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('An error occurred while sending the message.');
    }
  };
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  return (
    <section className="py-12">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-chocolate-800 mb-8 text-center">Contact Us</h2>
        <form onSubmit={handleSubmit} className="max-w-lg mx-auto">
          <div className="mb-4">
            <label htmlFor="name" className="block text-chocolate-800 font-bold mb-2">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-chocolate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-chocolate-500"
              required
            />
          </div>
          <div className="mb-4">
            <label htmlFor="email" className="block text-chocolate-800 font-bold mb-2">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-chocolate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-chocolate-500"
              required
            />
          </div>
          <div className="mb-4">
            <label htmlFor="message" className="block text-chocolate-800 font-bold mb-2">Message</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-chocolate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-chocolate-500"
              rows="5"
              required
            ></textarea>
          </div>
          <button type="submit" className="bg-chocolate-800 text-white px-6 py-3 rounded-full hover:bg-chocolate-700 transition duration-300">Send Message</button>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;