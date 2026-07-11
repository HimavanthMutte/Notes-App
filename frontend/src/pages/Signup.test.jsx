import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Signup from './Signup';
import { AuthContext } from '../context/AuthContext';
import { vi } from 'vitest';

const mockRegister = vi.fn();

const renderSignup = () => {
  return render(
    <AuthContext.Provider value={{ register: mockRegister }}>
      <BrowserRouter>
        <Signup />
      </BrowserRouter>
    </AuthContext.Provider>
  );
};

describe('Signup Page', () => {
  beforeEach(() => {
    mockRegister.mockClear();
  });

  it('renders signup form', () => {
    renderSignup();
    expect(screen.getByPlaceholderText('Email address')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Password')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Sign Up/i })).toBeInTheDocument();
  });

  it('calls register function on submit', async () => {
    renderSignup();
    
    fireEvent.change(screen.getByPlaceholderText('Email address'), { target: { value: 'new@example.com' } });
    fireEvent.change(screen.getByPlaceholderText('Password'), { target: { value: 'password123' } });
    fireEvent.click(screen.getByRole('button', { name: /Sign Up/i }));

    await waitFor(() => {
      expect(mockRegister).toHaveBeenCalledWith('new@example.com', 'password123');
    });
  });

  it('displays error message on signup failure', async () => {
    mockRegister.mockRejectedValue(new Error('Error creating account'));
    renderSignup();
    
    fireEvent.change(screen.getByPlaceholderText('Email address'), { target: { value: 'fail@example.com' } });
    fireEvent.change(screen.getByPlaceholderText('Password'), { target: { value: 'password123' } });
    fireEvent.click(screen.getByRole('button', { name: /Sign Up/i }));

    await waitFor(() => {
      expect(screen.getByText('Error creating account')).toBeInTheDocument();
    });
  });
});
