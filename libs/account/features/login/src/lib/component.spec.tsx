import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as firebase from 'firebase/auth';
import Cookies from 'js-cookie';
import { authConfig } from '@app/data-access/auth';
import { cookieConfig } from '@app/data-access/cookies';
import { Login } from './component';

const validCredentials = {
  email: 'test@example.com',
  password: 'test password',
};

const signInWithEmailAndPasswordMock = jest.mocked(firebase.signInWithEmailAndPassword);
const setPersistenceMock = jest.mocked(firebase.setPersistence);
const signInWithPopupMock = jest.mocked(firebase.signInWithPopup);
const setCookieSpy = jest.spyOn(Cookies, 'set');

function getCookieCall(key: string) {
  return setCookieSpy.mock.calls.find((call) => call[0] === key);
}

function checkCookie(key: string, value: string, shouldRemember?: boolean): void {
  const call = getCookieCall(key);
  expect(call?.[0]).toBe(key);
  expect(call?.[1]).toBe(value);

  if (!shouldRemember) {
    expect(call?.[2]).toEqual({ expires: undefined });

    return;
  }

  const expires = call?.[2]?.expires as Date;
  const expectedExpirationDate = Date.now() + authConfig.authCookiesTtlDays * 24 * 60 * 60 * 1000;
  expect(expires).toBeInstanceOf(Date);
  expect(Math.abs(expires.getTime() - expectedExpirationDate)).toBeLessThan(60_000);
}

function checkAuthCookie(shouldRemember?: boolean): void {
  checkCookie(cookieConfig.keys.isAuthenticated, 'true', shouldRemember);
}

describe('Login', () => {
  const onSuccessMock = jest.fn();

  beforeEach(() => {
    onSuccessMock.mockClear();
    setCookieSpy.mockClear();
    signInWithEmailAndPasswordMock.mockClear();
    setPersistenceMock.mockClear();
    signInWithPopupMock.mockClear();

    render(<Login onSuccess={onSuccessMock} />);
  });

  it('should authorize with valid credentials and remembering', async () => {
    await userEvent.type(screen.getByTestId('email-input'), validCredentials.email);
    await userEvent.type(screen.getByTestId('password-input'), validCredentials.password);
    await userEvent.click(screen.getByTestId('should-remember-checkbox'));
    await userEvent.click(screen.getByTestId('submit-button'));

    await waitFor(() => expect(onSuccessMock).toHaveBeenCalled());

    checkAuthCookie(true);
    checkCookie(cookieConfig.keys.persistence, firebase.browserLocalPersistence.type, true);
    expect(signInWithEmailAndPasswordMock).toHaveBeenCalledWith({}, validCredentials.email, validCredentials.password);
    expect(setPersistenceMock).toHaveBeenCalledWith({}, firebase.browserLocalPersistence);
  });

  it('should authorize with valid credentials and without remembering', async () => {
    await userEvent.type(screen.getByTestId('email-input'), validCredentials.email);
    await userEvent.type(screen.getByTestId('password-input'), validCredentials.password);
    await userEvent.click(screen.getByTestId('submit-button'));

    await waitFor(() => expect(onSuccessMock).toHaveBeenCalled());

    checkAuthCookie();
    checkCookie(cookieConfig.keys.persistence, firebase.browserSessionPersistence.type);
    expect(signInWithEmailAndPasswordMock).toHaveBeenCalledWith({}, validCredentials.email, validCredentials.password);
    expect(setPersistenceMock).toHaveBeenCalledWith({}, firebase.browserSessionPersistence);
  });

  it('should authorize with Google', async () => {
    await userEvent.click(screen.getByTestId('google-button'));

    await waitFor(() => expect(onSuccessMock).toHaveBeenCalled());

    checkAuthCookie(true);
    checkCookie(cookieConfig.keys.persistence, firebase.browserLocalPersistence.type, true);
    expect(signInWithPopupMock).toHaveBeenCalledWith({}, expect.objectContaining({ providerId: 'google.com' }));
  });

  it('should authorize with Microsoft', async () => {
    await userEvent.click(screen.getByTestId('microsoft-button'));

    await waitFor(() => expect(onSuccessMock).toHaveBeenCalled());

    checkAuthCookie(true);
    checkCookie(cookieConfig.keys.persistence, firebase.browserLocalPersistence.type, true);
    expect(signInWithPopupMock).toHaveBeenCalledWith(
      {},
      expect.objectContaining({ providerId: 'microsoft.com' }),
    );
  });
});