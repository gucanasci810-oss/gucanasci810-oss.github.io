export const S = {
  dominioAtivo: false, // passar para true quando o DNS apontar para o GitHub Pages
  medicao: { ga4: '', origem: false }, // ga4: 'G-...' liga o Google Analytics com aviso; origem: true põe a página e a campanha na mensagem do WhatsApp
  paginasEm: '2026-12-28', // mudar quando o texto da home, de Áreas, O advogado ou Contato mudar
  url: 'https://gustavocamargo.adv.br',
  nome: 'Gustavo Camargo Advocacia', pessoa: 'Gustavo Camargo', oab: 'OAB/SP 547.232',
  razao: 'G. Camargo Sociedade Individual de Advocacia',
  tel: '+5511967311111', telTexto: '(11) 96731-1111', email: 'gucanasci@hotmail.com',
  rua: 'Rua Ely, 25, sala 3', bairro: 'Parque São Jorge', cidade: 'Cotia', uf: 'SP', cep: '06708-180',
  redes: ['https://www.instagram.com/gustavo.camargo3/', 'https://br.linkedin.com/in/gustavo-camargo-nascimento'],
};
export const AREAS = {
  familia: { nome: 'Família e Sucessões', slug: 'familia-e-sucessoes', gancho: 'Divórcio, guarda, pensão ou inventário, com ou sem acordo. Você pode escrever mesmo sem ter decidido o que fazer.', linha: 'Divórcio, guarda, pensão, união estável, inventário e testamento.',
    curto: 'família', msg: 'Olá, Dr. Gustavo. Meu assunto é de família.\nO que preciso resolver: \nComo está hoje: ',
    casos: [['Quero me divorciar', '/familia-e-sucessoes#divorcio-em-cartorio-ou-na-justica-qual-e-o-seu-caso'], ['Preciso fazer um inventário', '/familia-e-sucessoes#inventario-em-cartorio-ou-judicial'], ['A pensão ou a convivência com os filhos não está funcionando', '/familia-e-sucessoes#como-funciona-a-guarda-compartilhada']] },
  criminal: { nome: 'Direito Criminal', slug: 'direito-criminal', gancho: 'Prisão, depoimento na delegacia, citação ou medida protetiva. Escreva o que você sabe até agora, mesmo que falte informação.', linha: 'Flagrante, audiência de custódia, inquérito, defesa e recursos.',
    curto: 'um caso criminal', msg: 'Olá, Dr. Gustavo. Preciso de orientação em um caso criminal.\nA pessoa está presa, foi chamada para depor ou recebeu citação? \nCidade: \nAudiência ou prazo marcado: ',
    casos: [['Alguém da família foi preso', '/direito-criminal#o-que-a-familia-deve-fazer-quando-alguem-e-preso'], ['Fui chamado para depor na delegacia', '/direito-criminal#inquerito-policial-quando-o-advogado-deve-entrar'], ['Recebi uma citação em processo criminal', '/direito-criminal#fui-citado-em-uma-acao-penal-qual-e-o-prazo']] },
  imobiliario: { nome: 'Imobiliário e Contratos', slug: 'imobiliario-e-contratos', gancho: 'Compra na planta, obra atrasada, imóvel sem escritura, aluguel ou contrato para assinar. O primeiro passo é ler o que foi assinado.', linha: 'Compra e venda, distrato, usucapião, locação e revisão de contratos.',
    curto: 'imóvel ou contrato', msg: 'Olá, Dr. Gustavo. Tenho uma questão com imóvel ou contrato. O problema é: ',
    casos: [['Comprei na planta e quero desistir', '/imobiliario-e-contratos#distrato-de-imovel-na-planta-quanto-recebo-de-volta'], ['A obra do meu imóvel atrasou', '/imobiliario-e-contratos#a-obra-atrasou-o-que-posso-pedir'], ['Meu imóvel não tem escritura', '/imobiliario-e-contratos#como-regularizar-um-imovel-sem-escritura-ou-registro'], ['Vou assinar um contrato e quero entender os riscos', '/imobiliario-e-contratos#elaboracao-e-revisao-de-contratos']] },
  tributario: { nome: 'Direito Tributário', slug: 'direito-tributario', gancho: 'Execução fiscal, dívida ativa ou imposto sobre herança e imóvel, para pessoas e empresas. Informe a data em que a cobrança chegou.', linha: 'Execução fiscal, dívida ativa, ITCMD, ITBI e orientação a empresas.',
    curto: 'impostos', msg: 'Olá, Dr. Gustavo. Meu assunto é imposto ou cobrança fiscal.\nÉ em meu nome ou da empresa: \nData em que o documento chegou, se houver: \nO que preciso resolver: ',
    casos: [['Eu ou minha empresa recebemos uma execução fiscal', '/direito-tributario#recebi-uma-execucao-fiscal-o-que-fazer'], ['Tenho dívida ativa e quero regularizar', '/direito-tributario#divida-ativa-parcelar-negociar-ou-discutir'], ['Quero conferir o imposto de herança, doação ou imóvel', '/direito-tributario#itcmd-quanto-se-paga-em-heranca-e-doacao']] },
  internacional: { nome: 'Internacional e Migratório', slug: 'direito-internacional', gancho: 'Herança, família, cidadania, visto ou documento que envolve o Brasil e outro país. Diga onde você mora e onde está o problema.', linha: 'Cidadania, vistos, família e herança entre países, sentenças estrangeiras.',
    curto: 'outro país', msg: 'Olá, Dr. Gustavo. Meu assunto envolve outro país.\nOnde moro: \nOutro país envolvido: \nO que preciso resolver: ',
    casos: [['Moro fora e tenho herança ou bens no Brasil', '/sucessoes-e-patrimonio-internacional'], ['Casei ou me divorciei fora do Brasil', '/sentencas-e-atos-estrangeiros'], ['Quero reconhecer uma cidadania europeia', '/cidadania-europeia'], ['Preciso de visto ou autorização de residência', '/vistos-europa']] },
};
export const wa = (t) => `https://wa.me/5511967311111?text=${encodeURIComponent(t)}`;

export const MSG = 'Olá, Dr. Gustavo. Quero explicar a minha situação. O que aconteceu foi: ';
export const ATALHOS = [
  ['Prisão na família', 'Flagrante, audiência de custódia, processo', 'Olá, Dr. Gustavo. Uma pessoa da minha família foi presa.\nNome completo: \nDelegacia ou presídio, se souber: \nCidade: '],
  ['Divórcio e pensão', 'Separação, guarda dos filhos, alimentos', 'Olá, Dr. Gustavo. Quero falar sobre divórcio, guarda ou pensão. A situação hoje é: '],
  ['Herança e inventário', 'No Brasil ou com bens em outro país', 'Olá, Dr. Gustavo. Preciso resolver uma herança.\nQuem faleceu e quando: \nBens que existem: \nOnde moram os herdeiros: '],
  ['Imóvel ou contrato', 'Compra na planta, escritura, aluguel', AREAS.imobiliario.msg],
  ['Dívida de imposto', 'Execução fiscal, dívida ativa, cobrança', AREAS.tributario.msg],
  ['Visto e cidadania', 'Morar fora, documentos, regularização', AREAS.internacional.msg],
];

// rótulo de cada mensagem, usado só na medição
export const ASSUNTO = new Map([...['prisao', 'divorcio', 'inventario', 'imovel', 'imposto', 'internacional'].map((k, i) => [wa(ATALHOS[i][2]), k]), ...Object.entries(AREAS).map(([k, a]) => [wa(a.msg), k])]);
