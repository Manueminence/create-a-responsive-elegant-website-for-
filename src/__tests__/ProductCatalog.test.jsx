import { render, screen } from '@testing-library/react'
import ProductCatalog from '../components/ProductCatalog'

describe('ProductCatalog', () => {
  it('renders the product catalog with products', () => {
    render(<ProductCatalog />)

    expect(screen.getByText('Our Products')).toBeInTheDocument()
    expect(screen.getByText('Dark Chocolate Truffles')).toBeInTheDocument()
    expect(screen.getByText('Artisan Chocolate Bars')).toBeInTheDocument()
    expect(screen.getByText('Seasonal Gift Box')).toBeInTheDocument()
  })
})
