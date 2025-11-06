// Initialize default user on first load
export const initializeDefaultUser = () => {
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  const defaultUser = { username: 'Automation', password: 'Test@123' };
  
  // Check if default user exists
  const userExists = users.find(u => u.username === defaultUser.username);
  
  if (!userExists) {
    users.push(defaultUser);
    localStorage.setItem('users', JSON.stringify(users));
  }
};

// Signup function
export const signup = (username, password) => {
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  
  // Check if user already exists
  const userExists = users.find(u => u.username === username);
  if (userExists) {
    return { success: false, message: 'Username already exists' };
  }
  
  // Add new user
  users.push({ username, password });
  localStorage.setItem('users', JSON.stringify(users));
  
  return { success: true, message: 'Account created successfully' };
};

// Login function
export const login = (username, password) => {
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  
  const user = users.find(u => u.username === username && u.password === password);
  
  if (user) {
    localStorage.setItem('currentUser', JSON.stringify({ username }));
    return { success: true, message: 'Login successful' };
  }
  
  return { success: false, message: 'Invalid username or password' };
};

// Logout function
export const logout = () => {
  localStorage.removeItem('currentUser');
};

// Check if user is authenticated
export const isAuthenticated = () => {
  const currentUser = localStorage.getItem('currentUser');
  return currentUser !== null;
};

// Get current user
export const getCurrentUser = () => {
  const currentUser = localStorage.getItem('currentUser');
  return currentUser ? JSON.parse(currentUser) : null;
};

