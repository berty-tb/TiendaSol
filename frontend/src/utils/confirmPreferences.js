const PREFERENCES_KEY = 'ts_confirm_preferences';
const DEFAULT_PREFS = { delete: false, clear: false };

export const getConfirmPreferences = () => {
    try {
        const stored = localStorage.getItem(PREFERENCES_KEY);
        if (!stored) {
            console.log('No hay preferencias guardadas, usando por defecto');
            return { ...DEFAULT_PREFS };
        }

        const prefs = JSON.parse(stored);
        console.log('Preferencias cargadas:', prefs);
        return prefs;
    } catch (error) {
        console.error('Error leyendo preferencias:', error);
        return { ...DEFAULT_PREFS };
    }
};

export const setDontAskAgain = (action) => {
    console.log('setDontAskAgain llamado con action:', action);

    try {
        const currentPrefs = getConfirmPreferences();

        // Actualizar la preferencia específica
        currentPrefs[action] = true;

        // Guardar
        localStorage.setItem(PREFERENCES_KEY, JSON.stringify(currentPrefs));
        console.log('💾 Guardado en localStorage');

        console.log(`Preferencia guardada: No preguntar al ${action === 'delete' ? 'eliminar' : 'vaciar'}`);
    } catch (error) {
        console.error('Error guardando preferencias:', error);
    }
};


export const shouldShowConfirmation = (action) => {
    const prefs = getConfirmPreferences();
    const shouldShow = !prefs[action];
    return shouldShow; // Si la preferencia es true (no preguntar), no mostrar; si es false, mostrar
};

//=================== TESTING / DEBUG ===================//

export const resetConfirmPreferences = () => {
    try {
        localStorage.removeItem(PREFERENCES_KEY);
        console.log('🔄 Preferencias reseteadas');
    } catch (error) {
        console.error('❌ Error reseteando preferencias:', error);
    }
};

// Para TESTING en consola:
//localStorage.removeItem('ts_confirm_preferences');
// console.log('✅ Preferencias reseteadas');

