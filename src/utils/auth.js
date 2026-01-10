// Store auth token (supports remember me)
export const setToken = (token, rememberMe = false) => {
  if (rememberMe) {
    localStorage.setItem('token', token);
    localStorage.setItem('rememberMe', 'true');
  } else {
    sessionStorage.setItem('token', token);
    localStorage.removeItem('rememberMe');
  }
};

// Get auth token
export const getToken = () => {
  return localStorage.getItem('token') || sessionStorage.getItem('token');
};

// Remove auth token
export const removeToken = () => {
  localStorage.removeItem('token');
  sessionStorage.removeItem('token');
  localStorage.removeItem('rememberMe');
};

// Check if user is authenticated
export const isAuthenticated = () => {
  const token = getToken();
  return !!token;
};

// Store user data (supports remember me)
export const setUser = (user, rememberMe = false) => {
  const userData = JSON.stringify(user);
  if (rememberMe) {
    localStorage.setItem('user', userData);
  } else {
    sessionStorage.setItem('user', userData);
  }
};

// Get user data
export const getUser = () => {
  const user = localStorage.getItem('user') || sessionStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

// Remove user data
export const removeUser = () => {
  localStorage.removeItem('user');
  sessionStorage.removeItem('user');
};

// Logout
export const logout = () => {
  removeToken();
  removeUser();
};
