import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { getFirebaseAuth } from '../firebase-auth';
import { useLogin } from './use-login';

const googleProvider = new GoogleAuthProvider();

export function useGoogleLogin(onSuccess: () => void): typeof result {
  const { isLoading, error, executeLogin } = useLogin(onSuccess);

  const loginByGoogle = async (): Promise<void> => {
    await executeLogin(async () => await signInWithPopup(getFirebaseAuth(), googleProvider));
  };

  const result = { isLoading, error, loginByGoogle };

  return result;
}