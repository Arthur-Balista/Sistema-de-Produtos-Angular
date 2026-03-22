export interface Produto {
  id: number;
  nome: string;
  descricao: string;
}

export const PRODUTOS: Produto[] = [
  {
    id: 1,
    nome: 'Laranja',
    descricao: 'Rica em vitamina C, fortalece o sistema imunológico, possui fibras que auxiliam na digestão e antioxidantes que combatem o envelhecimento precoce.'
  },
  {
    id: 2,
    nome: 'Maçã',
    descricao: 'Fonte de fibras e antioxidantes, ajuda no funcionamento do intestino, contribui para o controle do colesterol e promove saciedade.'
  },
  {
    id: 3,
    nome: 'Banana',
    descricao: 'Rica em potássio, ajuda na saúde muscular, evita cãibras e fornece energia rápida para o organismo.'
  },
  {
    id: 4,
    nome: 'Abacate',
    descricao: 'Possui gorduras boas, auxilia na saúde do coração, ajuda a reduzir o colesterol ruim e é rico em vitaminas E e K.'
  },
  {
    id: 5,
    nome: 'Morango',
    descricao: 'Rico em antioxidantes e vitamina C, ajuda a fortalecer a imunidade e contribui para a saúde da pele.'
  },
  {
    id: 6,
    nome: 'Brócolis',
    descricao: 'Fonte de fibras, vitaminas C e K, auxilia na digestão, fortalece o sistema imunológico e possui ação antioxidante.'
  },
  {
    id: 7,
    nome: 'Cenoura',
    descricao: 'Rica em vitamina A, importante para a saúde da visão, além de contribuir para a saúde da pele.'
  },
  {
    id: 8,
    nome: 'Tomate',
    descricao: 'Contém licopeno, poderoso antioxidante que ajuda na prevenção de doenças cardiovasculares e alguns tipos de câncer.'
  },
  {
    id: 9,
    nome: 'Ovo',
    descricao: 'Excelente fonte de proteína, vitaminas do complexo B e colina, essencial para o funcionamento do cérebro.'
  },
  {
    id: 10,
    nome: 'Leite',
    descricao: 'Rico em cálcio, importante para ossos e dentes, além de fornecer proteínas e vitaminas essenciais para o organismo.'
  }
];