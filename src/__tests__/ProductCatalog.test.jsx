import React from 'react'
import { render, screen } from '@testing-library/react'
import ProductCatalog from '../components/ProductCatalog'

jest.mock('../data/products.json', () => [
  {
    id: 1,
    name: 'Dark Chocolate Truffles',
    description: 'Decadent dark chocolate truffles made with the finest cocoa beans.',
    price: 12.99,
    image: '/placeholder-truffles.jpg'
  },
  {
    id: 2,
    name: 'Artisan Chocolate Bar',
    description: 'Handcrafted chocolate bar with a rich, smooth flavor.',
    price: 8.99,
    image: '/placeholder-bar.jpg'
  }
])

test('renders ProductCatalog component', () => {
  render(<ProductCatalog />)
  expect(screen.getByText('Our Products')).toBeInTheDocument()
  expect(screen.getByText('Dark Chocolate Truffles')).toBeInTheDocument()
  expect(screen.getByText('Artisan Chocolate Bar')).toBeInTheDocument()
})