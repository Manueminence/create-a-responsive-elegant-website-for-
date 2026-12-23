import { render, screen } from '@testing-library/react'
import { BrowserRouter as Router } from 'react-router-dom'
import Header from '../components/Header'

describe('Header', () => {
  it('renders the header with navigation links', () => {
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
})
