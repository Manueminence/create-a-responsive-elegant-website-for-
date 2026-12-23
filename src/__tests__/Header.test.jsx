import React from 'react'
import { render, screen } from '@testing-library/react'
import { BrowserRouter as Router } from 'react-router-dom'
import Header from '../components/Header'

test('renders Header component', () => {
  render(
    <Router>
      <Header />
    </Router>
  )
  expect(screen.getByText('Boutique Chocolate')).toBeInTheDocument()
  expect(screen.getByText('Products')).toBeInTheDocument()
  expect(screen.getByText('Our Story')).toBeInTheDocument()
  expect(screen.getByText('Contact')).toBeInTheDocument()
})