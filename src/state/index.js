// État de l'utilisateur et de l'app : un seul point d'entrée.
export { useVisited, useTodo, toggleVisited, toggleTodo, progress } from './progress.js';
export { prefs, setPref, usePref, initialsOf, consumeIntro, isDev } from './prefs.js';
export { app, setApp, useApp, when, onChange, closeMapPops } from './app.js';
export { storage, useAdapter } from './storage.js';
