// Quebrando Ciclo - Comer Emocional
// Conteúdo extraído do eBook original

export interface EmotionalLesson {
  id: string;
  order: number;
  title: string;
  content: string;
  highlight?: string;
  hasTable?: boolean;
  tableData?: { emotion: string; response: string }[];
  exercise?: {
    title: string;
    description: string;
    type: 'reflection' | 'action' | 'journaling';
  };
  xpReward: number;
}

export const emotionalLessons: EmotionalLesson[] = [
  {
    id: 'emotional-1',
    order: 1,
    title: 'O que é Comer Emocional?',
    content: `O comer emocional está presente em nossas vidas por um simples motivo: **somos seres humanos!**

Enquanto vivermos, teremos que lidar com nossas emoções e, em algumas ocasiões, a comida estará presente nesse processo.

Comer faz parte das nossas comemorações (aniversários, casamentos, saídas com os amigos) e nos traz sensações boas. Às vezes, comemos também por estarmos tristes e, até certo ponto, isso é **perfeitamente normal**.

A grande questão do comer emocional é quando a **comida se torna a resposta para tudo**: tédio, tristeza, alegria, raiva, ansiedade, e acontece numa frequência alta, quase que diária.`,
    highlight: '🎯 O primeiro passo é reconhecer que comer emocional não é "falta de força de vontade" - é uma resposta aprendida.',
    xpReward: 15,
  },
  {
    id: 'emotional-2',
    order: 2,
    title: 'Identificando suas Emoções',
    content: `Primeiro, se faz necessária a **tomada de consciência** dos sentimentos associados ao comer.

O quadro abaixo pode te ajudar a identificar algumas das emoções ou sentimentos:`,
    highlight: '📝 Reconhecer o padrão é o primeiro passo para mudá-lo.',
    hasTable: true,
    tableData: [
      { emotion: 'Ansiedade', response: 'Usar a comida para acalmar' },
      { emotion: 'Tédio', response: 'Comer para fazer alguma coisa' },
      { emotion: 'Estresse', response: 'Comer para ter alívio' },
      { emotion: 'Suborno', response: '"Acabe a tarefa e você ganha algo"' },
      { emotion: 'Vazio', response: 'Comer por falta de sentido espiritual' },
      { emotion: 'Excitação', response: 'Comer como algo divertido' },
      { emotion: 'Solidão ou falta de amor', response: 'Usar comida como companhia' },
      { emotion: 'Frustração, raiva', response: 'Usar comida como liberação emocional (catarse)' },
      { emotion: 'Perdendo as rédeas', response: 'Comida como válvula de escape do perfeccionismo' },
      { emotion: 'Tristeza', response: 'Usar comida como consolo' },
      { emotion: 'Procrastinação', response: '"Vou fazer depois de comer algo"' },
      { emotion: 'Prêmio', response: '"Eu mereço"' },
    ],
    xpReward: 20,
  },
  {
    id: 'emotional-3',
    order: 3,
    title: 'Exercício de Autoconhecimento',
    content: `Ao final do dia, **registre todos os sentimentos** envolvidos nas diversas situações vivenciadas pela manhã, tarde e noite.

Depois, identifique qual comportamento foi associado a cada sentimento:
- Você foi imediatamente comer?
- Assistiu uma série?
- Fez uma pausa?

**Nos primeiros dias será um exercício difícil**, mas com a prática, passará a ser algo natural e você ficará mais consciente das suas emoções.`,
    highlight: '💡 Supondo que você tenha identificado que recorre frequentemente à comida quando se sente ansioso(a): que ação, diferente de comer, você poderia realizar para lidar com essa ansiedade?',
    exercise: {
      title: 'Comportamentos Alternativos',
      description: 'Pense em 3 emoções que mais te levam a comer sem fome real. Para cada uma, escreva um comportamento alternativo que você poderia adotar (ex: tomar um banho relaxante, assistir uma série, ouvir música, ligar para um amigo...)',
      type: 'journaling',
    },
    xpReward: 25,
  },
  {
    id: 'emotional-4',
    order: 4,
    title: 'Formas Alternativas de Lidar',
    content: `Aqui estão algumas formas de lidar com os sentimentos **sem usar a comida**:

**Para Ansiedade:**
- Respiração profunda (4-7-8)
- Caminhada leve
- Banho relaxante
- Música calma

**Para Tédio:**
- Ler um livro
- Aprender algo novo
- Arte ou手工idades
- Organizar algo

**Para Tristeza:**
- Conversar com alguém
- Escrever num diário
- Assistir comédia
- Praticar autocuidado

**Para Estresse:**
- Exercício físico
- Meditação
- Alongamento
- Tempo na natureza`,
    highlight: '🌈 Cada emoção tem uma necessidade diferente. Comida não é a resposta para nenhuma delas.',
    xpReward: 20,
  },
  {
    id: 'emotional-5',
    order: 5,
    title: 'Quebrando o Ciclo',
    content: `O padrão do comer emocional funciona assim:

1. **Gatilho** → Surge uma emoção desconfortável
2. **Resposta automática** → Vontade de comer
3. **Alívio temporário** → Comida traz conforto
4. **Culpa** → Sentimento de fracasso
5. **Emoção negativa** → Reinicia o ciclo

**Para quebrar este ciclo**, você precisa criar um **novo caminho neural**:

1. **Gatilho** → Surge uma emoção
2. **PAUSA** → Respira fundo, reconhece a emoção
3. **NOVA RESPOSTA** → Escolhe uma ação alternativa
4. **Alívio real** → Sua necessidade emocional é atendida

Isso leva tempo e prática. **Não espere fazer perfeitamente.**`,
    highlight: '⚡ Pausar é seu superpoder. Entre o gatilho e a resposta, existe um espaço. Nesse espaço, está seu poder de escolha.',
    exercise: {
      title: 'Meu Plano de Ação',
      description: 'Escolha UMA emoção que você identificou como gatilho forte. Preencha: "Quando eu sentir [emoção], ao invés de comer, eu vou [ação alternativa]".',
      type: 'action',
    },
    xpReward: 25,
  },
];

// Função para buscar lição por ID
export const getEmotionalLessonById = (id: string): EmotionalLesson | undefined => {
  return emotionalLessons.find(l => l.id === id);
};

// Total de lições
export const totalEmotionalLessons = emotionalLessons.length;
