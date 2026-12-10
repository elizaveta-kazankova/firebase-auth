import { FirebaseApp, getApps, initializeApp } from 'firebase/app';
import { Auth, getAuth } from 'firebase/auth';

const firebaseConfig = JSON.parse(process.env.NEXT_PUBLIC_FIREBASE_CONFIG || '{}');

let firebaseAuth: Auth | undefined;

export function getFirebaseAuth(): Auth {
  if (!firebaseAuth) {
    if (!process.env.NEXT_PUBLIC_FIREBASE_CONFIG) {
      throw new Error('NEXT_PUBLIC_FIREBASE_CONFIG is not configured');
    }

    const app: FirebaseApp = getApps()[0] ?? initializeApp(firebaseConfig);
    firebaseAuth = getAuth(app);
  }

  return firebaseAuth;
}