const TOKEN_KEY = 'jwt_token';
const RUOLO_KEY = 'role';

// Funzione per il login
export const login = (token, ruolo) => {
  sessionStorage.setItem(TOKEN_KEY, token);
  sessionStorage.setItem(RUOLO_KEY, ruolo);

  // Imposta il logout dopo 1 ora
  setTimeout(() => {
    logout();
  }, 3600000);
};

// Funzione per il logout
export const logout = () => {
  sessionStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(RUOLO_KEY);
};

// Funzioni per ottenere il token
export const getToken = () => {
  return sessionStorage.getItem(TOKEN_KEY);
};

// Funzioni per ottenere il ruolo
export const getRuolo = () => {
  return sessionStorage.getItem(RUOLO_KEY);
};

// Funzione per controllare l'autenticazione
export const isAuthenticated = () => {
  const token = getToken();
  return token !== null && token !== 'undefined';
};

export const isCliente = () => {
  return getRuolo() === 'cliente';
};

export const isAdmin = () => {
  return getRuolo() === 'admin';
};
