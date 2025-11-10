import {createContext, useContext, useEffect, useState} from "react";
import socket from "../services/Socket";
import {useUser} from "./UserContext";

export const NotificationContext = createContext();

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

//HOOK DE USO DE NOTIFICACIONES
export const useNotifications = () => {
    const context = useContext(NotificationContext);
    if (!context) {
        throw new Error('useNotifications debe usarse dentro de un NotificationProvider');
    }
    return context;
};
