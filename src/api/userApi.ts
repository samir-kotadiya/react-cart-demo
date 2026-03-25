const USERS_KEY = "users";

// Read users
const getUsers = () => {
  return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
};

// Save users
const saveUsers = (data: any) => {
  const users = getUsers();
  const existingUser = users.find((u: any) => u.email === data.email);

  if (existingUser) {
    return { error: "User already exists" };
  }

  data.id = Math.floor(Math.random() * 1000000);
  users.push(data);

  localStorage.setItem(USERS_KEY, JSON.stringify(users));

  return data;
};

// Login user
const login = (data: any) => {
  const users = getUsers();

  const user = users.find((u: any) => u.email === data.email);
  if (!user) {
    return { error: 'user not found' };
  }

  if (user.password !== data.password) {
    return { error: 'invalid password' };
  }

  delete user.password;
  return { user };
}

export const getUserById = (id: number) => {
  const users = getUsers();

  const user = users.find((u: any) => u.id == id);
  if (!user) {
    return null;
  }

  delete user.password;
  return user;
};

export const registerUser = (data: any) => {

  const resp = saveUsers(data);

  return resp;
};

export const loginUser = (data: any) => {

  const resp = login(data);

  return resp;
};