import { createContext, useContext } from "react";
import type { ReactNode } from "react";
import { useRouteLoaderData } from "react-router-dom";

type User = {
  email: string;
};

type AuthContextType = {
  user: User | null;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useRouteLoaderData("root") as { user: User | null };

  const logout = () => {
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext)!;