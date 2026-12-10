import { configureStore } from '@reduxjs/toolkit';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as firebase from 'firebase/auth';
import type { User } from 'firebase/auth';
import Cookies from 'js-cookie';
import { useRouter } from 'next/navigation';
import { Provider } from 'react-redux';
import { authActions, authReducer, authReducerPath } from '@app/data-access/auth';
import { cookieConfig } from '@app/data-access/cookies';
import DashboardPage from './page';

jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
}));

const mockReplace = jest.fn();
const signOutMock = jest.mocked(firebase.signOut);
const removeCookieSpy = jest.spyOn(Cookies, 'remove');

function renderDashboard(): void {
  const store = configureStore({
    reducer: {
      [authReducerPath]: authReducer,
    },
  });

  store.dispatch(authActions.setProfile({ email: 'test@example.com' } as User));
  (useRouter as jest.Mock).mockReturnValue({ replace: mockReplace });

  render(
    <Provider store={store}>
      <DashboardPage />
    </Provider>,
  );
}

describe('Dashboard', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    renderDashboard();
  });

  it('should sign out, clear auth cookies and redirect to login', async () => {
    await userEvent.click(screen.getByRole('button', { name: /logout/i }));

    await waitFor(() => expect(signOutMock).toHaveBeenCalled());

    expect(removeCookieSpy).toHaveBeenCalledWith(cookieConfig.keys.isAuthenticated, undefined);
    expect(removeCookieSpy).toHaveBeenCalledWith(cookieConfig.keys.persistence, undefined);
    expect(mockReplace).toHaveBeenCalledWith('/');
  });
});