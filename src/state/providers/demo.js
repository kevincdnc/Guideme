// Fournisseur de démonstration, réservé au mode test (?dev=1) tant que le vrai compte n'est pas branché :
// rien ne quitte l'appareil. Code de test : 123456. Google : connexion simulée.
const KEY = 'guideme:demo-auth';
const DB = 'guideme:demo-profiles';
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export function create() {
  let cb = () => {};
  const set = (u) => { if (u) localStorage.setItem(KEY, JSON.stringify(u)); else localStorage.removeItem(KEY); cb(u); };
  return {
    onChange(f) { cb = f; f(read(KEY, null)); },
    async google() { await wait(400); set({ id: 'demo-google', email: 'test@gmail.com', name: 'Test', avatar: '' }); },
    async sendCode(email) { await wait(400); if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw new Error('invalid email'); },
    async verifyCode(email, code) {
      await wait(300);
      if (code !== '123456') throw new Error('Token has expired or is invalid');
      const u = { id: `demo-${email}`, email, name: '', avatar: '' }; set(u); return u;
    },
    async signOut() { set(null); },
    async deleteAccount() { const u = read(KEY, null); const db = read(DB, {}); if (u) delete db[u.id]; localStorage.setItem(DB, JSON.stringify(db)); set(null); },
    async load(id) { return read(DB, {})[id] || null; },
    async save(id, row) { const db = read(DB, {}); db[id] = { ...db[id], ...row }; localStorage.setItem(DB, JSON.stringify(db)); },
  };
}
