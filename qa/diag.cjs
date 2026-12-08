// Diagnostic d'ouverture (intégration continue) : affiche les erreurs et messages de la page, et ce qui est
// visible au bout de 15 s. Ne fait jamais échouer le déploiement par lui-même.
const { launch } = require('./browser.cjs');
const URL = process.env.QA_URL || 'http://localhost:4179/Guideme/';
(async () => {
  const b = await launch();
  const q = await b.newPage({ viewport: { width: 1440, height: 900 } });
  q.on('console', (m) => console.log(`[console ${m.type()}] ${m.text().slice(0, 300)}`));
  q.on('pageerror', (e) => console.log(`[erreur] ${e.message.slice(0, 300)}`));
  q.on('requestfailed', (r) => console.log(`[requête échouée] ${r.url().slice(0, 150)} ${r.failure()?.errorText}`));
  await q.goto(URL).catch((e) => console.log('[goto]', e.message));
  await q.waitForTimeout(15000);
  console.log(await q.evaluate(() => ({ cta: !!document.querySelector('.wl-cta'), root: document.getElementById('root')?.innerHTML.slice(0, 300), webgl: !!document.createElement('canvas').getContext('webgl2') })));
  await b.close();
})();
