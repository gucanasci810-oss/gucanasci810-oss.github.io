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
    casos: ['Quero me divorciar e ainda há filhos ou bens para resolver', 'Preciso fazer um inventário', 'A pensão ou a convivência não está funcionando'] },
  criminal: { nome: 'Direito Criminal', slug: 'direito-criminal', linha: 'Flagrante, audiência de custódia, inquérito, defesa e recursos.',
    casos: ['Alguém da família foi preso', 'Fui chamado para depor na delegacia', 'Recebi uma citação em processo criminal'] },
  imobiliario: { nome: 'Imobiliário e Contratos', slug: 'imobiliario-e-contratos', linha: 'Compra e venda, distrato, usucapião, locação e revisão de contratos.',
    casos: ['Comprei na planta e quero desistir ou a obra atrasou', 'Meu imóvel não tem escritura', 'Vou assinar um contrato e quero entender os riscos'] },
  tributario: { nome: 'Direito Tributário', slug: 'direito-tributario', linha: 'Execução fiscal, dívida ativa, ITCMD, ITBI e orientação a empresas.',
    casos: ['Recebi uma cobrança da Fazenda ou uma execução fiscal', 'Tenho dívida ativa e quero regularizar', 'Quero conferir o imposto de herança, doação ou imóvel'] },
  internacional: { nome: 'Internacional e Migratório', slug: 'direito-internacional', linha: 'Cidadania, vistos, família e herança entre países, sentenças estrangeiras.',
    casos: ['Quero reconhecer uma cidadania europeia', 'Casei ou me divorciei fora do Brasil', 'Há herança ou documentos em outro país'] },
};
export const wa = (t) => `https://wa.me/5511967311111?text=${encodeURIComponent(t)}`;
