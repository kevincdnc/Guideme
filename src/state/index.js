// État de l'utilisateur et de l'app : un seul point d'entrée.
export { useVisited, useTodo, toggleVisited, toggleTodo, progress, setTeam, useTeam, setCity, setVisitGate, FREE_VISITS } from './progress.js';
export { prefs, setPref, usePref, initialsOf, consumeIntro, isDev } from './prefs.js';
export { app, setApp, useApp, when, onChange, closeMapPops } from './app.js';
export { storage, useAdapter } from './storage.js';
export { auth, useAuth, initAuth, signInWithGoogle, sendCode, verifyCode, signOut, deleteAccount, authError, AUTH_CONFIGURED } from './auth.js';
import './sync.js';
