// Save new user to localStorage
export const signup = (email, password) => {
  // Get the array of users or start empty
  let users = JSON.parse(localStorage.getItem("users")) || [];

  // Check if email already exists
  const existingUser = users.find((u) => u.email === email);
  if (existingUser) {
    return { success: false, message: "User already exists. Please log in." };
  }

  // Add new user
  users.push({ email, password });

  // Save back to localStorage
  localStorage.setItem("users", JSON.stringify(users));
  return { success: true, message: "Signup successful. You can now log in." };
};

// Log in existing user
export const login = (email, password) => {
  const users = JSON.parse(localStorage.getItem("users")) || [];

  // Check if user exists
  const user = users.find((u) => u.email === email);
  if (!user) {
    return { success: false, message: "User does not exist. Please sign up." };
  }

  // User exists but password incorrect
  if (user.password !== password) {
    return { success: false, message: "Incorrect password. Try again." };
  }

  // Login successful
  localStorage.setItem("ticketapp_session", "valid_session_token");
  localStorage.setItem("current_user", JSON.stringify(user));
  return { success: true, message: "Login successful!" };
};

// Log out the current user
export const logout = () => {
  localStorage.removeItem("ticketapp_session");
  localStorage.removeItem("current_user");
};

// Check if a valid session exists
export const isAuthenticated = () => {
  return !!localStorage.getItem("ticketapp_session");
};
