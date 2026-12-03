import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readSavedLanguage, readSavedDarkMode, savePreference } from '../src/preferences.js';

function installWindow(t, value) {
    const previous = Object.getOwnPropertyDescriptor(globalThis, 'window');
    Object.defineProperty(globalThis, 'window', { value, configurable: true });
    t.after(() => {
        if (previous) Object.defineProperty(globalThis, 'window', previous);
        else delete globalThis.window;
    });
}

function memoryStorage(values = {}) {
    const data = new Map(Object.entries(values));
    return {
        getItem: key => data.get(key) ?? null,
        setItem: (key, value) => data.set(key, value),
    };
}

test('recognized theme and language preferences survive persistence', t => {
    const storage = memoryStorage();
    installWindow(t, { localStorage: storage });
    assert.equal(readSavedLanguage(), 'en');
    assert.equal(readSavedDarkMode(), true);
    assert.equal(savePreference('language', 'de'), true);
    assert.equal(savePreference('darkMode', 'false'), true);
    assert.equal(readSavedLanguage(), 'de');
    assert.equal(readSavedDarkMode(), false);
    savePreference('language', 'en');
    savePreference('darkMode', 'true');
    assert.equal(readSavedLanguage(), 'en');
    assert.equal(readSavedDarkMode(), true);
});

test('malformed or unexpected saved values use supported defaults', t => {
    const storage = memoryStorage();
    installWindow(t, { localStorage: storage });
    for (const invalid of ['', '{broken', 'null', '[]', '{}', '0', '"false"', 'fr', '../de']) {
        storage.setItem('darkMode', invalid);
        storage.setItem('language', invalid);
        assert.equal(readSavedDarkMode(), true, invalid);
        assert.equal(readSavedLanguage(), 'en', invalid);
    }
});

test('a blocked localStorage getter cannot prevent preference initialization', t => {
    installWindow(t, Object.defineProperty({}, 'localStorage', {
        get() { throw new DOMException('Storage blocked', 'SecurityError'); },
    }));
    assert.equal(readSavedLanguage(), 'en');
    assert.equal(readSavedDarkMode(), true);
    assert.equal(savePreference('language', 'de'), false);
});

test('storage read errors and write quota errors are handled independently', t => {
    const storage = memoryStorage({ language: 'de', darkMode: 'false' });
    storage.setItem = () => { throw new DOMException('Full', 'QuotaExceededError'); };
    installWindow(t, { localStorage: storage });
    assert.equal(readSavedLanguage(), 'de');
    assert.equal(readSavedDarkMode(), false);
    assert.equal(savePreference('darkMode', 'true'), false);
    storage.getItem = () => { throw new Error('Read failed'); };
    assert.equal(readSavedLanguage(), 'en');
    assert.equal(readSavedDarkMode(), true);
});
