
import { render, screen } from '@testing-library/react';
import { Button } from './button';

describe('Button', () => {
  it('should render its children', () => {
    render(<Button>Comprar</Button>);

    expect(
      screen.getByRole('button', { name: 'Comprar' })
    ).toBeTruthy();
  });

  it('should apply the primary variant by default', () => {
    render(<Button>Comprar</Button>);

    expect(
      screen.getByRole('button').className
    ).toContain('primary');
  });

  it('should apply the secondary variant', () => {
    render(<Button variant="secondary">Cancelar</Button>);

    expect(
      screen.getByRole('button').className
    ).toContain('secondary');
  });

  it('should support the disabled state', () => {
    render(<Button disabled>Comprar</Button>);

    const button = screen.getByRole('button') as HTMLButtonElement;

    expect(button.disabled).toBe(true);
  });
});
