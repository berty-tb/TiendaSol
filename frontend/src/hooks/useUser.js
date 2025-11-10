// HOOK DE CONSUMO DEL CONTEXTO DE USUARIO

import { useContext } from 'react';
import { UserContext } from '../context/UserContext';

/**
 * Hook para acceder al contexto de usuario
 * @returns {Object} Objeto con user, token, login, logout
 */
export const useUser = () => {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error('useUser debe usarse dentro de un UserProvider');
    }
    return context;
};

