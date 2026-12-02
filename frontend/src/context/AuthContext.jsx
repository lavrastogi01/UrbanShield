import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import socket from "../services/socket";
const AuthContext = createContext();

export const AuthProvider = ({
  children,
}) => {

  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });
  const [loading] = useState(false);

  useEffect(() => {
    if (user) {
      socket.connect();
    }
  }, [user]);

  const login = (
    token,
    userData
  ) => {

    localStorage.setItem(
      "token",
      token
    );
    localStorage.setItem(
      "user",
      JSON.stringify(userData)
    );
    socket.connect();
    setUser(userData);
  };

  const logout = () => {
    socket.disconnect();
    localStorage.removeItem(
      "token"
    );
    localStorage.removeItem(
      "user"
    );
    setUser(null);
  };

  return (

    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () =>
  useContext(AuthContext);