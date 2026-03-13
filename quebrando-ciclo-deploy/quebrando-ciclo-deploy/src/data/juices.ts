// Quebrando Ciclo - Sucos Detox (do eBook original)
// 10 receitas extraídas do eBook da Nutricionista Natalia Cavalcante

export interface Juice {
  id: string;
  name: string;
  description: string;
  benefits: string[];
  ingredients: string[];
  instructions: string[];
  prepTime?: number;
  tags: string[];
}

export const juices: Juice[] = [
  {
    id: 'juice-1',
    name: 'Suco Verde Revigorante',
    description: 'O espinafre é rico em antioxidantes, vitaminas e minerais. A maçã verde contribui com fibras e doçura natural.',
    benefits: [
      'O espinafre é rico em antioxidantes, vitaminas e minerais',
      'A maçã verde contribui com fibras e doçura natural',
      'O pepino é hidratante e baixo em calorias',
      'O gengibre é anti-inflamatório e estimula o metabolismo',
      'O limão fornece vitamina C e ajuda na digestão',
    ],
    ingredients: [
      '2 xícaras de espinafre',
      '1 maçã verde',
      '1/2 pepino',
      '2 cm de gengibre',
      'Suco de 1 limão',
      '1/2 a 1 xícara de água (ajuste a consistência desejada)',
    ],
    instructions: [
      'Lave bem todos os ingredientes.',
      'Corte a maçã e o pepino em pedaços.',
      'Descasque o gengibre.',
      'Bata tudo no liquidificador.',
      'Coe se preferir uma textura mais lisa.',
      'Sirva com gelo.',
    ],
    prepTime: 5,
    tags: ['verde', 'detox', 'energia'],
  },
  {
    id: 'juice-2',
    name: 'Suco Refrescante de Melancia',
    description: 'A melancia é rica em água, vitaminas e antioxidantes. Perfeito para dias quentes!',
    benefits: [
      'A melancia é rica em água, vitaminas e antioxidantes',
      'O pepino é hidratante e ajuda na eliminação de toxinas',
      'A hortelã proporciona frescor e ajuda na digestão',
    ],
    ingredients: [
      '2 xícaras de melancia sem sementes',
      '1/2 pepino',
      'Algumas folhas de hortelã',
    ],
    instructions: [
      'Retire as sementes da melancia.',
      'Corte em cubos.',
      'Bata tudo no liquidificador.',
      'Não precisa coar.',
      'Sirva bem gelado.',
    ],
    prepTime: 3,
    tags: ['refrescante', 'hidratação', 'verão'],
  },
  {
    id: 'juice-3',
    name: 'Suco de Abacaxi com Gengibre',
    description: 'O abacaxi é rico em bromelina, que auxilia na digestão. Ótimo para após refeições.',
    benefits: [
      'O abacaxi é rico em bromelina, que auxilia na digestão',
      'O gengibre é anti-inflamatório e estimula o metabolismo',
      'A couve é fonte de fibras e vitaminas',
      'O limão fornece vitamina C e ajuda na desintoxicação',
    ],
    ingredients: [
      '2 xícaras de abacaxi',
      '2 cm de gengibre',
      '1 folha de couve',
      'Suco de 1 limão',
    ],
    instructions: [
      'Descasque e pique o abacaxi.',
      'Lave bem a couve.',
      'Descasque o gengibre.',
      'Bata tudo no liquidificador.',
      'Adicione gelo e sirva.',
    ],
    prepTime: 5,
    tags: ['digestão', 'detox', 'metabolismo'],
  },
  {
    id: 'juice-4',
    name: 'Suco de Beterraba e Cenoura',
    description: 'A beterraba é rica em antioxidantes e melhora a saúde da pele.',
    benefits: [
      'A beterraba é rica em antioxidantes e melhora a saúde da pele',
      'As cenouras fornecem vitamina A e antioxidantes',
      'A maçã contribui com fibras e doçura natural',
      'O limão ajuda na digestão e fornece vitamina C',
    ],
    ingredients: [
      '1 beterraba média',
      '2 cenouras',
      '1 maçã',
      'Suco de 1 limão',
    ],
    instructions: [
      'Descasque a beterraba e as cenouras.',
      'Corte tudo em pedaços menores.',
      'Bata no liquidificador com um pouco de água.',
      'Coe e sirva com gelo.',
    ],
    prepTime: 7,
    tags: ['antioxidante', 'pele', 'vitaminas'],
  },
  {
    id: 'juice-5',
    name: 'Suco de Framboesa e Espinafre',
    description: 'As framboesas são ricas em antioxidantes e fibras. Combinação perfeita!',
    benefits: [
      'As framboesas são ricas em antioxidantes e fibras',
      'O espinafre é uma excelente fonte de ferro e vitaminas',
      'O pepino é hidratante e baixo em calorias',
      'O aipo fornece fibras e ajuda na digestão',
    ],
    ingredients: [
      '1 xícara de framboesas (frescas ou congeladas)',
      '2 xícaras de espinafre',
      '1/2 pepino',
      '1 aipo',
    ],
    instructions: [
      'Lave bem os ingredientes.',
      'Corte o pepino e o aipo.',
      'Bata tudo no liquidificador.',
      'Adicione água se necessário.',
      'Sirva gelado.',
    ],
    prepTime: 5,
    tags: ['antioxidante', 'fibras', 'ferro'],
  },
  {
    id: 'juice-6',
    name: 'Suco de Abacate e Espinafre',
    description: 'O abacate fornece gorduras saudáveis e ajuda na saciedade. Rico e cremoso!',
    benefits: [
      'O espinafre é rico em antioxidantes e vitaminas',
      'O abacate fornece gorduras saudáveis e ajuda na saciedade',
      'A maçã verde contribui com fibras e doçura natural',
      'O limão fornece vitamina C e ajuda na digestão',
    ],
    ingredients: [
      '2 xícaras de espinafre',
      '1/2 abacate maduro',
      '1 maçã verde',
      'Suco de 1 limão',
      '1/2 a 1 xícara de água',
    ],
    instructions: [
      'Retire a polpa do abacate.',
      'Lave o espinafre e pique a maçã.',
      'Bata tudo no liquidificador até ficar cremoso.',
      'Ajuste a consistência com água.',
      'Sirva imediatamente.',
    ],
    prepTime: 5,
    tags: ['saciedade', 'cremoso', 'gorduras boas'],
  },
  {
    id: 'juice-7',
    name: 'Suco de Açaí e Morango',
    description: 'O açaí é rico em antioxidantes e ácidos graxos saudáveis. Energia garantida!',
    benefits: [
      'O açaí é rico em antioxidantes e ácidos graxos saudáveis',
      'Os morangos são fonte de vitamina C e fibras',
      'As sementes de chia são ricas em fibras e ômega-3',
      'A água de coco é hidratante e fornece eletrólitos',
    ],
    ingredients: [
      '1/2 xícara de polpa de açaí',
      '1 xícara de morangos',
      '1 colher de sopa de sementes de chia',
      '1 xícara de água de coco',
    ],
    instructions: [
      'Hidrate a chia por 5 minutos.',
      'Bata o açaí com a água de coco.',
      'Adicione os morangos e bata novamente.',
      'Misture a chia hidratada.',
      'Sirva gelado.',
    ],
    prepTime: 8,
    tags: ['energia', 'antioxidante', 'tropical'],
  },
  {
    id: 'juice-8',
    name: 'Suco de Pêssego e Camomila',
    description: 'A camomila promove o relaxamento e melhora o sono. Perfeito para a noite!',
    benefits: [
      'Os pêssegos são ricos em vitaminas A e C',
      'A camomila promove o relaxamento e melhora o sono',
      'O iogurte fornece probióticos para a saúde digestiva',
      'O mel adiciona doçura natural (opcional)',
    ],
    ingredients: [
      '2 pêssegos maduros',
      '1 sachê de chá de camomila (infundido e resfriado)',
      '1/2 xícara de iogurte natural',
      '1 colher de sopa de mel (opcional)',
    ],
    instructions: [
      'Prepare o chá de camomila e deixe esfriar.',
      'Descasque e pique os pêssegos.',
      'Bata tudo no liquidificador.',
      'Adicione mel se desejar.',
      'Sirva gelado.',
    ],
    prepTime: 10,
    tags: ['relaxante', 'sono', 'noite'],
  },
  {
    id: 'juice-9',
    name: 'Suco de Pepino e Limão',
    description: 'O pepino é hidratante e auxilia na eliminação de toxinas. Super refrescante!',
    benefits: [
      'O pepino é hidratante e auxilia na eliminação de toxinas',
      'O limão é rico em vitamina C e ajuda na digestão',
      'A hortelã proporciona frescor e apoia a digestão',
      'A água de coco é uma ótima fonte de hidratação',
    ],
    ingredients: [
      '1 pepino',
      'Suco de 1 limão',
      'Algumas folhas de hortelã',
      '1 xícara de água de coco',
    ],
    instructions: [
      'Descasque o pepino (opcional).',
      'Corte em pedaços.',
      'Bata tudo no liquidificador.',
      'Adicione gelo e sirva.',
    ],
    prepTime: 3,
    tags: ['hidratação', 'detox', 'refrescante'],
  },
  {
    id: 'juice-10',
    name: 'Suco de Melão e Cúrcuma',
    description: 'A cúrcuma é um poderoso anti-inflamatório. Combinação única e deliciosa!',
    benefits: [
      'O melão é rico em vitaminas A e C, além de ser hidratante',
      'A cúrcuma é um poderoso anti-inflamatório',
      'A pimenta-do-reino melhora a absorção da cúrcuma',
      'O limão fornece vitamina C e auxilia na digestão',
    ],
    ingredients: [
      '2 xícaras de melão maduro',
      '1 colher de chá de cúrcuma em pó',
      'Uma pitada de pimenta-do-reino',
      'Suco de 1 limão',
    ],
    instructions: [
      'Retire as sementes do melão.',
      'Corte em cubos.',
      'Bata com a cúrcuma, pimenta e limão.',
      'Sirva bem gelado.',
    ],
    prepTime: 5,
    tags: ['anti-inflamatório', 'vitaminas', 'único'],
  },
];

// Dica da Nutri
export const juiceTip = {
  title: 'Dica da Nutri',
  content: 'Sirva os sucos em copos bonitinhos e personalizados, fica muito mais divertido de consumi-los. Acrescente sempre gelo para se refrescar.',
};

// Função para buscar suco por ID
export const getJuiceById = (id: string): Juice | undefined => {
  return juices.find(j => j.id === id);
};

// Total de sucos
export const totalJuices = juices.length;
