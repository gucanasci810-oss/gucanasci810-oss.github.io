import fs from 'node:fs'; import path from 'node:path';
import matter from 'gray-matter'; import { marked } from 'marked';
import { S, AREAS, ATALHOS, ASSUNTO, MSG, wa } from './config.mjs';
const FINAL = 'docs', OUT = 'docs.novo', esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const iso = (d) => (d instanceof Date ? d.toISOString() : String(d)).slice(0, 10);
const br = (d) => { const [a, m, x] = iso(d).split('-'); return `${+x} de ${['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'][m - 1]} de ${a}`; };
const id = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const ler = (dir) => fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => { const { data, content } = matter(fs.readFileSync(path.join(dir, f), 'utf8')); return { ...data, slug: f.slice(0, -3), corpo: content }; }) : [];
const paginas = ler('content/paginas');
const artigos = ler('content/artigos').sort((a, b) => iso(b.date).localeCompare(iso(a.date)) || a.slug.localeCompare(b.slug));
// confere os artigos antes de gerar: com dado errado, o site publicado fica intacto
for (const a of artigos) {
  const falha = !AREAS[a.area] ? `area inválida "${a.area}"` : [a.date, a.updated || a.date].some((d) => !/^\d{4}-\d{2}-\d{2}$/.test(iso(d)) || isNaN(new Date(iso(d)))) ? 'data fora do formato AAAA-MM-DD' : iso(a.updated || a.date) < iso(a.date) ? 'updated anterior a date' : !/^[a-z0-9-]+$/.test(a.slug) ? 'nome de arquivo com acento, espaço ou maiúscula' : '';
  if (falha) { console.error(`ERRO ${a.slug}: ${falha}`); process.exit(1); }
}
const md = (t) => {
  const toc = [];
  const html = marked.parse(t).replace(/<h2>(.*?)<\/h2>/g, (_, x) => { const k = id(x); toc.push([k, x]); return `<h2 id="${k}">${x}</h2>`; })
    .replace(/<table>/g, '<div class="tabela"><table>').replace(/<\/table>/g, '</table></div>')
    .replace(/<a href="(https?:[^"]+)"/g, '<a rel="noopener" href="$1"');
  return { html, toc };
};
const LOCAL = {
  '@type': 'LegalService', '@id': S.url + '/#escritorio', name: S.nome, legalName: S.razao, url: S.url + '/', image: S.url + '/img/gustavo-camargo-advogado.jpg', logo: S.url + '/icone-512.png',
  telephone: S.tel, email: S.email, address: { '@type': 'PostalAddress', streetAddress: S.rua + ', ' + S.bairro, addressLocality: S.cidade, addressRegion: S.uf, postalCode: S.cep, addressCountry: 'BR' },
  areaServed: { '@type': 'Country', name: 'Brasil' }, knowsLanguage: ['pt-BR', 'en'],
  founder: { '@type': 'Person', '@id': S.url + '/#gustavo', name: S.pessoa, url: S.url + '/sobre' },
  knowsAbout: Object.values(AREAS).map((a) => a.nome),
};
const PESSOA = {
  '@type': 'Person', '@id': S.url + '/#gustavo', name: S.pessoa, jobTitle: 'Advogado', url: S.url + '/sobre', image: S.url + '/img/gustavo-camargo-advogado.jpg', worksFor: { '@id': S.url + '/#escritorio' },
  identifier: { '@type': 'PropertyValue', propertyID: 'OAB/SP', value: '547.232' }, alumniOf: [{ '@type': 'CollegeOrUniversity', name: 'Universidade Paulista (UNIP)' }, { '@type': 'EducationalOrganization', name: 'EBPós' }],
  knowsLanguage: ['pt-BR', 'en', 'es', 'fr', 'it'], knowsAbout: Object.values(AREAS).map((a) => a.nome), sameAs: S.redes,
};
const ref = (o) => ({ '@id': o['@id'] });
const trilha = (itens) => ({ '@type': 'BreadcrumbList', itemListElement: itens.map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: S.url + u })) });
const urls = [];
const M = S.medicao, medir = !!(M.ga4 || M.origem);
if (M.ga4 && !/^G-[A-Z0-9]+$/.test(M.ga4)) throw new Error('medicao.ga4 precisa ser um ID G-');
const CONSENTIR = M.ga4 ? `<section class="consentir" aria-label="Medição de visitas" hidden><div class="larg"><p>Podemos usar cookies do Google para contar visitas e saber qual anúncio trouxe você? Não há anúncio personalizado, e o site funciona igual se você recusar. <a href="/politica-de-privacidade#cookies">Como funciona</a></p>
<div class="opcoes"><button value="nao">Recusar</button><button value="sim">Aceitar</button><details><summary>Escolher</summary><label><input type="checkbox"> Contar visitas e cliques</label><label><input type="checkbox"> Ligar a visita ao anúncio do Google</label><button value="salvar">Salvar escolha</button></details></div></div></section>` : '';
const pub = (rota, html, mod) => {
  if (medir) html = html.replace(/<a ([^>]*?)href="(https:\/\/wa\.me[^"]+)"/g, (_, x, u) => `<a ${x}data-assunto="${ASSUNTO.get(u) || 'geral'}" href="${u}"`);
  const base = rota === '/' ? 'index' : rota.slice(1), arq = path.join(OUT, base + '.html');
  fs.mkdirSync(path.dirname(arq), { recursive: true }); fs.writeFileSync(arq, html);
  if (rota !== '/') fs.mkdirSync(path.join(OUT, base), { recursive: true }), fs.writeFileSync(path.join(OUT, base, 'index.html'), html); // endereço com barra no fim também abre
  if (mod) urls.push([rota, mod]);
};
const MENU = [['/servicos', 'Áreas de atuação'], ['/sobre', 'O advogado'], ['/artigos', 'Artigos'], ['/contato', 'Contato']];
const layout = ({ rota, title, description, corpo, ld = [], tipo = 'website', artigo, noindex, msg = MSG }) => `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${S.url}${rota}"><meta name="robots" content="index,follow,max-snippet:-1,max-image-preview:large">`}
<meta property="og:type" content="${tipo}"><meta property="og:locale" content="pt_BR"><meta property="og:site_name" content="${S.nome}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${S.url}${rota}"><meta property="og:image" content="${S.url}/img/compartilhar.jpg?v=2"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Gustavo Camargo, advogado, ${S.oab}"><meta name="twitter:card" content="summary_large_image">
${artigo ? `<meta property="article:published_time" content="${iso(artigo.date)}"><meta property="article:modified_time" content="${iso(artigo.updated || artigo.date)}">` : ''}
<meta name="theme-color" content="#0b1b2b"><link rel="icon" href="/favicon.png" type="image/png"><link rel="apple-touch-icon" href="/icone-180.png"><link rel="alternate" type="application/rss+xml" title="Artigos" href="/feed.xml">
<link rel="preload" href="/fontes/newsreader-500.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/fontes/source-sans.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/estilo.css?v=5">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': ld }).replace(/</g, '\\u003c')}</script></head>
<body><a class="pular" href="#conteudo">Ir para o conteúdo</a>
<header class="topo"><div class="larg"><a class="marca" href="/"><img src="/img/emblema.png" alt="" width="46" height="43"><span><b>Gustavo Camargo</b> <small>Advocacia</small></span></a>
<details class="menu"><summary>Menu</summary><nav aria-label="Principal">${MENU.map(([u, n]) => `<a href="${u}"${rota === u ? ' aria-current="page"' : ''}>${n}</a>`).join('')}</nav></details>
<nav class="nav" aria-label="Principal">${MENU.map(([u, n]) => `<a href="${u}"${rota === u ? ' aria-current="page"' : ''}>${n}</a>`).join('')}</nav></div></header>
<main id="conteudo">${corpo}</main>
<footer class="rodape"><div class="larg"><div><p class="rod-nome">${S.nome}</p><p>${S.pessoa}, ${S.oab}<br>${S.razao}</p></div>
<div><h2>Áreas</h2><ul>${Object.values(AREAS).map((a) => `<li><a href="/${a.slug}">${a.nome}</a></li>`).join('')}</ul></div>
<div><h2>Escritório</h2><ul><li><a href="/sobre">O advogado</a></li><li><a href="/artigos">Artigos</a></li><li><a href="/contato">Contato</a></li><li><a href="/politica-de-privacidade">Privacidade</a></li>${M.ga4 ? '<li><button class="rever" type="button">Preferências de cookies</button></li>' : ''}</ul></div>
<div><h2>Contato</h2><address>${S.rua}<br>${S.bairro}, ${S.cidade}/${S.uf}<br>CEP ${S.cep}<br><a href="${wa('Olá, Dr. Gustavo. Vim pelo site.')}">WhatsApp ${S.telTexto}</a><br><a href="mailto:${S.email}">${S.email}</a></address></div></div>
<p class="larg aviso">O conteúdo deste site é informativo e não substitui a análise do caso concreto.</p></footer>
<div class="barra" role="region" aria-label="Contato rápido"><a class="botao" href="${wa(msg)}">Contar meu caso no WhatsApp</a></div>
<script>/* no celular, a barra some enquanto um botão da própria página está na tela */
(()=>{const b=document.querySelector('.barra'),v=new Set;if(!('IntersectionObserver'in window))return;const o=new IntersectionObserver(e=>{e.forEach(x=>x.isIntersecting?v.add(x.target):v.delete(x.target));b.classList.toggle('some',v.size>0)});document.querySelectorAll('main .botao,main .assuntos').forEach(x=>o.observe(x))})();
(()=>{const m=document.querySelector('.menu');addEventListener('keydown',e=>{if(e.key==='Escape'&&m.open){m.open=false;m.firstElementChild.focus()}});addEventListener('click',e=>{if(m.open&&!m.contains(e.target))m.open=false})})()</script>${medir ? `${CONSENTIR}<script src="/medir.js?v=1" data-ga="${M.ga4}" data-origem="${M.origem ? 1 : 0}"></script>` : ''}</body></html>`;
const contato = (t, txt, msg) => `<section class="chamada"><div class="larg"><div><h2>${t}</h2><p>${txt}</p></div><div class="acoes"><a class="botao" href="${wa(msg)}">Contar meu caso no WhatsApp</a></div></div></section>`;
const faqHtml = (f) => f?.length ? `<section class="faq"><h2 id="perguntas">Perguntas frequentes</h2>${f.map((q) => `<h3>${esc(q.p)}</h3><p>${marked.parseInline(String(q.r))}</p>`).join('')}</section>` : '';
const fontesHtml = (f) => f?.length ? `<section class="fontes"><h2 id="fontes">Fontes consultadas</h2><ul>${f.map((x) => `<li><a rel="noopener" href="${esc(x.url)}">${esc(x.nome)}</a></li>`).join('')}</ul></section>` : '';
const item = (a) => `<li><a href="/artigos/${a.slug}"><h3>${esc(a.h1)}</h3></a><p>${esc(a.description)}</p><p class="meta">${AREAS[a.area].nome} · <time datetime="${iso(a.date)}">${br(a.date)}</time></p></li>`;
const migalha = (t) => `<nav class="migalha" aria-label="Você está em">${t.slice(0, -1).map(([n, u]) => `<a href="${u}">${esc(n)}</a>`).join('<span>/</span>')}</nav>`;

function interna(p, { tr, ld, tipo, artigo }) {
  const { html, toc } = md(p.corpo), A = AREAS[p.area];
  const filhas = paginas.filter((x) => x.pai === p.slug);
  const rel = artigos.filter((a) => a.area === p.area && a.slug !== p.slug && !(p.pai && p.corpo.includes('/artigos/' + a.slug))).slice(0, p.pai ? 2 : 4);
  const msg = artigo ? `Olá, Dr. Gustavo. Li no site o texto "${p.h1}".\nMinha situação é: ` : A?.msg || MSG, venda = A && !artigo;
  const dia = artigo ? '' : p.updated ? `Atualizado em <time datetime="${iso(p.updated)}">${br(p.updated)}</time>` : '';
  const nav = [...toc, ...(p.faq?.length ? [['perguntas', 'Perguntas frequentes']] : [])];
  return layout({ msg, rota: tr.at(-1)[1], title: p.title, description: p.description, tipo, artigo, ld,
    corpo: `<article><header class="cab"><div class="larg">${migalha(tr)}<h1>${esc(p.h1 || p.title)}</h1>${venda ? `<p class="resumo">${esc(p.gancho || (p.slug === A.slug ? A.gancho : p.description))}</p><div class="acoes"><a class="botao" href="${wa(msg)}">Contar meu caso no WhatsApp</a><p>Quem analisa é o advogado.<br>${S.pessoa}, ${S.oab}</p></div>` : p.resumo ? `<p class="resumo">${esc(p.resumo)}</p>` : ''}
${venda ? '' : `<p class="meta">${artigo ? `Publicado em <time datetime="${iso(p.date)}">${br(p.date)}</time>${iso(p.updated || p.date) !== iso(p.date) ? `, atualizado em <time datetime="${iso(p.updated)}">${br(p.updated)}</time>` : ''} · ${p.ia ? S.nome : `<a href="/sobre">${S.pessoa}</a>, ${S.oab}`}` : dia}</p>`}</div></header>
<div class="larg duas"><div class="texto">${venda ? `<p class="abre">${esc(p.resumo)}</p><p class="meta">${dia}</p>` : ''}${html}${filhas.length ? `<h2 id="temas">Temas desta área</h2><ul class="temas">${filhas.map((f) => `<li><a href="/${f.slug}">${esc(f.h1)}</a><p>${esc(f.description)}</p></li>`).join('')}</ul>` : ''}${faqHtml(p.faq)}${fontesHtml(p.fontes)}
${p.ia ? `<p class="nota">Este texto foi produzido com apoio de inteligência artificial a partir das fontes listadas acima, sob responsabilidade do escritório. Encontrou um erro? <a href="mailto:${S.email}">Avise por e-mail</a>.</p>` : ''}</div>
<aside><div class="fixo">${A ? `<div class="cartao"><p>${artigo ? 'O seu caso é parecido?' : 'Quer explicar o seu caso?'}</p><a class="botao" href="${wa(msg)}">Escrever no WhatsApp</a></div>` : ''}${nav.length > 1 ? `<nav aria-label="Nesta página"><h2>Nesta página</h2><ul>${nav.map(([k, t]) => `<li><a href="#${k}">${t}</a></li>`).join('')}</ul></nav>` : ''}</div>${A && artigo ? `<div><h2>Área relacionada</h2><p><a href="/${A.slug}">${A.nome}</a></p></div>` : ''}</aside></div>
${rel.length ? `<section class="larg faixa"><h2>Artigos sobre ${A.nome}</h2><ul class="lista">${rel.map(item).join('')}</ul></section>` : ''}</article>
${A ? contato('Conte o que está acontecendo', 'Conte em poucas linhas o que aconteceu e quando. Os documentos são pedidos depois, conforme o caso.', msg) : ''}` });
}

fs.rmSync(OUT, { recursive: true, force: true }); fs.cpSync('static', OUT, { recursive: true });
const hoje = artigos.reduce((m, a) => iso(a.updated || a.date) > m ? iso(a.updated || a.date) : m, S.paginasEm);

pub('/', layout({ rota: '/', title: 'Advogado online em todo o Brasil | Gustavo Camargo', description: 'Conte o que aconteceu pelo WhatsApp. Família, criminal, imóveis, impostos e assuntos em outro país. Análise feita por advogado, com resposta por escrito.',
  ld: [LOCAL, PESSOA, { '@type': 'WebSite', '@id': S.url + '/#site', url: S.url + '/', name: S.nome, inLanguage: 'pt-BR', publisher: ref(LOCAL) }],
  corpo: `<section class="hero"><figure><img src="/img/gustavo-camargo-advogado.webp" width="628" height="640" alt="Gustavo Camargo, advogado, de terno escuro e gravata vinho" fetchpriority="high"><figcaption>Gustavo Camargo, ${S.oab}</figcaption></figure>
<div class="lado"><div><h1><span>Conte o que aconteceu.</span> <span>Um advogado analisa o seu caso.</span></h1>
<div class="acao"><a class="botao" href="${wa(MSG)}">Contar meu caso no WhatsApp</a><p>Escreva com as suas palavras. Atendimento online no Brasil e para quem mora fora.</p></div></div>
<nav class="atalhos" aria-label="Escrever sobre um assunto"><p>Ou comece pelo assunto:</p><ul>${ATALHOS.map(([t, d, m]) => `<li><a href="${wa(m)}"><b>${t}</b><span>${d}</span></a></li>`).join('')}</ul></nav></div></section>
<section class="larg situ" id="situacoes"><h2>Qual destes é o seu caso?</h2><p class="intro">Toque na frase para entender como funciona ou escreva direto sobre o assunto.</p>
${['criminal', 'familia', 'imobiliario', 'tributario', 'internacional'].map((k) => AREAS[k]).map((a) => `<div class="linha"><div><h3><a href="/${a.slug}">${a.nome}</a></h3><a class="escrever" href="${wa(a.msg)}">Escrever sobre ${a.curto}</a></div><ul>${a.casos.map(([c, u]) => `<li><a href="${u}">${c}</a></li>`).join('')}</ul></div>`).join('')}
<p class="outro">Não encontrou o seu caso? <a href="${wa('Olá, Dr. Gustavo. Não sei qual é a área do meu caso. O que aconteceu foi: ')}">Escreva mesmo assim</a>. Dizer qual é a área é trabalho do advogado.</p></section>
<section class="etapas"><div class="larg"><h2>O que acontece depois que você escreve</h2><ol><li><h3>Você conta</h3><p>O que houve e as datas principais. Não precisa de documentos nem de termos jurídicos para começar.</p></li><li><h3>O caso é analisado</h3><p>O advogado pede os documentos que faltam e verifica os prazos.</p></li><li><h3>Você recebe por escrito</h3><p>O caminho sugerido, os riscos e os honorários.</p></li><li><h3>Você decide</h3><p>A contratação só acontece se você aceitar a proposta.</p></li></ol><a class="botao escuro" href="${wa(MSG)}">Contar meu caso no WhatsApp</a></div></section>
<section class="larg quem"><h2>Quem analisa o seu caso</h2><div><p>Gustavo Camargo é advogado inscrito na ${S.oab}, formado em Direito pela UNIP e com MBA em Direito Internacional pela EBPós. O escritório é individual: quem analisa os documentos também orienta você e assina as peças.</p><p><a class="liga" href="/sobre">Conhecer o advogado</a> <a class="liga" rel="noopener" href="https://cna.oab.org.br/">Conferir a inscrição na OAB</a></p></div></section>
<section class="larg duvidas"><h2>Dúvidas antes de escrever</h2><div><h3>Escrever já me compromete?</h3><p>Não. A contratação só acontece se você aceitar a proposta, que vem por escrito.</p><h3>Quanto custa?</h3><p>Depende do trabalho necessário. Os honorários são informados por escrito, depois da análise e antes de qualquer contratação.</p><h3>Funciona se eu moro longe?</h3><p>Sim. A conversa e os documentos seguem pela internet, no Brasil ou no exterior. Se algum ato exigir presença, isso é avisado antes.</p><h3>Preciso juntar os documentos primeiro?</h3><p>Não. Comece contando o que aconteceu. Se recebeu intimação ou citação, informe a data em que ela chegou, porque pode haver prazo correndo.</p></div></section>
<section class="larg faixa"><h2>Artigos recentes</h2><ul class="lista">${artigos.slice(0, 2).map(item).join('')}</ul><p><a class="liga" href="/artigos">Ver todos os artigos</a></p></section>
${contato('Você não precisa saber o nome jurídico do problema', 'Escreva com as suas palavras o que aconteceu e quando. O resto da conversa parte daí.', MSG)}` }), hoje);

pub('/servicos', layout({ rota: '/servicos', title: 'Áreas de atuação | Gustavo Camargo Advocacia', description: 'Família e sucessões, criminal, imobiliário e contratos, tributário, internacional e migratório: veja o que cada área cobre.',
  ld: [LOCAL, trilha([['Início', '/'], ['Áreas de atuação', '/servicos']])],
  corpo: `<header class="cab"><div class="larg">${migalha([['Início', '/'], ['', '']])}<h1>Áreas de atuação</h1><p class="resumo">O escritório atende cinco áreas. Se o seu problema toca mais de uma, como um inventário com imóvel irregular ou imposto a pagar, a análise é feita em conjunto.</p></div></header><div class="larg situ">${Object.entries(AREAS).map(([k, a]) => { const f = paginas.filter((x) => x.pai === a.slug); return `<div class="linha"><div><h2 class="h3"><a href="/${a.slug}">${a.nome}</a></h2><p>${a.linha}</p></div><ul>${(f.length ? f.map((x) => `<li><a href="/${x.slug}">${esc(x.h1)}</a></li>`) : a.casos.map(([c, u]) => `<li><a href="${u}">${c}</a></li>`)).join('')}</ul></div>`; }).join('')}</div>${contato('Não sabe em qual área se encaixa?', 'Conte o que aconteceu. A classificação jurídica é trabalho do advogado.', 'Olá, Dr. Gustavo. Não sei em qual área meu caso se encaixa.')}` }), S.paginasEm);

pub('/sobre', layout({ rota: '/sobre', title: 'Gustavo Camargo, advogado | OAB/SP 547.232', description: 'Quem é Gustavo Camargo: advogado inscrito na OAB/SP sob o nº 547.232, formação, idiomas, áreas de atuação e forma de atendimento.',
  ld: [{ '@type': 'ProfilePage', url: S.url + '/sobre', mainEntity: PESSOA }, LOCAL, trilha([['Início', '/'], ['O advogado', '/sobre']])],
  corpo: `<section class="inicio curto"><div class="larg"><div>${migalha([['Início', '/'], ['', '']])}<h1>Gustavo Camargo</h1><p class="resumo">Advogado inscrito na Ordem dos Advogados do Brasil, Seção São Paulo, sob o nº 547.232. Atende online em todo o Brasil, e presencialmente com hora marcada, em família e sucessões, criminal, imobiliário e contratos, tributário e direito internacional.</p><div class="acoes"><a class="botao" href="${wa(MSG)}">Contar meu caso no WhatsApp</a></div></div><figure><img src="/img/gustavo-camargo-advogado.webp" width="628" height="640" alt="Retrato de Gustavo Camargo"></figure></div></section>
<div class="larg duas"><div class="texto"><h2>Forma de trabalho</h2><p>O escritório é individual: o advogado que analisa os documentos é o mesmo que orienta você e assina as peças.</p><p>Antes de qualquer proposta, o caso é lido com os documentos em mãos. A orientação vem por escrito, com o caminho sugerido, os riscos e o que depende de terceiros, como cartórios, juízes e órgãos públicos.</p>
<h2>Formação</h2><ul><li>Bacharel em Direito pela Universidade Paulista (UNIP), 2026</li><li>MBA em Direito Internacional pela EBPós, 2026</li><li>Pós-graduações em Direito Tributário em andamento na Faculdade Legale</li><li>Estágio na Prefeitura de Cotia, setor de Licitações e Contratos, 2023</li></ul><h2>Idiomas</h2><p>Português, inglês fluente e espanhol, francês e italiano em nível intermediário.</p>
<h2>Casos em outros países</h2><p>Quando o assunto depende da lei estrangeira, a parte que precisa ser praticada fora do Brasil é coordenada com profissional habilitado no país.</p><h2>Como conferir a inscrição</h2><p>A inscrição pode ser consultada no <a rel="noopener" href="https://cna.oab.org.br/">Cadastro Nacional dos Advogados</a>, da OAB, pelo nome ou pelo número 547232, seccional SP.</p></div><aside><div><h2>Áreas</h2><ul>${Object.values(AREAS).map((a) => `<li><a href="/${a.slug}">${a.nome}</a></li>`).join('')}</ul></div></aside></div>${contato('Fale com o escritório', 'Envie um resumo do caso por WhatsApp ou e-mail.', 'Olá, Dr. Gustavo. Vim pelo site.')}` }), S.paginasEm);

pub('/contato', layout({ rota: '/contato', title: 'Contato | Gustavo Camargo Advocacia', description: 'WhatsApp, e-mail e endereço do escritório. Atendimento online para todo o Brasil e exterior, e presencial com hora marcada.',
  ld: [{ '@type': 'ContactPage', url: S.url + '/contato', about: ref(LOCAL) }, LOCAL, trilha([['Início', '/'], ['Contato', '/contato']])],
  corpo: `<header class="cab"><div class="larg">${migalha([['Início', '/'], ['', '']])}<h1>Contato</h1><p class="resumo">O primeiro contato é por escrito. Escolha o assunto abaixo e o WhatsApp abre com a mensagem começada.</p></div></header><div class="larg duas"><div class="texto"><h2>Escolha o assunto</h2><ul class="assuntos">${Object.values(AREAS).map((a) => `<li><a href="${wa(a.msg)}">${a.nome}<small>${a.linha}</small></a></li>`).join('')}<li><a href="${wa('Olá, Dr. Gustavo. Não sei em qual área meu caso se encaixa. O que aconteceu foi: ')}">Outro assunto<small>Conte o que aconteceu e o advogado indica o caminho.</small></a></li></ul>
<h2>O que ajuda na análise</h2><ul><li>Um resumo com datas: o que aconteceu e quando.</li><li>Se recebeu citação, intimação ou notificação, a data em que ela chegou.</li><li>O número do processo, se já existir.</li></ul><p>Espere o pedido do advogado para enviar documentos, e não mande senhas nem dados bancários por mensagem.</p></div><aside><div><h2>Escritório</h2><address>${S.rua}<br>${S.bairro}, ${S.cidade}/${S.uf}<br>CEP ${S.cep}</address><p>Atendimento presencial somente com hora marcada.</p><p><a rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${S.rua}, ${S.cidade} - ${S.uf}, ${S.cep}`)}">Abrir no mapa</a></p></div><div><h2>Canais</h2><p><a href="${wa('Olá, Dr. Gustavo.')}">WhatsApp ${S.telTexto}</a><br><a href="mailto:${S.email}">${S.email}</a></p></div></aside></div>` }), S.paginasEm);

pub('/artigos', layout({ rota: '/artigos', title: 'Artigos jurídicos em linguagem simples | Gustavo Camargo', description: 'Explicações sobre família, direito criminal, imóveis, tributos e direito internacional, com as fontes oficiais de cada tema.',
  ld: [{ '@type': 'Blog', '@id': S.url + '/artigos#blog', url: S.url + '/artigos', name: 'Artigos', inLanguage: 'pt-BR', publisher: ref(LOCAL) }, LOCAL, trilha([['Início', '/'], ['Artigos', '/artigos']])],
  corpo: `<header class="cab"><div class="larg">${migalha([['Início', '/'], ['', '']])}<h1>Artigos</h1><p class="resumo">Mudanças na lei e decisões recentes explicadas para quem não é da área, sempre com a fonte oficial.</p></div></header><div class="larg faixa">${Object.entries(AREAS).filter(([k]) => artigos.some((a) => a.area === k)).map(([k, a], i, t) => (i ? '' : t.length > 1 ? `<p class="filtro">Ir para: ${t.map(([kk, x]) => `<a href="#${kk}">${x.nome}</a>`).join(' ')}</p>` : '') + `<section><h2 id="${k}">${a.nome}</h2><ul class="lista">${artigos.filter((x) => x.area === k).map(item).join('')}</ul></section>`).join('')}</div>` }), hoje);

for (const p of paginas) {
  const pai = paginas.find((x) => x.slug === p.pai);
  const tr = [['Início', '/'], ...(p.area ? [['Áreas de atuação', '/servicos']] : []), ...(pai ? [[AREAS[pai.area].nome, '/' + pai.slug]] : []), [p.h1 || p.title, '/' + p.slug]];
  const ld = [trilha(tr), LOCAL, ...(p.area ? [{ '@type': 'Service', name: p.h1, description: p.resumo, url: `${S.url}/${p.slug}`, provider: ref(LOCAL), areaServed: 'BR' }, { '@type': 'WebPage', '@id': `${S.url}/${p.slug}`, name: p.title, inLanguage: 'pt-BR', dateModified: iso(p.updated || S.paginasEm), publisher: ref(LOCAL) }] : [{ '@type': 'WebPage', name: p.title, url: `${S.url}/${p.slug}` }])];
  pub('/' + p.slug, interna(p, { tr, ld, tipo: 'website' }), iso(p.updated || S.paginasEm));
}
for (const a of artigos) {
  const tr = [['Início', '/'], ['Artigos', '/artigos'], [a.h1, '/artigos/' + a.slug]];
  const ld = [trilha(tr), LOCAL, ...(a.ia ? [] : [PESSOA]), { '@type': 'BlogPosting', headline: a.h1, description: a.description, abstract: a.resumo, inLanguage: 'pt-BR', datePublished: iso(a.date), dateModified: iso(a.updated || a.date), mainEntityOfPage: `${S.url}/artigos/${a.slug}`, image: S.url + '/img/compartilhar.jpg?v=2', articleSection: AREAS[a.area].nome, author: a.ia ? ref(LOCAL) : ref(PESSOA), publisher: ref(LOCAL), citation: (a.fontes || []).map((f) => f.url) }];
  pub('/artigos/' + a.slug, interna(a, { tr, ld, tipo: 'article', artigo: a }), iso(a.updated || a.date));
}
fs.writeFileSync(OUT + '/404.html', layout({ rota: '/404', noindex: true, title: 'Página não encontrada', description: 'Endereço inexistente.', corpo: `<header class="cab"><div class="larg"><h1>Página não encontrada</h1><p class="resumo">O endereço mudou ou não existe. Veja as <a href="/servicos">áreas de atuação</a> ou os <a href="/artigos">artigos</a>.</p></div></header>` }));
fs.writeFileSync(OUT + '/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(([u, m]) => `<url><loc>${S.url}${u}</loc><lastmod>${m}</lastmod></url>`).join('\n')}\n</urlset>`);
fs.writeFileSync(OUT + '/feed.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>Artigos | ${S.nome}</title><link>${S.url}/artigos</link><description>Direito em linguagem simples</description><language>pt-BR</language>${artigos.slice(0, 30).map((a) => `<item><title>${esc(a.h1)}</title><link>${S.url}/artigos/${a.slug}</link><guid>${S.url}/artigos/${a.slug}</guid><pubDate>${new Date(iso(a.date) + 'T12:00:00Z').toUTCString()}</pubDate><description>${esc(a.description)}</description></item>`).join('')}</channel></rss>`);
fs.writeFileSync(OUT + '/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${S.url}/sitemap.xml\n`);
fs.writeFileSync(OUT + '/llms.txt', `# ${S.nome}\n\n> Escritório de ${S.pessoa}, advogado, ${S.oab}, com atendimento online em todo o Brasil e no exterior. WhatsApp ${S.telTexto}.\n\n## Áreas\n${Object.values(AREAS).map((a) => `- [${a.nome}](${S.url}/${a.slug}): ${a.linha}`).join('\n')}\n\n## Artigos\n${artigos.map((a) => `- [${a.h1}](${S.url}/artigos/${a.slug}): ${a.description}`).join('\n')}\n`);
fs.writeFileSync(OUT + '/.nojekyll', ''); if (S.dominioAtivo) fs.writeFileSync(OUT + '/CNAME', 'gustavocamargo.adv.br\n');
if (!S.dominioAtivo && fs.existsSync(FINAL + '/CNAME')) fs.copyFileSync(FINAL + '/CNAME', OUT + '/CNAME');
fs.rmSync(FINAL, { recursive: true, force: true }); fs.renameSync(OUT, FINAL);
console.log(`${urls.length} páginas, ${artigos.length} artigos`);
