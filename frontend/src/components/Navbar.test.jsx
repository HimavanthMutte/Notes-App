import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Navbar from './Navbar';
import { AuthContext } from '../context/AuthContext';

import { vi } from 'vitest';

const renderNavbar = (isAuthenticated, logoutMock) => {
  return render(
    <AuthContext.Provider value={{ isAuthenticated, logout: logoutMock }}>
      <BrowserRouter>
        <Navbar />
      </BrowserRouter>
    </AuthContext.Provider>
  );
};

describe('Navbar Component', () => {
  it('renders login and signup links when not authenticated', () => {
    renderNavbar(false, vi.fn());
    
    expect(screen.getByText('Login')).toBeInTheDocument();
    expect(screen.getByText('Sign Up')).toBeInTheDocument();
    expect(screen.queryByText('Logout')).not.toBeInTheDocument();
  });

  it('renders logout button when authenticated', () => {
    renderNavbar(true, vi.fn());
    
    expect(screen.getByText('Logout')).toBeInTheDocument();
    expect(screen.queryByText('Login')).not.toBeInTheDocument();
    expect(screen.queryByText('Sign Up')).not.toBeInTheDocument();
  });
});
