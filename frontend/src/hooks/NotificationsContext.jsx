import {createContext, useContext, useEffect, useState} from "react";
import socket from "../services/Socket";
import {useUser} from "./UserContext";

const NotificationContext = createContext();

export const NotificationProvider = ({children}) => {
  const [count, setCount] = useState(0);
  const {user} = useUser();

  useEffect(() => {
    if (!user) return;

    socket.emit("registrar_usuario", user._id);

    socket.on("nueva_notificacion", (data) => {
      console.log("📩 Notificación recibida:", data);
      setCount((prev) => prev + 1);
    });

    return () => {
      socket.off("nueva_notificacion");
    };
  }, [user]);

  const clearNotifications = () => setCount(0);

  return (
      <NotificationContext.Provider value={{count, clearNotifications}}>
        {children}
      </NotificationContext.Provider>
  );
};

export const useNotifications = () => useContext(NotificationContext);
