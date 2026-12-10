import '@testing-library/jest-dom';

process.env.NEXT_PUBLIC_FIREBASE_CONFIG = JSON.stringify({
  apiKey: 'test-api-key',
  authDomain: 'example-project.firebaseapp.com',
  projectId: 'example-project',
  appId: '1:000000000000:web:xxxxxxxxxxxxxx',
});

jest.mock('firebase/app', () => ({
  getApps: jest.fn(() => []),
  initializeApp: jest.fn(() => ({})),
}));

jest.mock('firebase/auth', () => {
  class GoogleAuthProvider {
    public providerId = 'google.com';
  }

  class OAuthProvider {
    public providerId: string;

    constructor(providerId: string) {
      this.providerId = providerId;
    }
  }

  return {
    GoogleAuthProvider,
    OAuthProvider,
    browserLocalPersistence: { type: 'local' },
    browserSessionPersistence: { type: 'session' },
    getAuth: jest.fn(() => ({})),
    onAuthStateChanged: jest.fn(),
    setPersistence: jest.fn(),
    signInWithEmailAndPassword: jest.fn(),
    signInWithPopup: jest.fn(),
    signOut: jest.fn(),
  };
});