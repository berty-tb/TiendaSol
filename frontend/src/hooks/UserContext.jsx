import {createContext, useEffect, useState} from "react";
import api from "../api/axios";


export const UserContext = createContext();

export const UserProvider = ({children}) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  useEffect(() => {
    const saveUser = localStorage.getItem("user");
    const saveToken = localStorage.getItem("token");

    if (saveUser && saveToken) {
      setUser(JSON.parse(saveUser));
      setToken(saveToken);
    }
  }, []);

  const login = async (email, password) => {
    try {

      const {data} = await api.post("/usuarios/login", {email, password});
      setUser(data.user);
      setToken(data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      localStorage.setItem("token", data.token);
    } catch (err) {
      throw err.response?.data?.message || "Login failed";
    }
  }

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  }

  return (
      <UserContext.Provider value={{user, token, login, logout}}>
        {children}
      </UserContext.Provider>
  );
}