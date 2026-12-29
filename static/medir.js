/* Medição do site. Só é incluído quando config.mjs liga S.medicao. */
(() => {
  const d = document, GA = d.currentScript.dataset.ga, ORIGEM = d.currentScript.dataset.origem === '1', CHAVE = 'medicao', DIAS = 180;
  const q = new URLSearchParams(location.search), limpa = (s) => (s || '').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 24);
  const guardar = (t, k, v) => { try { v === undefined ? 0 : window[t].setItem(k, JSON.stringify(v)); return JSON.parse(window[t].getItem(k)); } catch { return null; } };
  const pagina = location.pathname.replace(/\.html$|\/$/g, '').split('/').pop() || 'inicio';
  const pago = ['gclid', 'gbraid', 'wbraid'].some((k) => q.has(k));
  let veio = { fonte: limpa(q.get('utm_source')) || (pago ? 'google' : ''), campanha: limpa(q.get('utm_campaign')) };
  let escolha = GA ? guardar('localStorage', CHAVE) : null;
  if (escolha && Date.now() - escolha.em > DIAS * 864e5) escolha = null;

  function gtag() { window.dataLayer.push(arguments); }
  let ligado = false;
  function ligar() {
    if (!GA || !escolha?.audiencia || ligado) return;
    ligado = true; window.dataLayer = window.dataLayer || [];
    gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' });
    const an = escolha.anuncios ? 'granted' : 'denied';
    gtag('consent', 'update', { analytics_storage: 'granted', ad_storage: an, ad_user_data: an }); // ad_personalization nunca é liberado
    gtag('js', new Date());
    gtag('config', GA, { allow_google_signals: false, allow_ad_personalization_signals: false, cookie_expires: 90 * 86400 });
    const s = d.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA; d.head.append(s);
    if (veio.fonte) guardar('sessionStorage', 'veio', veio); else veio = guardar('sessionStorage', 'veio') || veio; // leva a origem às próximas páginas
  }

  d.addEventListener('click', (e) => {
    const a = e.target.closest?.('a[href^="https://wa.me/"]'); if (!a) return;
    const onde = [['.barra', 'barra'], ['.atalhos', 'atalho'], ['.hero,.cab', 'topo'], ['.chamada', 'final'], ['.rodape', 'rodape']].find(([c]) => a.closest(c))?.[1] || 'meio';
    if (ORIGEM && !a.dataset.ok) {
      const u = new URL(a.href), ref = ['ref.', pagina, veio.fonte, veio.campanha].filter(Boolean).join(' ');
      // entra depois da saudação, para o cursor continuar no fim da mensagem
      a.href = 'https://wa.me' + u.pathname + '?text=' + encodeURIComponent(u.searchParams.get('text').replace(/^(Olá, Dr\. Gustavo)\.?/, `$1 (${ref}).`)); a.dataset.ok = 1;
    }
    if (ligado) gtag('event', 'clique_whatsapp', { assunto: a.dataset.assunto || 'geral', posicao: onde });
  }, true);

  const cx = d.querySelector('.consentir');
  if (cx) {
    const [aud, anu] = cx.querySelectorAll('input');
    const mostrar = () => { aud.checked = !!escolha?.audiencia; anu.checked = !!escolha?.anuncios; anu.disabled = !aud.checked; cx.hidden = false; };
    aud.onchange = () => { anu.disabled = !aud.checked; if (!aud.checked) anu.checked = false; };
    cx.addEventListener('click', (e) => {
      const b = e.target.closest('button')?.value; if (!b) return;
      const antes = escolha;
      escolha = { audiencia: b === 'sim' || (b === 'salvar' && aud.checked), anuncios: b === 'sim' || (b === 'salvar' && anu.checked), em: Date.now() };
      guardar('localStorage', CHAVE, escolha); cx.hidden = true;
      if ((antes?.audiencia && !escolha.audiencia) || (antes?.anuncios && !escolha.anuncios)) { // retirou: apaga os cookies e recarrega sem a etiqueta
        const h = location.hostname.split('.');
        d.cookie.split('; ').map((c) => c.split('=')[0]).filter((n) => /^_(ga|gcl)/.test(n)).forEach((n) => ['', ...h.map((_, i) => ';domain=.' + h.slice(i).join('.'))].forEach((x) => { d.cookie = `${n}=;max-age=0;path=/${x}`; }));
        try { sessionStorage.removeItem('veio'); } catch {} location.reload(); return;
      }
      ligar();
    });
    d.querySelector('.rever')?.addEventListener('click', () => { mostrar(); cx.querySelector('button').focus(); });
    if (!escolha) mostrar();
  }
  ligar();
})();
