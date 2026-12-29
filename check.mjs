// Confere o site gerado: links internos, cabeçalhos, tamanhos e campos obrigatórios. Sai com erro se algo falhar.
import fs from 'node:fs'; import path from 'node:path'; import matter from 'gray-matter';
const erros = [], avisos = [], andar = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? andar(path.join(d, e.name)) : [path.join(d, e.name)]);
const arqs = andar('docs'), existe = (u) => { const p = decodeURI(u.split(/[?#]/)[0]); return p === '/' || ['', '.html'].some((x) => fs.existsSync('docs' + p + x) && fs.statSync('docs' + p + x).isFile()); };
const titulos = new Map();
for (const f of arqs.filter((x) => x.endsWith('.html') && (x === path.join('docs', 'index.html') || !x.endsWith('index.html')))) {
  const h = fs.readFileSync(f, 'utf8');
  for (const [, u] of h.matchAll(/(?:href|src)="(\/[^"]*)"/g)) if (!existe(u)) erros.push(`${f}: link quebrado ${u}`);
  for (const [, u] of h.matchAll(/href="#([^"]+)"/g)) if (!h.includes(`id="${u}"`)) erros.push(`${f}: âncora ausente #${u}`);
  if ((h.match(/<h1/g) || []).length !== 1) erros.push(`${f}: precisa de um h1`);
  const t = h.match(/<title>(.*?)<\/title>/)[1]; if (titulos.has(t)) erros.push(`${f}: título repetido de ${titulos.get(t)}`); titulos.set(t, f);
  JSON.parse(h.match(/ld\+json">(.*?)<\/script>/)[1]);
}
const proib = /\b(especialistas?|melhor(?:es)? advogad\w+|garantimos|garantia de (?:êxito|resultado|sucesso)|resultado garantido|gratuit[ao]s? consulta|consulta gr[aá]tis|causa ganha|promoção|desconto)\b/i;
for (const d of ['paginas', 'artigos']) for (const f of fs.readdirSync('content/' + d).filter((x) => x.endsWith('.md'))) {
  const raw = fs.readFileSync(`content/${d}/${f}`, 'utf8'), { data: x } = matter(raw), n = `${d}/${f}`;
  for (const c of ['title', 'h1', 'description', ...(d === 'artigos' ? ['area', 'resumo', 'date', 'fontes'] : [])]) if (!x[c]) erros.push(`${n}: falta ${c}`);
  if (x.slug && x.slug !== f.slice(0, -3)) erros.push(`${n}: slug diferente do arquivo`);
  if (x.title?.length > 65) avisos.push(`${n}: título com ${x.title.length} caracteres`); if (x.description?.length > 165) avisos.push(`${n}: descrição com ${x.description.length}`);
  if (x.ia) {
    const pal = raw.split('---').slice(2).join('---').split(/\s+/).length, of = /(planalto|stf|stj|tj\w+|cnj|jus|gov|leg|oab)\S*\.br|\.gov|europa\.eu|gazzettaufficiale|diariodarepublica|boe\.es/;
    if (pal < 550 || pal > 1150) erros.push(`${n}: ${pal} palavras`); if (!(x.faq?.length >= 3 && x.faq.length <= 6)) erros.push(`${n}: faq fora de 3 a 6`);
    if (!(x.fontes?.length >= 2 && x.fontes.some((f) => of.test(f.url)))) erros.push(`${n}: precisa de 2 fontes, uma oficial`);
  }
  if (x.date && new Date(x.date) > Date.now() + 864e5) erros.push(`${n}: data futura`);
  const m = raw.match(proib); if (m && !(x.area === 'tributario' && /desconto/i.test(m[0]))) avisos.push(`${n}: termo sensível para a OAB: "${m[0]}"`);
}
const { S } = await import('./config.mjs'), pol = fs.readFileSync('content/paginas/politica-de-privacidade.md', 'utf8');
if (S.medicao.ga4 && (/não usa cookies/i.test(pol) || !/Google Analytics/.test(pol))) erros.push('GA4 ligado, mas a política de privacidade não descreve os cookies');
if (S.medicao.origem && !/página de onde você clicou/.test(pol)) erros.push('origem ligada, mas a política de privacidade não a descreve');
avisos.forEach((a) => console.log('AVISO', a)); erros.forEach((e) => console.log('ERRO', e)); console.log(`${erros.length} erros, ${avisos.length} avisos`); process.exit(erros.length ? 1 : 0);
