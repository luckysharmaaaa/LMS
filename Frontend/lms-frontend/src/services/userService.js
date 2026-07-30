import api from "./api";

/**
 * Get current user profile
 */
export const getProfile = () => {
  return api.get("/users/profile");
};

/**
 * Update user profile
 */
export const updateProfile = (data) => {
  return api.put("/users/profile", data);
};

/**
 * Update user settings
 */
export const updateSettings = (data) => {
  return api.put("/users/settings", data);
};

/**
 * Change password
 */
export const changePassword = (data) => {
  return api.put("/users/change-password", data);
};