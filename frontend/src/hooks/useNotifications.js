// HOOK DE CONSUMO DEL CONTEXTO DE NOTIFICACIONES

import { useContext } from 'react';
import { NotificationContext } from '../context/NotificationsContext';

/**
 * Hook para acceder al contexto de notificaciones
 * @returns {Object} Objeto con count, clearNotifications
 */
export const useNotifications = () => {
    const context = useContext(NotificationContext);
    if (!context) {
        throw new Error('useNotifications debe usarse dentro de un NotificationProvider');
    }
    return context;
};

