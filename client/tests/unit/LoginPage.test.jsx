// LoginPage behaviour.
import { fireEvent, render, screen, waitFor, cleanup } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AuthContext } from '../../src/context/contexts';
import LoginPage from '../../src/pages/auth/LoginPage';

const renderPage = (signIn = vi.fn().mockResolvedValue({}), notice = '') => {
  render(
    <AuthContext.Provider value={{ signIn, notice }}>
      <LoginPage />
    </AuthContext.Provider>
  );
  return signIn;
};

const type = (placeholder, value) =>
  fireEvent.change(screen.getByPlaceholderText(placeholder), { target: { value } });
const submit = () => fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

describe('LoginPage', () => {
  afterEach(cleanup);

  it('shows the three roles and no sign-up link', () => {
    renderPage();
    ['Member', 'Trainer', 'Admin'].forEach((name) =>
      expect(screen.getByRole('button', { name })).toBeInTheDocument());
    expect(screen.queryByText(/create an account|register/i)).not.toBeInTheDocument();
  });

  it('asks for the email and password before submitting', () => {
    const signIn = renderPage();
    submit();
    expect(screen.getByRole('status')).toHaveTextContent('Please enter your email and password.');
    expect(signIn).not.toHaveBeenCalled();
  });

  it('shows and hides the password', () => {
    renderPage();
    const input = screen.getByPlaceholderText('Enter your password');
    expect(input).toHaveAttribute('type', 'password');
    fireEvent.click(screen.getByRole('button', { name: /toggle password visibility/i }));
    expect(input).toHaveAttribute('type', 'text');
  });

  it('sends the chosen role and Remember me', async () => {
    const signIn = renderPage();
    fireEvent.click(screen.getByRole('button', { name: 'Trainer' }));
    type('Enter your email address', 'tr@test.com');
    type('Enter your password', 'password123');
    fireEvent.click(screen.getByRole('checkbox'));
    submit();
    await waitFor(() => expect(signIn).toHaveBeenCalledWith({
      email: 'tr@test.com', password: 'password123', role: 'Trainer', remember: true
    }));
  });

  it('shows the server error, such as too many attempts', async () => {
    renderPage(vi.fn().mockRejectedValue(new Error('Too many attempts. Try again in 15 minutes.')));
    type('Enter your email address', 'tr@test.com');
    type('Enter your password', 'password123');
    submit();
    expect(await screen.findByText(/too many attempts/i)).toBeInTheDocument();
  });
});
