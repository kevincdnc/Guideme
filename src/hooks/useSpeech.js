import { useCallback, useEffect, useRef, useState } from 'react';
import { prononce } from '../lib/prononciation.js';

// Lecture audio d'une fiche avec la synthèse vocale du navigateur (Web Speech API).
// Le texte est lu bloc par bloc : on sait ainsi quel paragraphe surligner,
// on peut passer au suivant, et on évite la coupure des longs textes sous Chrome.

const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;

// Voix françaises les plus naturelles selon les plateformes, par ordre de préférence.
const PREFERRED = [/natural/i, /online/i, /neural/i, /premium/i, /enhanced/i, /google/i, /audrey/i, /amélie|amelie/i, /thomas/i, /denise/i, /henri/i];

function pickVoice(voices) {
  const fr = voices.filter((v) => /^fr(-|_|$)/i.test(v.lang));
  if (!fr.length) return null;
  const frFR = fr.filter((v) => /fr[-_]FR/i.test(v.lang));
  const pool = frFR.length ? frFR : fr;
  for (const re of PREFERRED) {
    const v = pool.find((x) => re.test(x.name));
    if (v) return v;
  }
  return pool.find((v) => v.localService) || pool[0];
}

// Voix du conteur (légendes) : une voix d'homme si l'appareil en propose une, plus grave et plus lente,
// pour un récit au coin du feu. Les voix du navigateur ne savent pas imiter un accent : on joue sur le timbre et le rythme.
const MALE = [/thomas/i, /henri/i, /paul/i, /nicolas/i, /daniel/i, /jacques/i, /antoine/i, /mathieu/i, /gr[ée]goire/i, /\bmale\b|homme|masculin/i];
function pickConteur(voices, fallback) {
  const fr = voices.filter((v) => /^fr(-|_|$)/i.test(v.lang));
  for (const re of [/natural|neural|premium|enhanced/i, /./]) {
    const v = fr.find((x) => MALE.some((m) => m.test(x.name)) && re.test(x.name));
    if (v) return v;
  }
  return fallback;
}
// Profils de lecture : guide (ton neutre) et conteur (légendes)
// Une hauteur trop basse rend les voix de synthèse métalliques : le conteur reste proche du naturel (0,92)
// et c'est le rythme qui fait le conteur : plus lent, phrase par phrase, avec des silences.
const PROFILES = {
  guide: { pitch: 1, rate: 1, pause: 0, after: 0 },
  conteur: { pitch: 0.92, rate: 0.88, pause: 450, after: 700 },
};
// Découpe en phrases (pour placer les silences du conteur)
const sentences = (t) => t.split(/(?<=[.!?…»])\s+(?=[«A-ZÀ-ÖØ-Þ])/).filter(Boolean);

export function useSpeech(blocks) {
  const [state, setState] = useState('idle'); // idle | playing | paused
  const [index, setIndex] = useState(0);
  const [rate, setRate] = useState(1);
  const [voice, setVoice] = useState(null);
  const [conteur, setConteur] = useState(null);
  const [error, setError] = useState(null);
  const indexRef = useRef(0);
  const rateRef = useRef(1);
  const stateRef = useRef('idle');
  const tokenRef = useRef(0);

  useEffect(() => {
    if (!supported) return;
    const load = () => { const all = window.speechSynthesis.getVoices(); const v = pickVoice(all); setVoice(v); setConteur(pickConteur(all, v)); };
    load();
    window.speechSynthesis.addEventListener?.('voiceschanged', load);
    return () => window.speechSynthesis.removeEventListener?.('voiceschanged', load);
  }, []);

  const setS = (s) => { stateRef.current = s; setState(s); };

  const speakFrom = useCallback((i) => {
    if (!supported) return;
    const synth = window.speechSynthesis;
    const token = ++tokenRef.current;
    synth.cancel();
    if (i >= blocks.length) { setS('idle'); indexRef.current = 0; setIndex(0); return; }
    indexRef.current = i;
    setIndex(i);
    setS('playing');
    setError(null);
    const b = blocks[i];
    const prof = PROFILES[b.voice] || PROFILES.guide;
    const v = b.voice === 'conteur' ? conteur : voice;
    const parts = prof.pause ? sentences(prononce(b.text)) : [prononce(b.text)];
    const later = (ms, fn) => (ms ? setTimeout(fn, ms) : fn());
    const say = (k) => {
      const u = new SpeechSynthesisUtterance(parts[k]);
      u.lang = 'fr-FR';
      if (v) u.voice = v;
      u.rate = rateRef.current * prof.rate;
      u.pitch = prof.pitch;
      u.onend = () => {
        if (token !== tokenRef.current || stateRef.current !== 'playing') return;
        if (k + 1 < parts.length) later(prof.pause, () => { if (token === tokenRef.current && stateRef.current === 'playing') say(k + 1); });
        else later(prof.after, () => { if (token === tokenRef.current && stateRef.current === 'playing') speakFrom(i + 1); });
      };
      u.onerror = (e) => {
        if (token !== tokenRef.current) return;
        if (e.error === 'interrupted' || e.error === 'canceled') return;
        setError("La lecture audio n'est pas disponible sur cet appareil. Vérifiez qu'une voix française est installée dans les réglages de synthèse vocale.");
        setS('idle');
      };
      synth.speak(u);
    };
    say(0);
  }, [blocks, voice, conteur]);

  const play = useCallback((i) => speakFrom(typeof i === 'number' ? i : indexRef.current), [speakFrom]);

  // « Pause » : on coupe et on reprendra au début du paragraphe en cours.
  // (speechSynthesis.pause() est peu fiable sur Android et Chrome.)
  const pause = useCallback(() => {
    if (!supported) return;
    tokenRef.current++;
    window.speechSynthesis.cancel();
    setS('paused');
  }, []);

  const stop = useCallback(() => {
    if (!supported) return;
    tokenRef.current++;
    window.speechSynthesis.cancel();
    indexRef.current = 0;
    setIndex(0);
    setS('idle');
  }, []);

  const next = useCallback(() => speakFrom(Math.min(indexRef.current + 1, blocks.length)), [speakFrom, blocks.length]);
  const prev = useCallback(() => speakFrom(Math.max(indexRef.current - 1, 0)), [speakFrom]);

  const changeRate = useCallback((r) => {
    rateRef.current = r;
    setRate(r);
    if (stateRef.current === 'playing') speakFrom(indexRef.current);
  }, [speakFrom]);

  // Arrêt propre quand on quitte la fiche
  useEffect(() => () => { if (supported) { tokenRef.current++; window.speechSynthesis.cancel(); } }, []);

  return { supported, error, state, index, rate, voice, play, pause, stop, next, prev, changeRate, total: blocks.length };
}
