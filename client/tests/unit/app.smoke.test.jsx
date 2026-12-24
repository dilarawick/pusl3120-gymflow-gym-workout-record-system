import { render, screen } from '@testing-library/react';
import App from '../../src/App';

describe('GymFlow Client Smoke Test', () => {
  it('renders the GymFlow application shell', () => {
    render(<App />);
    expect(screen.getByText(/Gym Workout Record System/i)).toBeInTheDocument();
  });
});
