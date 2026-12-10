import {
  browserLocalPersistence,
  browserSessionPersistence,
  setPersistence,
  signInWithEmailAndPassword,
} from 'firebase/auth';
import { getFirebaseAuth } from '../firebase-auth';
import { useLogin } from './use-login';

export function useEmailLogin(onSuccess: () => void): typeof result {
  const { isLoading, error, executeLogin } = useLogin(onSuccess);

  const loginByEmail = async (email: string, password: string, shouldRemember: boolean): Promise<void> => {
    await executeLogin(async () => {
      const auth = getFirebaseAuth();
      const persistence = shouldRemember ? browserLocalPersistence : browserSessionPersistence;
      await setPersistence(auth, persistence);

      return await signInWithEmailAndPassword(auth, email, password);
    }, shouldRemember);
  };

  const result = { isLoading, error, loginByEmail };

  return result;
}