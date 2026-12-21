import { createContext, useContext, useState, ReactNode } from "react";

type Plan = "free" | "professional";

interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  bio: string;
  phone: string;
  location: string;
  website: string;
  joinedDate: string;
  plan: Plan;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => void;
  loginWithGoogle: () => void;
  signup: (name: string, email: string, password: string) => void;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => void;
  upgradeToPro: () => void;
}

const defaultUser: User = {
  id: "1",
  name: "John Doe",
  email: "john.doe@example.com",
  avatar: "JD",
  bio: "Product designer & developer. Building cool things.",
  phone: "+1 (555) 123-4567",
  location: "San Francisco, CA",
  website: "johndoe.dev",
  joinedDate: "March 2024",
  plan: "free",
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string, _password: string) => {
    setUser({ ...defaultUser, email });
  };

  const loginWithGoogle = () => {
    setUser({
      ...defaultUser,
      name: "John Doe",
      email: "john.doe@gmail.com",
    });
  };

  const signup = (name: string, email: string, _password: string) => {
    setUser({
      ...defaultUser,
      name,
      email,
      avatar: name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2),
    });
  };

  const logout = () => {
    setUser(null);
  };

  const updateProfile = (updates: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...updates });
    }
  };

  const upgradeToPro = () => {
    if (user) {
      setUser({ ...user, plan: "professional" });
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        loginWithGoogle,
        signup,
        logout,
        updateProfile,
        upgradeToPro,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
