// Who is signed in, auto logout and multi-tab sync.
import { useCallback, useEffect, useState } from 'react';
import { AuthContext } from './contexts';
import * as authService from '../services/auth.service';

// Without "Remember me", 15 minutes of no activity signs the user out.
// The last activity time is shared by all tabs, and survives closing them.
const ACTIVITY_KEY = 'gymflow_last_active';
const IDLE_LIMIT = 15 * 60 * 1000;
const IDLE_MESSAGE = 'You were logged out after 15 minutes of no activity.';

const readActivity = () => {
  try {
    return Number(localStorage.getItem(ACTIVITY_KEY)) || null;
  } catch {
    return null;
  }
};

// Pass null to stop tracking (remembered login, or signed out)
const saveActivity = (time) => {
  try {
    if (time) localStorage.setItem(ACTIVITY_KEY, String(time));
    else localStorage.removeItem(ACTIVITY_KEY);
  } catch {
    // Storage is blocked: auto logout is unavailable
  }
};

const isIdle = () => {
  const last = readActivity();
  return last !== null && Date.now() - last >= IDLE_LIMIT;
};

// Lets other modules clear their cached data
const announceSignOut = () => window.dispatchEvent(new Event('gymflow:signed-out'));

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [checkingSession, setCheckingSession] = useState(true);
  const [notice, setNotice] = useState('');

  const clearSession = useCallback((message = '') => {
    saveActivity(null);
    announceSignOut();
    setNotice(message);
    setUser(null);
  }, []);

  // Stay signed in after a page refresh
  useEffect(() => {
    authService.getCurrentUser()
      .then(async (data) => {
        if (data.user && isIdle()) {
          await authService.logout();
          clearSession(IDLE_MESSAGE);
          return;
        }
        setUser(data.user);
      })
      .catch((error) => setNotice(error.message))
      .finally(() => setCheckingSession(false));
  }, [clearSession]);

  // All tabs share one login. When the user returns to a tab, check who is signed in now.
  useEffect(() => {
    if (!user) return undefined;
    let cancelled = false;

    const check = async () => {
      let current;
      try {
        current = (await authService.getCurrentUser()).user;
      } catch {
        return; // server unreachable: stay where we are
      }
      if (cancelled || (current?.id === user.id && current?.role === user.role)) return;
      announceSignOut();
      setNotice('');
      setUser(current);
    };

    const onReturn = () => {
      if (document.visibilityState === 'visible') check();
    };
    // Another tab signed out, so this one must not keep showing the dashboard
    const onStorage = (event) => {
      if (event.key === ACTIVITY_KEY && event.newValue === null) check();
    };

    window.addEventListener('focus', onReturn);
    document.addEventListener('visibilitychange', onReturn);
    window.addEventListener('storage', onStorage);
    return () => {
      cancelled = true;
      window.removeEventListener('focus', onReturn);
      document.removeEventListener('visibilitychange', onReturn);
      window.removeEventListener('storage', onStorage);
    };
  }, [user]);

  // Auto logout
  useEffect(() => {
    if (!user) return undefined;
    let signingOut = false;

    const expire = async () => {
      if (signingOut) return;
      signingOut = true;
      try {
        await authService.logout();
      } catch {
        signingOut = false; // server unreachable: try again shortly
        return;
      }
      clearSession(IDLE_MESSAGE);
    };

    const checkIdle = () => {
      if (isIdle()) expire();
    };

    const onActivity = () => {
      const last = readActivity();
      if (last === null) return;
      if (isIdle()) expire();
      else if (Date.now() - last > 5000) saveActivity(Date.now());
    };

    const events = ['pointerdown', 'pointermove', 'keydown', 'wheel', 'touchstart'];
    events.forEach((name) => window.addEventListener(name, onActivity, true));
    document.addEventListener('visibilitychange', checkIdle);
    const timer = setInterval(checkIdle, 10000);
    return () => {
      events.forEach((name) => window.removeEventListener(name, onActivity, true));
      document.removeEventListener('visibilitychange', checkIdle);
      clearInterval(timer);
    };
  }, [user, clearSession]);

  const signIn = useCallback(async (details) => {
    const data = await authService.login(details);
    saveActivity(details.remember ? null : Date.now());
    setNotice('');
    setUser(data.user);
    return data.user;
  }, []);

  const signOut = useCallback(async () => {
    await authService.logout();
    clearSession();
  }, [clearSession]);

  return (
    <AuthContext.Provider value={{ user, checkingSession, notice, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}
