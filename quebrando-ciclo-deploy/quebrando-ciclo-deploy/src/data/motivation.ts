// Quebrando Ciclo - Frases Motivacionais e Conquistas

export interface MotivationalQuote {
  id: string;
  quote: string;
  author?: string;
  category: 'geral' | 'mentalidade' | 'alimentacao' | 'exercicio' | 'agua';
}

export const motivationalQuotes: MotivationalQuote[] = [
  // Geral
  {
    id: 'quote-1',
    quote: 'Você não está de dieta. Você está quebrando um ciclo.',
    category: 'geral',
  },
  {
    id: 'quote-2',
    quote: 'Cada pequeno passo é um passo em direção à melhor versão de você.',
    category: 'geral',
  },
  {
    id: 'quote-3',
    quote: 'A transformação não é sobre ser perfeita. É sobre ser persistente.',
    category: 'geral',
  },
  {
    id: 'quote-4',
    quote: 'Você merece se sentir bem na sua própria pele.',
    category: 'geral',
  },
  {
    id: 'quote-5',
    quote: 'O progresso, não a perfeição, é o que devemos buscar.',
    author: 'Dalai Lama',
    category: 'geral',
  },
  {
    id: 'quote-6',
    quote: 'Um dia de cada vez. Uma escolha de cada vez. Uma vitória de cada vez.',
    category: 'geral',
  },
  {
    id: 'quote-7',
    quote: 'Você é mais forte do que suas desculpas.',
    category: 'geral',
  },
  {
    id: 'quote-8',
    quote: 'A mudança começa no momento em que você decide que está pronta.',
    category: 'geral',
  },

  // Mentalidade
  {
    id: 'quote-9',
    quote: 'A única pessoa que você está destinada a se tornar é a pessoa que você decide ser.',
    author: 'Ralph Waldo Emerson',
    category: 'mentalidade',
  },
  {
    id: 'quote-10',
    quote: 'Suas crenças não definem você. Suas ações sim.',
    category: 'mentalidade',
  },
  {
    id: 'quote-11',
    quote: 'O primeiro passo para mudar é acreditar que você pode.',
    category: 'mentalidade',
  },
  {
    id: 'quote-12',
    quote: 'Não se trata de quanto você pesa, mas sim de quanto você se valoriza.',
    category: 'mentalidade',
  },
  {
    id: 'quote-13',
    quote: 'A autocompaixão não é fraqueza. É a base de toda transformação duradoura.',
    category: 'mentalidade',
  },
  {
    id: 'quote-14',
    quote: 'Você não falhou. Você apenas descobriu um jeito que não funciona.',
    category: 'mentalidade',
  },

  // Alimentação
  {
    id: 'quote-15',
    quote: 'Coma para nutrir seu corpo, não para enterrar suas emoções.',
    category: 'alimentacao',
  },
  {
    id: 'quote-16',
    quote: 'A comida é combustível, não recompensa. Mas também pode ser prazer.',
    category: 'alimentacao',
  },
  {
    id: 'quote-17',
    quote: 'Uma refeição saudável é um ato de amor próprio.',
    category: 'alimentacao',
  },
  {
    id: 'quote-18',
    quote: 'Não existe alimento proibido, apenas escolhas conscientes.',
    category: 'alimentacao',
  },
  {
    id: 'quote-19',
    quote: 'Coma quando estiver com fome. Pare quando estiver satisfeita.',
    category: 'alimentacao',
  },

  // Exercício
  {
    id: 'quote-20',
    quote: 'O único treino ruim é aquele que não aconteceu.',
    category: 'exercicio',
  },
  {
    id: 'quote-21',
    quote: 'Seu corpo pode fazer quase tudo. É sua mente que você precisa convencer.',
    category: 'exercicio',
  },
  {
    id: 'quote-22',
    quote: 'Movimento é celebração do que seu corpo pode fazer.',
    category: 'exercicio',
  },
  {
    id: 'quote-23',
    quote: 'Não treine para punir. Treine para celebrar.',
    category: 'exercicio',
  },

  // Água
  {
    id: 'quote-24',
    quote: 'Água é o combustível mais simples para seu corpo funcionar melhor.',
    category: 'agua',
  },
  {
    id: 'quote-25',
    quote: 'Hidratação é o autocuidado mais básico e poderoso.',
    category: 'agua',
  },
  {
    id: 'quote-26',
    quote: 'Cada copo de água é uma escolha de cuidar de você.',
    category: 'agua',
  },
];

// Conquistas
export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'mentalidade' | 'hidratacao' | 'alimentacao' | 'receitas' | 'geral';
  requirementType: 'xp' | 'streak' | 'recipes' | 'water' | 'meals' | 'lessons';
  requirementValue: number;
  xpReward: number;
}

export const achievements: Achievement[] = [
  // Geral - XP
  {
    id: 'achievement-1',
    name: 'Primeiros Passos',
    description: 'Ganhou seus primeiros 50 XP',
    icon: '🌱',
    category: 'geral',
    requirementType: 'xp',
    requirementValue: 50,
    xpReward: 20,
  },
  {
    id: 'achievement-2',
    name: 'Na Estrada',
    description: 'Acumulou 200 XP',
    icon: '🚶‍♀️',
    category: 'geral',
    requirementType: 'xp',
    requirementValue: 200,
    xpReward: 30,
  },
  {
    id: 'achievement-3',
    name: 'Imparável',
    description: 'Alcançou 500 XP',
    icon: '🏃‍♀️',
    category: 'geral',
    requirementType: 'xp',
    requirementValue: 500,
    xpReward: 50,
  },
  {
    id: 'achievement-4',
    name: 'Veterana',
    description: 'Acumulou 1000 XP',
    icon: '⭐',
    category: 'geral',
    requirementType: 'xp',
    requirementValue: 1000,
    xpReward: 100,
  },

  // Sequência - Streak
  {
    id: 'achievement-5',
    name: 'Começou Bem',
    description: 'Manteve sequência de 3 dias',
    icon: '🔥',
    category: 'geral',
    requirementType: 'streak',
    requirementValue: 3,
    xpReward: 20,
  },
  {
    id: 'achievement-6',
    name: 'Semana Perfeita',
    description: 'Manteve sequência de 7 dias',
    icon: '✨',
    category: 'geral',
    requirementType: 'streak',
    requirementValue: 7,
    xpReward: 50,
  },
  {
    id: 'achievement-7',
    name: 'Quinze Dias',
    description: 'Manteve sequência de 15 dias',
    icon: '💎',
    category: 'geral',
    requirementType: 'streak',
    requirementValue: 15,
    xpReward: 80,
  },
  {
    id: 'achievement-8',
    name: 'Mês de Transformação',
    description: 'Manteve sequência de 30 dias',
    icon: '🏆',
    category: 'geral',
    requirementType: 'streak',
    requirementValue: 30,
    xpReward: 150,
  },

  // Mentalidade - Lições
  {
    id: 'achievement-9',
    name: 'Mente Aberta',
    description: 'Completou 3 lições de mentalidade',
    icon: '🧠',
    category: 'mentalidade',
    requirementType: 'lessons',
    requirementValue: 3,
    xpReward: 30,
  },
  {
    id: 'achievement-10',
    name: 'Transformação Mental',
    description: 'Completou todas as lições da Fase 1',
    icon: '💭',
    category: 'mentalidade',
    requirementType: 'lessons',
    requirementValue: 5,
    xpReward: 60,
  },

  // Hidratação
  {
    id: 'achievement-11',
    name: 'Primeiro Gole',
    description: 'Bebeu 5 copos de água em um dia',
    icon: '💧',
    category: 'hidratacao',
    requirementType: 'water',
    requirementValue: 5,
    xpReward: 15,
  },
  {
    id: 'achievement-12',
    name: 'Hidratada',
    description: 'Bateu a meta de água diária',
    icon: '🌊',
    category: 'hidratacao',
    requirementType: 'water',
    requirementValue: 8,
    xpReward: 25,
  },
  {
    id: 'achievement-13',
    name: 'Mar Oceano',
    description: 'Bebeu 10 copos de água em um dia',
    icon: '🏊‍♀️',
    category: 'hidratacao',
    requirementType: 'water',
    requirementValue: 10,
    xpReward: 40,
  },

  // Alimentação - Refeições
  {
    id: 'achievement-14',
    name: 'Primeira Refeição',
    description: 'Seguiu o plano em uma refeição',
    icon: '🍽️',
    category: 'alimentacao',
    requirementType: 'meals',
    requirementValue: 1,
    xpReward: 10,
  },
  {
    id: 'achievement-15',
    name: 'Meio Caminho',
    description: 'Seguiu 3 refeições do plano em um dia',
    icon: '🥗',
    category: 'alimentacao',
    requirementType: 'meals',
    requirementValue: 3,
    xpReward: 30,
  },
  {
    id: 'achievement-16',
    name: 'Dia Perfeito',
    description: 'Seguiu todas as refeições do plano',
    icon: '🌟',
    category: 'alimentacao',
    requirementType: 'meals',
    requirementValue: 5,
    xpReward: 50,
  },

  // Receitas
  {
    id: 'achievement-17',
    name: 'Chef Iniciante',
    description: 'Experimentou 3 receitas do app',
    icon: '👩‍🍳',
    category: 'receitas',
    requirementType: 'recipes',
    requirementValue: 3,
    xpReward: 25,
  },
  {
    id: 'achievement-18',
    name: 'Cozinheira Criativa',
    description: 'Experimentou 10 receitas',
    icon: '🍳',
    category: 'receitas',
    requirementType: 'recipes',
    requirementValue: 10,
    xpReward: 50,
  },
  {
    id: 'achievement-19',
    name: 'Mestre da Cozinha',
    description: 'Experimentou 20 receitas',
    icon: '🎖️',
    category: 'receitas',
    requirementType: 'recipes',
    requirementValue: 20,
    xpReward: 100,
  },
];

// Função para frase aleatória
export const getRandomQuote = (category?: string): MotivationalQuote => {
  const filtered = category 
    ? motivationalQuotes.filter(q => q.category === category)
    : motivationalQuotes;
  return filtered[Math.floor(Math.random() * filtered.length)];
};

// Função para frase do dia (usa data fixa para evitar hydration mismatch)
// A frase é baseada no dia do ano, mas calculada de forma determinística
export const getDailyQuote = (): MotivationalQuote => {
  // Usa uma frase fixa para evitar problemas de hidratação
  // Em produção, isso poderia ser atualizado no cliente via useEffect
  return motivationalQuotes[0];
};
