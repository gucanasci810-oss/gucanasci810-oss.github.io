export const S = {
  dominioAtivo: false, // passar para true quando o DNS apontar para o GitHub Pages
  url: 'https://gustavocamargo.adv.br',
  nome: 'Gustavo Camargo Advocacia', pessoa: 'Gustavo Camargo', oab: 'OAB/SP 547.232',
  razao: 'G. Camargo Sociedade Individual de Advocacia',
  tel: '+5511967311111', telTexto: '(11) 96731-1111', email: 'gucanasci@hotmail.com',
  rua: 'Rua Ely, 25, sala 3', bairro: 'Parque São Jorge', cidade: 'Cotia', uf: 'SP', cep: '06708-180',
  redes: ['https://www.instagram.com/gustavo.camargo3/', 'https://br.linkedin.com/in/gustavo-camargo-nascimento'],
};
export const AREAS = {
  familia: { nome: 'Família e Sucessões', slug: 'familia-e-sucessoes', linha: 'Divórcio, guarda, pensão, união estável, inventário e testamento.',
    curto: 'família', msg: 'Olá, Dr. Gustavo. Meu assunto é de família (divórcio, pensão, guarda ou inventário). A situação hoje é: ',
    casos: ['Quero me divorciar', 'Preciso fazer um inventário', 'A pensão ou a convivência com os filhos não está funcionando'] },
  criminal: { nome: 'Direito Criminal', slug: 'direito-criminal', linha: 'Flagrante, audiência de custódia, inquérito, defesa e recursos.',
    curto: 'um caso criminal', msg: 'Olá, Dr. Gustavo. Preciso de orientação em um caso criminal.\nCidade: \nO que aconteceu: ',
    casos: ['Alguém da família foi preso', 'Fui chamado para depor na delegacia', 'Recebi uma citação em processo criminal'] },
  imobiliario: { nome: 'Imobiliário e Contratos', slug: 'imobiliario-e-contratos', linha: 'Compra e venda, distrato, usucapião, locação e revisão de contratos.',
    curto: 'imóvel ou contrato', msg: 'Olá, Dr. Gustavo. Tenho uma questão com imóvel ou contrato. O problema é: ',
    casos: ['Comprei na planta e quero desistir', 'A obra do meu imóvel atrasou', 'Meu imóvel não tem escritura', 'Vou assinar um contrato e quero entender os riscos'] },
  tributario: { nome: 'Direito Tributário', slug: 'direito-tributario', linha: 'Execução fiscal, dívida ativa, ITCMD, ITBI e orientação a empresas.',
    curto: 'impostos', msg: 'Olá, Dr. Gustavo. Recebi uma cobrança de imposto.\nData em que o documento chegou: \nO que ele diz: ',
    casos: ['Eu ou minha empresa recebemos uma execução fiscal', 'Tenho dívida ativa e quero regularizar', 'Quero conferir o imposto de herança, doação ou imóvel'] },
  internacional: { nome: 'Internacional e Migratório', slug: 'direito-internacional', linha: 'Cidadania, vistos, família e herança entre países, sentenças estrangeiras.',
    curto: 'outro país', msg: 'Olá, Dr. Gustavo. Meu assunto envolve outro país.\nPaís: \nO que preciso resolver: ',
    casos: ['Moro fora e tenho herança ou bens no Brasil', 'Casei ou me divorciei fora do Brasil', 'Quero reconhecer uma cidadania europeia', 'Preciso de visto ou autorização de residência'] },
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
