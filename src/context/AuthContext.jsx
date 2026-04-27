import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

const USERS_KEY    = 'sm_users';      // stores all registered accounts
const SESSION_KEY  = 'sm_session';    // stores current logged-in userId

const getUsers = () => JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
const saveUsers = (users) => localStorage.setItem(USERS_KEY, JSON.stringify(users));

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => {
    const id = localStorage.getItem(SESSION_KEY);
    if (!id) return null;
    const users = getUsers();
    return users.find((u) => u.id === id) || null;
  });

  /** Register a new user. Returns { success, error } */
  const register = ({ name, userId, password }) => {
    const users = getUsers();

    if (users.find((u) => u.id.toLowerCase() === userId.trim().toLowerCase())) {
      return { success: false, error: 'This User ID is already taken. Please choose another.' };
    }

    const newUser = {
      id: userId.trim(),
      name: name.trim(),
      password,               // plaintext – acceptable for a local-only demo
      createdAt: new Date().toISOString(),
    };

    saveUsers([...users, newUser]);
    localStorage.setItem(SESSION_KEY, newUser.id);
    setCurrentUser(newUser);
    return { success: true };
  };

  /** Sign in an existing user. Returns { success, error } */
  const login = ({ userId, password }) => {
    const users = getUsers();
    const user  = users.find((u) => u.id.toLowerCase() === userId.trim().toLowerCase());

    if (!user)              return { success: false, error: 'No account found with that User ID.' };
    if (user.password !== password) return { success: false, error: 'Incorrect password. Please try again.' };

    localStorage.setItem(SESSION_KEY, user.id);
    setCurrentUser(user);
    return { success: true };
  };

  const logout = () => {
    localStorage.removeItem(SESSION_KEY);
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{ currentUser, isLoggedIn: !!currentUser, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
