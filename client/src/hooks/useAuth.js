// Access to the signed-in user and the sign in / sign out actions.
import { useContext } from 'react';
import { AuthContext } from '../context/contexts';

export function useAuth() {
  const auth = useContext(AuthContext);
  if (!auth) throw new Error('useAuth must be used inside an AuthProvider.');
  return auth;
}
