import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ProductCatalog from '../components/ProductCatalog';

describe('ProductCatalog', () => {
  test('renders section heading', () => {
    render(
      <MemoryRouter>
        <ProductCatalog />
      </MemoryRouter>
    );
    expect(screen.getByText(/our products/i)).toBeInTheDocument();
  });

  test('renders product categories', () => {
    render(
      <MemoryRouter>
        <ProductCatalog />
      </MemoryRouter>
    );
    expect(screen.getByText(/truffles/i)).toBeInTheDocument();
    expect(screen.getByText(/artisan bars/i)).toBeInTheDocument();
    expect(screen.getByText(/gift boxes/i)).toBeInTheDocument();
  });
});
