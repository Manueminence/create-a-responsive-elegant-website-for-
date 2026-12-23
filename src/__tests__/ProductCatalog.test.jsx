import { render, screen } from '@testing-library/react'
import ProductCatalog from '../components/ProductCatalog'

jest.mock('../data/products.json', () => [
  {
    id: 1,
    name: 'Dark Truffle',
    description: 'A rich, velvety dark chocolate truffle with a hint of espresso.',
    price: '$3.99',
    image: '/placeholder-truffle.jpg'
  },
  {
    id: 2,
    name: 'Artisan Bar',
    description: 'Handcrafted chocolate bar with a blend of premium ingredients.',
    price: '$5.99',
    image: '/placeholder-bar.jpg'
  }
])

describe('ProductCatalog', () => {
  it('renders the product catalog with products', () => {
    render(<ProductCatalog />)

    expect(screen.getByText('Our Products')).toBeInTheDocument()
    expect(screen.getByText('Dark Truffle')).toBeInTheDocument()
    expect(screen.getByText('Artisan Bar')).toBeInTheDocument()
  })
})
