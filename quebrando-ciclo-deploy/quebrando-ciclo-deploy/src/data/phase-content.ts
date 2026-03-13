// Quebrando Ciclo - Conteúdo das Fases
// Mentalidade, Exercícios e Transformação

export interface PhaseLesson {
  id: string;
  phase: number;
  order: number;
  title: string;
  content: string;
  highlight?: string;
  exercise?: {
    title: string;
    description: string;
    type: 'reflection' | 'action' | 'journaling';
  };
  xpReward: number;
}

export const phaseLessons: PhaseLesson[] = [
  // ============================================
  // FASE 1: MENTALIDADE
  // ============================================
  {
    id: 'phase1-1',
    phase: 1,
    order: 1,
    title: 'Por que você está aqui?',
    content: `Vamos começar do começo. Antes de qualquer plano alimentar ou estratégia, precisamos entender o que te trouxe até aqui.

Muitas pessoas começam uma "dieta" por motivos externos:
- "Quero emagrecer para o verão"
- "Meu médico disse que preciso"
- "Quero caber naquele vestido"

Mas a transformação real acontece quando você olha para dentro.

**Você não está aqui por acaso.** 

Existe algo mais profundo te movendo. Talvez seja:
- Cansaço de se sentir cansada
- A vontade de brincar com seus filhos sem ofegar
- O desejo de se olhar no espelho e sorrir
- A necessidade de cuidar de si mesma

Hoje, vamos descobrir o SEU "porquê".`,
    highlight: '💡 O primeiro passo para mudar é entender por que você quer mudar.',
    exercise: {
      title: 'Descubra seu Porquê',
      description: 'Escreva 3 motivos profundos pelos quais você quer essa transformação. Não vale citar números na balança - foque em sentimentos e experiências.',
      type: 'journaling',
    },
    xpReward: 15,
  },
  {
    id: 'phase1-2',
    phase: 1,
    order: 2,
    title: 'Crenças Limitantes: O que te segura?',
    content: `Você já se pegou pensando:

- "Eu não consigo emagrecer"
- "Sempre entro em um ciclo repetitivo de ganhar e perder peso"
- "Não tenho força de vontade"
- "É genético, minha família toda é assim"

Esses são exemplos de **crenças limitantes** - pensamentos que parecem verdades absolutas, mas na verdade são apenas histórias que contamos a nós mesmas.

O problema é que essas crenças se tornam profecias auto-realizáveis. Se você acredita que não consegue, nem tenta de verdade. E quando falha, confirma a crença.

**Mas aqui está a boa notícia:** crenças são apenas pensamentos repetidos. E pensamentos podem ser mudados.`,
    highlight: '🔓 Você não é suas crenças. Você é quem escolhe o que acreditar.',
    exercise: {
      title: 'Identificando Crenças Limitantes',
      description: 'Liste 5 frases negativas que você costuma dizer sobre seu corpo, seu peso ou sua relação com comida. Depois, reescreva cada uma de forma positiva e empoderadora.',
      type: 'reflection',
    },
    xpReward: 15,
  },
  {
    id: 'phase1-3',
    phase: 1,
    order: 3,
    title: 'O Ciclo da Vergonha',
    content: `Você conhece esse padrão?

1. Come algo que "não deveria"
2. Sente culpa e vergonha
3. Promete que amanhã vai ser diferente
4. Se restringe excessivamente
5. Fica com vontade intensa
6. Come de novo
7. Volta ao passo 2

Isso é o **ciclo da vergonha** - um padrão que mantém você presa.

A verdade que ninguém te conta: **a restrição leva ao excesso**. Quanto mais você proíbe, mais seu cérebro quer.

A solução não é comer menos. É comer com consciência.`,
    highlight: '🔄 Quebrar o ciclo significa parar de lutar contra você mesma.',
    exercise: {
      title: 'Mapeando seu Ciclo',
      description: 'Pense na última vez que você "escapou da dieta". O que aconteceu antes? Qual emoção você estava sentindo? Identifique os gatilhos emocionais.',
      type: 'reflection',
    },
    xpReward: 15,
  },
  {
    id: 'phase1-4',
    phase: 1,
    order: 4,
    title: 'Reeducação Alimentar: O que realmente é?',
    content: `Vamos esclarecer uma coisa importante:

**Dieta** é:
- Temporária
- Restritiva
- Baseada em regras externas
- Focada em "não pode"
- Insustentável

**Reeducação Alimentar** é:
- Para a vida toda
- Inclusiva
- Baseada no seu corpo
- Focada em **escolhas conscientes**
- Sustentável

A diferença parece sutil, mas muda tudo.

Quando você para de ver alimentos como "permitidos" e "proibidos", algo mágico acontece: a compulsão diminui. O seu corpo começa a confiar que você vai alimentá-lo bem.

**Confiança. Essa é a palavra-chave.**`,
    highlight: '✨ Você não está de dieta. Você está aprendendo a fazer escolhas conscientes.',
    exercise: {
      title: 'Alimentos Neutros',
      description: 'Faça uma lista de alimentos que você considera "proibidos". Ao lado de cada um, escreva por que você acha que não pode comer. São razões racionais ou medos?',
      type: 'journaling',
    },
    xpReward: 15,
  },
  {
    id: 'phase1-5',
    phase: 1,
    order: 5,
    title: 'Sua Nova Identidade',
    content: `Quem você quer se tornar?

Não a versão "magra" de você. A versão **saudável, feliz e em paz com a comida**.

Pense nela:
- Como ela se alimenta?
- Como ela se relaciona com seu corpo?
- Como ela lida com emoções difíceis?
- Como ela celebra suas vitórias?
- Como ela se perdoa quando erra?

Essa pessoa já existe dentro de você. Ela só precisa de espaço para crescer.

A transformação não é criar uma pessoa nova. É descobrir quem você sempre foi por baixo das camadas de dietas, culpa e vergonha.`,
    highlight: '🌱 A borboleta não se torna uma borboleta. Ela sempre foi, dentro do casulo.',
    exercise: {
      title: 'Carta para sua Futura Eu',
      description: 'Escreva uma carta para você mesma daqui a 6 meses. Descreva como você se sente, o que mudou, como você se alimenta, como você se vê no espelho.',
      type: 'journaling',
    },
    xpReward: 20,
  },

  // ============================================
  // FASE 2: HIDRATAÇÃO
  // ============================================
  {
    id: 'phase2-1',
    phase: 2,
    order: 1,
    title: 'A Importância da Água',
    content: `Seu corpo é feito de aproximadamente **60% de água**. Cada célula, cada órgão, cada processo depende dela.

A água:
- Regula a temperatura corporal
- Transporta nutrientes
- Elimina toxinas
- Mantém a pele saudável
- Auxilia na digestão
- Melhora a concentração

E aqui está algo interessante: **muitas vezes confundimos sede com fome**.

Quando você sente vontade de comer, mesmo sem estar com fome real, pode ser que seu corpo esteja pedindo água.`,
    highlight: '💧 Beber água é o ato de autocuidado mais simples e poderoso.',
    exercise: {
      title: 'Teste da Água',
      description: 'Nas próximas 24 horas, toda vez que sentir vontade de comer fora do horário das refeições, beba um copo de água primeiro. Espere 15 minutos. A fome persistiu?',
      type: 'action',
    },
    xpReward: 10,
  },
  {
    id: 'phase2-2',
    phase: 2,
    order: 2,
    title: 'Quanto Beber?',
    content: `A quantidade ideal de água varia de pessoa para pessoa, mas uma boa regra geral é:

**Seu peso (kg) × 35ml = Meta diária de água**

Por exemplo:
- 60kg × 35ml = 2.100ml (aproximadamente 8-9 copos)
- 70kg × 35ml = 2.450ml (aproximadamente 10 copos)
- 80kg × 35ml = 2.800ml (aproximadamente 11-12 copos)

**Dicas práticas:**
- Comece o dia com 1 copo de água em jejum
- Tenha sempre uma garrafa por perto
- Beba antes das refeições (ajuda na saciedade)
- Se não gosta de água pura, adicione rodelas de limão, pepino ou folhas de hortelã`,
    highlight: '📊 O app já calculou sua meta de água com base no seu peso!',
    exercise: {
      title: 'Garrafa do Dia',
      description: 'Escolha uma garrafa bonita que te dê prazer em usar. Mantenha-a sempre visível e cheia. Hoje, foque em atingir sua meta.',
      type: 'action',
    },
    xpReward: 10,
  },
  {
    id: 'phase2-3',
    phase: 2,
    order: 3,
    title: 'Sinais de Desidratação',
    content: `Muitas pessoas vivem levemente desidratadas sem perceber. Fique atenta a esses sinais:

**Sinais leves:**
- Boca seca
- Dor de cabeça leve
- Fadiga
- Urina amarela escura
- Pele seca

**Sinais moderados:**
- Tontura
- Confusão mental
- Cãibras
- Batimentos cardíacos acelerados

Se você reconhece esses sintomas, pode ser que não esteja bebendo o suficiente.

A boa notícia: seu corpo responde rapidamente quando você começa a se hidratar melhor. Em poucos dias, você sentirá mais energia, pele mais bonita e até menos "fome" fora de hora.`,
    highlight: '⚡ A desidratação crônica é mais comum do que você imagina.',
    exercise: {
      title: 'Diário de Hidratação',
      description: 'Durante 3 dias, anote como você se sente pela manhã, tarde e noite. Compare os dias em que bebeu mais água com os dias em que bebeu menos.',
      type: 'journaling',
    },
    xpReward: 15,
  },
];

// Funções auxiliares
export const getLessonsByPhase = (phase: number): PhaseLesson[] => {
  return phaseLessons.filter(l => l.phase === phase).sort((a, b) => a.order - b.order);
};

export const getLessonById = (id: string): PhaseLesson | undefined => {
  return phaseLessons.find(l => l.id === id);
};

export const getTotalLessonsByPhase = (phase: number): number => {
  return phaseLessons.filter(l => l.phase === phase).length;
};

// ============================================
// FASE 3: PLANO ALIMENTAR
// ============================================
export const phase3Lessons: PhaseLesson[] = [
  {
    id: 'phase3-1',
    phase: 3,
    order: 1,
    title: 'Entendendo seu Plano',
    content: `Seu plano alimentar de 1500kcal foi elaborado para fornecer todos os nutrientes que você precisa de forma equilibrada.

**Estrutura do dia:**
- 5 refeições distribuídas
- Intervalos de 3 horas entre refeições
- Combinação de proteínas, carboidratos e gorduras saudáveis

**Por que 1500kcal?**
Esta quantidade é ideal para perda de peso saudável, fornecendo energia suficiente para suas atividades diárias enquanto cria um déficit calórico moderado.

**Importante:** Este plano não é uma dieta restritiva. É uma reeducação alimentar que você pode seguir pelo resto da vida.`,
    highlight: '🎯 O foco não é comer menos, e sim comer melhor.',
    xpReward: 10,
  },
  {
    id: 'phase3-2',
    phase: 3,
    order: 2,
    title: 'Substituições Inteligentes',
    content: `Não gosta de algum alimento? Sem problemas! O plano inclui opções de substituição.

**Como usar as substituições:**
1. Identifique o alimento que não quer consumir
2. Verifique a lista de substituições
3. Escolha uma opção equivalente
4. Mantenha a mesma porção indicada

**Dica importante:** As substituições mantêm o valor nutricional similar, então você não precisa se preocupar em desbalancear o plano.`,
    highlight: '🔄 Flexibilidade é a chave para a sustentabilidade.',
    exercise: {
      title: 'Suas Preferências',
      description: 'Liste 3 alimentos do plano que você não come normalmente e pense em substituições possíveis.',
      type: 'journaling',
    },
    xpReward: 15,
  },
  {
    id: 'phase3-3',
    phase: 3,
    order: 3,
    title: 'Preparação e Planejamento',
    content: `O sucesso na reeducação alimentar começa com preparação.

**Dicas práticas:**
- Faça uma lista de compras semanal
- Prepare alguns alimentos com antecedência
- Tenha sempre opções saudáveis disponíveis
- Evite comprar alimentos processados

**O que evitar:**
- Açúcares e doces
- Refrigerantes comuns
- Alimentos ultraprocessados
- Frituras

**O que incluir sempre:**
- Vegetais e folhas
- Proteínas magras
- Frutas (com moderação)
- Água!`,
    highlight: '📝 Quem falha em planejar, planeja falhar.',
    exercise: {
      title: 'Lista de Compras',
      description: 'Crie sua lista de compras para os próximos 3 dias baseada no plano alimentar.',
      type: 'action',
    },
    xpReward: 15,
  },
];

// ============================================
// FASE 4: RECEITAS
// ============================================
export const phase4Lessons: PhaseLesson[] = [
  {
    id: 'phase4-1',
    phase: 4,
    order: 1,
    title: 'Cozinhando com Propósito',
    content: `Cozinhar em casa é uma das formas mais poderosas de controlar sua alimentação.

**Benefícios de cozinhar:**
- Você escolhe os ingredientes
- Controla as porções
- Evita aditivos e conservantes
- Economiza dinheiro
- É uma forma de autocuidado

**Não sabe cozinhar?**
Não tem problema! As receitas do app são simples e práticas. Comece pelas mais fáceis e vá evoluindo.`,
    highlight: '👩‍🍳 Cozinhar é um ato de amor próprio.',
    xpReward: 10,
  },
  {
    id: 'phase4-2',
    phase: 4,
    order: 2,
    title: 'Explorando Novos Sabores',
    content: `O app possui 30 receitas organizadas por categorias. Explore!

**Categorias disponíveis:**
- 🍳 Café da Manhã Salgado
- 🥞 Café da Manhã Doce  
- 🍽️ Pratos Principais
- 🍰 Lanches Doces
- 🥪 Lanches Salgados
- 🥗 Vegetarianas
- 🥩 Proteínas Magras
- 🥣 Sopas

**Desafio:** Experimente pelo menos uma receita nova por semana. Isso vai expandir seu repertório culinário e tornar a reeducação mais interessante!`,
    highlight: '🍽️ Variedade torna a alimentação saudável mais prazerosa.',
    exercise: {
      title: 'Receita da Semana',
      description: 'Escolha uma receita que você nunca fez e coloque na sua lista para preparar esta semana.',
      type: 'action',
    },
    xpReward: 15,
  },
];

// ============================================
// FASE 5: SUCOS DETOX
// ============================================
export const phase5Lessons: PhaseLesson[] = [
  {
    id: 'phase5-1',
    phase: 5,
    order: 1,
    title: 'O Poder dos Sucos Naturais',
    content: `Os sucos detox são aliados poderosos na sua jornada de transformação.

**Benefícios:**
- Hidratação extra
- Vitaminas e minerais concentrados
- Auxílio na digestão
- Energia natural
- Pele mais bonita

**Quando consumir:**
- Pela manhã, em jejum
- Como lanche intermediário
- Após atividade física
- Quando sentir vontade de doces`,
    highlight: '🥤 Suco natural é um "multivitamínico" delicioso!',
    xpReward: 10,
  },
  {
    id: 'phase5-2',
    phase: 5,
    order: 2,
    title: 'Preparando seus Sucos',
    content: `O app possui 10 receitas de sucos detox deliciosos.

**Dicas de preparo:**
- Use ingredientes frescos
- Lave bem todos os vegetais
- Adicione gelo para refrescar
- Consuma imediatamente após preparar
- Varie as receitas para não enjoar

**Ingredientes poderosos:**
- 🥬 Couve e espinafre (detox)
- 🍋 Limão (vitamina C)
- 🫚 Gengibre (anti-inflamatório)
- 🥒 Pepino (hidratação)
- 🥕 Cenoura (antioxidantes)`,
    highlight: '💧 Cada suco é uma dose extra de saúde!',
    exercise: {
      title: 'Suco do Dia',
      description: 'Escolha um suco do app para preparar hoje. Depois, anote como você se sentiu ao consumi-lo.',
      type: 'action',
    },
    xpReward: 15,
  },
];

// Adicionar as novas lições ao array principal
phaseLessons.push(...phase3Lessons, ...phase4Lessons, ...phase5Lessons);
