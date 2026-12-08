import { createClient } from '@supabase/supabase-js';

// Fournisseur Supabase : Google (OAuth, retour sur le site avec ?code=…) et code à 6 chiffres par e-mail.
// Les données du joueur sont dans la table « profiles » (voir supabase/schema.sql).
export function create(url, key) {
  const sb = createClient(url, key, { auth: { flowType: 'pkce', detectSessionInUrl: true, persistSession: true } });
  const toUser = (u) => u && {
    id: u.id,
    email: u.email,
    name: u.user_metadata?.given_name || (u.user_metadata?.full_name || u.user_metadata?.name || '').split(' ')[0] || '',
    avatar: u.user_metadata?.avatar_url || u.user_metadata?.picture || '',
  };
  // retour de Google : on retire ?code=… de l'adresse une fois la session ouverte
  const clean = () => { if (/[?&]code=/.test(location.search)) history.replaceState(null, '', location.pathname + location.hash); };
  return {
    onChange(cb) {
      sb.auth.getSession().then(({ data }) => { cb(toUser(data.session?.user)); clean(); });
      sb.auth.onAuthStateChange((_e, s) => { cb(toUser(s?.user)); clean(); });
    },
    async google() {
      const { error } = await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + location.pathname } });
      if (error) throw error;
    },
    async sendCode(email) {
      const { error } = await sb.auth.signInWithOtp({ email, options: { shouldCreateUser: true } });
      if (error) throw error;
    },
    async verifyCode(email, token) {
      const { data, error } = await sb.auth.verifyOtp({ email, token, type: 'email' });
      if (error) throw error;
      return toUser(data.user);
    },
    async signOut() { await sb.auth.signOut(); },
    // Suppression définitive du compte et de son profil (fonction delete_my_account, supabase/schema.sql)
    async deleteAccount() {
      const { error } = await sb.rpc('delete_my_account');
      if (error) throw error;
      await sb.auth.signOut({ scope: 'local' });
    },
    // Profil du joueur (progression, prénom) : une ligne par compte, protégée par les règles d'accès de la base
    async load(id) {
      const { data, error } = await sb.from('profiles').select('name, progress').eq('id', id).maybeSingle();
      if (error) throw error;
      return data;
    },
    async save(id, row) {
      const { error } = await sb.from('profiles').upsert({ id, ...row, updated_at: new Date().toISOString() });
      if (error) throw error;
    },
  };
}
