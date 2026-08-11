import type { User } from "../types/user";

const API_URL = "https://jsonplaceholder.typicode.com/users";
const LOCAL_STORAGE_KEY = "synergylabs_users";

// GET all users
export const getUsers = async (): Promise<User[]> => {
  const localData = localStorage.getItem(LOCAL_STORAGE_KEY);
  if (localData) {
    try {
      return JSON.parse(localData);
    } catch (e) {
      console.error("Failed to parse local users", e);
    }
  }

  // Fetch from mock API on first load
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  const data: User[] = await response.json();
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data));
  return data;
};

// GET single user
export const getUserById = async (id: number): Promise<User> => {
  const users = await getUsers();
  const user = users.find((u) => u.id === id);
  if (!user) {
    throw new Error("User not found");
  }
  return user;
};

// POST create user (with local persistence)
export const createUser = async (
  userData: Omit<User, "id">
): Promise<User> => {
  const users = await getUsers();
  
  // Generate a new unique ID
  const newId = users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1;
  const newUser: User = {
    ...userData,
    id: newId,
  };

  // Add the new user to the top of the list
  const updatedUsers = [newUser, ...users];
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updatedUsers));

  // Perform mock API call in background to maintain simulation behavior
  try {
    await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });
  } catch (e) {
    console.warn("Mock POST request failed, user saved locally anyway:", e);
  }

  return newUser;
};

// PUT update user
export const updateUser = async (
  id: number,
  userData: Omit<User, "id">
): Promise<User> => {
  const users = await getUsers();
  const index = users.findIndex((u) => u.id === id);
  if (index === -1) {
    throw new Error("User not found");
  }

  const updatedUser: User = {
    ...userData,
    id,
  };

  users[index] = updatedUser;
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(users));

  return updatedUser;
};

// DELETE user
export const deleteUser = async (id: number): Promise<void> => {
  const users = await getUsers();
  const filteredUsers = users.filter((u) => u.id !== id);
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(filteredUsers));
};