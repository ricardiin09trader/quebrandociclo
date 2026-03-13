// Quebrando Ciclo - Plano Alimentar 1500kcal (do PDF)
// Conteúdo extraído do PDF original da Nutricionista Natalia Cavalcante

export interface Meal {
  id: string;
  name: string;
  time: string;
  calories: number;
  options: MealOption[];
}

export interface MealOption {
  id: string;
  name: string;
  items: MealItem[];
  substitutions?: Substitution[];
}

export interface MealItem {
  food: string;
  quantity: string;
  notes?: string;
}

export interface Substitution {
  for: string;
  options: SubstitutionOption[];
}

export interface SubstitutionOption {
  food: string;
  quantity: string;
}

// ============================================
// PLANO ALIMENTAR 1500 KCAL
// ============================================

export const mealPlan: Meal[] = [
  {
    id: 'breakfast',
    name: 'Café da Manhã',
    time: '07:00 - 08:00',
    calories: 350,
    options: [
      {
        id: 'bf-1',
        name: 'Opção 1 - Clássico',
        items: [
          { food: 'Pão de forma integral', quantity: '2 fatias (50g)' },
          { food: 'Ovo de galinha', quantity: '2 unidades (100g)' },
          { food: 'Café sem açúcar', quantity: '1 xícara' },
        ],
        substitutions: [
          {
            for: 'Pão de forma integral',
            options: [
              { food: 'Pão francês', quantity: '1 unidade (50g)' },
              { food: 'Goma de tapioca', quantity: '60g' },
              { food: 'Cuscuz de milho cozido com sal', quantity: '100g' },
            ],
          },
          {
            for: 'Ovo de galinha',
            options: [
              { food: 'Queijo minas frescal', quantity: '50g' },
              { food: 'Peito de frango desfiado', quantity: '80g' },
            ],
          },
        ],
      },
      {
        id: 'bf-2',
        name: 'Opção 2 - Proteica',
        items: [
          { food: 'Iogurte zero', quantity: '200g' },
          { food: 'Morango', quantity: '100g' },
          { food: 'Aveia em flocos finos', quantity: '1 colher de chá cheia (12g)' },
          { food: 'Whey Protein', quantity: '1 scoop' },
        ],
        substitutions: [
          {
            for: 'Morango',
            options: [
              { food: 'Maçã', quantity: '100g' },
              { food: 'Melão', quantity: '100g' },
              { food: 'Uva', quantity: '100g' },
              { food: 'Banana', quantity: '1 unidade' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'lunch',
    name: 'Almoço',
    time: '12:00 - 13:00',
    calories: 450,
    options: [
      {
        id: 'ln-1',
        name: 'Opção 1 - Tradicional',
        items: [
          { food: 'Arroz branco', quantity: '80g' },
          { food: 'Feijão cozido', quantity: '80g' },
          { food: 'Peito de frango grelhado', quantity: '120g' },
          { food: 'Salada de legumes cozidos no vapor', quantity: '100g' },
          { food: 'Salada crua', quantity: 'À vontade' },
          { food: 'Melancia', quantity: '250g' },
        ],
        substitutions: [
          {
            for: 'Arroz branco',
            options: [
              { food: 'Batata inglesa', quantity: '150g' },
              { food: 'Arroz integral', quantity: '80g' },
              { food: 'Macarrão', quantity: '80g' },
            ],
          },
          {
            for: 'Melancia',
            options: [
              { food: 'Melão', quantity: '250g' },
              { food: 'Abacaxi', quantity: '100g' },
            ],
          },
          {
            for: 'Feijão carioca',
            options: [
              { food: 'Feijão preto cozido', quantity: '80g' },
              { food: 'Grão de bico cozido', quantity: '50g' },
            ],
          },
          {
            for: 'Peito de frango',
            options: [
              { food: 'Carne patinho', quantity: '120g' },
              { food: 'Filé de peixe grelhado/assado', quantity: '120g' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'snack',
    name: 'Lanche da Tarde',
    time: '15:00 - 16:00',
    calories: 200,
    options: [
      {
        id: 'sn-1',
        name: 'Opção 1 - Cuscuz',
        items: [
          { food: 'Cuscuz de milho cozido com sal', quantity: '80g' },
          { food: 'Ovo de galinha', quantity: '1 unidade (50g)' },
          { food: 'Semente de chia', quantity: '1 colher de chá cheia (6g)' },
        ],
        substitutions: [
          {
            for: 'Cuscuz de milho',
            options: [
              { food: 'Pão de forma integral', quantity: '2 fatias (50g)' },
              { food: 'Pão francês', quantity: '1 unidade (50g)' },
              { food: 'Tapioca', quantity: '1 unidade (50g)' },
            ],
          },
        ],
      },
      {
        id: 'sn-2',
        name: 'Opção 2 - Fruta',
        items: [
          { food: 'Banana', quantity: '1 unidade' },
          { food: 'Aveia', quantity: '30g' },
          { food: 'Canela em pó', quantity: '1 colher café cheia (4g)' },
        ],
      },
    ],
  },
  {
    id: 'dinner',
    name: 'Jantar',
    time: '19:00 - 20:00',
    calories: 400,
    options: [
      {
        id: 'dn-1',
        name: 'Opção 1 - Completo',
        items: [
          { food: 'Arroz branco cozido', quantity: '80g' },
          { food: 'Feijão carioca cozido', quantity: '80g' },
          { food: 'Peito de frango grelhado', quantity: '120g' },
          { food: 'Salada de legumes cozidos no vapor com sal', quantity: '100g' },
          { food: 'Salada crua', quantity: 'À vontade' },
          { food: 'Abacaxi com canela (opcional)', quantity: '2 fatias médias (150g)' },
        ],
        substitutions: [
          {
            for: 'Arroz branco',
            options: [
              { food: 'Batata inglesa', quantity: '150g' },
              { food: 'Macarrão', quantity: '80g' },
              { food: 'Arroz integral', quantity: '80g' },
            ],
          },
          {
            for: 'Peito de frango',
            options: [
              { food: 'Carne patinho', quantity: '120g' },
              { food: 'Filé de peixe grelhado/assado', quantity: '120g' },
            ],
          },
          {
            for: 'Abacaxi',
            options: [
              { food: 'Melancia', quantity: '2 fatias pequenas (200g)' },
              { food: 'Melão', quantity: '3 fatias pequenas (200g)' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'ceia',
    name: 'Ceia',
    time: '21:00 - 22:00',
    calories: 100,
    options: [
      {
        id: 'ce-1',
        name: 'Opção 1 - Leve',
        items: [
          { food: 'Morango', quantity: '100g' },
          { food: 'Leite em pó', quantity: '20g' },
        ],
        substitutions: [
          {
            for: 'Morango',
            options: [
              { food: 'Uva', quantity: '100g' },
              { food: 'Kiwi', quantity: '100g' },
            ],
          },
        ],
      },
    ],
  },
];

// ============================================
// ORIENTAÇÕES NUTRICIONAIS (do PDF)
// ============================================

export const nutritionalGuidelines = {
  title: 'Orientações Nutricionais',
  items: [
    {
      title: 'Intervalo entre refeições',
      description: 'Estabeleça um período de cerca de 3 horas entre uma refeição e outra.'
    },
    {
      title: 'Pesagem dos alimentos',
      description: 'Obtenha uma balança digital para pesar os alimentos. Evitar utilizar medidas caseiras.'
    },
    {
      title: 'Sono regular',
      description: 'Tente ter um sono regular de 7-8 horas ao dia.'
    },
    {
      title: 'Açúcares',
      description: 'Proibido qualquer tipo de açúcares (incluindo balas, doces, sucos de polpa ou naturais e refrigerantes comuns).'
    },
    {
      title: 'Permitido',
      description: 'Café, adoçante (preferência Sucralose), Refrigerante Zero, Suco sem açúcar (Clight), Chás Zero, molhos Zero, gelatina zero.'
    },
  ],
  preparation: {
    title: 'Preparação dos alimentos',
    items: [
      'Evite adicionar óleos nas preparações. Utilize uma frigideira antiaderente.',
      'Caso for adicionar óleo, use uma pequena quantidade de Azeite de Oliva tipo Único e espalhe com papel toalha.',
      'Use sal branco e temperos naturais: alho, cebola, pimentão, tomate, cheiro verde, coentro, cebolinha, orégano, chimichurri, açafrão, curry, lemon pepper, páprica doce ou picante.',
      'Não use temperos artificiais como Arisco, Sazon e outros.',
    ],
  },
  duration: 'A dieta é prescrita com duração de 30 dias, após esse período é necessário modificações no planejamento alimentar.',
};

// ============================================
// DICAS DE ÁGUA (do PDF)
// ============================================

export const waterTips = {
  title: 'Antes de tudo, beba ÁGUA!',
  tips: [
    {
      title: 'Dica 1: Estabeleça sua meta diária!',
      description: 'Entender a quantidade ideal de água que seu corpo necessita é simples. Basta multiplicar seu peso por 35.',
      example: 'Maria tem 60kg, o cálculo será 60 x 35 = 2.100. Logo, Maria deve tomar 2 litros e 100ml de água por dia.',
    },
    {
      title: 'Dica 2: Garrafinha sempre do lado',
      description: 'Ande sempre com uma garrafinha do lado, uma garrafa decorada e bonitinha, assim você não esquece de tomar água!',
    },
  ],
};

// Total calórico
export const totalDailyCalories = mealPlan.reduce((acc, meal) => acc + meal.calories, 0);

// Função para buscar refeição por ID
export const getMealById = (id: string): Meal | undefined => {
  return mealPlan.find(m => m.id === id);
};
