import {createContext, useContext, useEffect, useState} from "react";
import UserService from "../services/UserService"
import socket from "../services/Socket";
import { clearCartStorage } from "../features/cart/cartStorage";

export const UserContext = createContext();

export const UserProvider = ({children}) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    const savedToken = localStorage.getItem("token");

    if (savedUser && savedToken) {
      const parsedUser = JSON.parse(savedUser);
      setUser(parsedUser);
      setToken(savedToken);

      socket.emit("registrar_usuario", parsedUser._id);
    }
  }, []);

  const login = async (userData) => {
    try {
      const data = await UserService.login(userData);
      setUser(data.user);
      setToken(data.token);

      localStorage.setItem("user", JSON.stringify(data.user));
      localStorage.setItem("token", data.token);
      socket.emit("registrar_usuario", data.user.id);
    } catch (err) {
      throw err.response?.data?.message || "Login failed";
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    clearCartStorage();

    socket.emit("logout_usuario");
  };

  return (
      <UserContext.Provider value={{user, token, login, logout}}>
        {children}
      </UserContext.Provider>
  );
};

//HOOK DE USO DEL CONTEXTO DE USUARIO
export const useUser = () => {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error('useUser debe usarse dentro de un UserProvider');
    }
    return context;
};
