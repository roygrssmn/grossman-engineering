// Storage is optional: blocked reads use defaults, and failed writes leave the
// current React state usable for this visit. Only recognized values are read.
function readPreference(key) {
    try {
        return window.localStorage.getItem(key);
    } catch {
        return null;
    }
}

export function readSavedLanguage() {
    const saved = readPreference('language');
    return saved === 'de' ? 'de' : 'en';
}

export function readSavedDarkMode() {
    return readPreference('darkMode') !== 'false';
}

export function savePreference(key, value) {
    try {
        window.localStorage.setItem(key, value);
        return true;
    } catch {
        return false;
    }
}
