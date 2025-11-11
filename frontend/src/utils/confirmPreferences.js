const PREFERENCES_KEY = 'ts_confirm_preferences';
const DEFAULT_PREFS = { delete: false, clear: false };

export const getConfirmPreferences = () => {
    try {
        const stored = localStorage.getItem(PREFERENCES_KEY);
        if (!stored) {
            return { ...DEFAULT_PREFS };
        }

        const prefs = JSON.parse(stored);
        return prefs;
    } catch (error) {
        return { ...DEFAULT_PREFS };
    }
};

export const setDontAskAgain = (action) => {

    try {
        const currentPrefs = getConfirmPreferences();

        currentPrefs[action] = true;

        localStorage.setItem(PREFERENCES_KEY, JSON.stringify(currentPrefs));

    } catch (error) {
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
    } catch (error) {
    }
};
