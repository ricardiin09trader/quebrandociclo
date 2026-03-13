// Quebrando Ciclo - Ficha de Treino
// Protocolo de treino para iniciantes

export interface WorkoutDay {
  id: string;
  name: string;
  muscleGroup: string;
  exercises: Exercise[];
}

export interface Exercise {
  name: string;
  sets: string;
  reps: string;
  notes?: string;
}

export const workoutPlan: WorkoutDay[] = [
  {
    id: 'segunda',
    name: 'Segunda-feira',
    muscleGroup: 'Quadríceps',
    exercises: [
      { name: 'Cadeira Extensora', sets: '4', reps: '12 a 15' },
      { name: 'Agachamento Livre', sets: '4', reps: '12 a 15' },
      { name: 'Búlgaro', sets: '4', reps: '12 a 15' },
      { name: 'Mesa Flexora', sets: '4', reps: '12 a 15' },
      { name: 'Panturrilha no Leg', sets: '5', reps: '15 a 20' },
      { name: 'Abdominal Máquina', sets: '3', reps: '10 a 12' },
    ],
  },
  {
    id: 'terca',
    name: 'Terça-feira',
    muscleGroup: 'Costas e Bíceps',
    exercises: [
      { name: 'Puxada Alta', sets: '4', reps: '10 a 12' },
      { name: 'Remada Supinada', sets: '4', reps: '10 a 12' },
      { name: 'Remada Neutra Máquina', sets: '4', reps: '10 a 12' },
      { name: 'Remada Aberta Máquina', sets: '4', reps: '10 a 12' },
      { name: 'Rosca Alternada com Halteres', sets: '3', reps: '10 a 12' },
      { name: 'Bíceps Scott Máquina', sets: '3', reps: '10 a 12' },
    ],
  },
  {
    id: 'quarta',
    name: 'Quarta-feira',
    muscleGroup: 'Posterior',
    exercises: [
      { name: 'Cadeira Flexora', sets: '4', reps: '12 a 15' },
      { name: 'Stiff', sets: '4', reps: '12 a 15' },
      { name: 'Mesa Flexora', sets: '4', reps: '12 a 15' },
      { name: 'Terra Sumô', sets: '4', reps: '8 a 10' },
      { name: 'Cadeira Abdutora', sets: '4', reps: '12 a 15' },
      { name: 'Panturrilha no Leg', sets: '4', reps: '15 a 20' },
    ],
  },
  {
    id: 'quinta',
    name: 'Quinta-feira',
    muscleGroup: 'Peito e Tríceps',
    exercises: [
      { name: 'Supino Reto Máquina', sets: '4', reps: '10 a 12' },
      { name: 'Supino Inclinado Máquina', sets: '4', reps: '10 a 12' },
      { name: 'Crucifixo Máquina', sets: '4', reps: '10 a 12' },
      { name: 'Tríceps Pulley', sets: '3', reps: '12 a 15' },
      { name: 'Tríceps Francês', sets: '3', reps: '10 a 12' },
      { name: 'Tríceps Corda', sets: '3', reps: '12 a 15' },
    ],
  },
  {
    id: 'sexta',
    name: 'Sexta-feira',
    muscleGroup: 'Ombro e Abdômen',
    exercises: [
      { name: 'Desenvolvimento Máquina', sets: '4', reps: '10 a 12' },
      { name: 'Elevação Lateral', sets: '4', reps: '12 a 15' },
      { name: 'Elevação Frontal', sets: '3', reps: '12 a 15' },
      { name: 'Abdominal Infra', sets: '4', reps: '15 a 20' },
      { name: 'Abdominal Oblíquo', sets: '3', reps: '15 a cada lado' },
      { name: 'Prancha', sets: '3', reps: '30 a 45 segundos' },
    ],
  },
];

export const workoutDisclaimer = {
  title: '⚠️ Atenção',
  content: 'Este treino foi montado para iniciantes. É fundamental que você procure um profissional de educação física para acompanhar sua execução, corrigir postura e adaptar os exercícios conforme sua necessidade.',
};

export const workoutTips = [
  'Faça aquecimento de 5-10 minutos antes de iniciar',
  'Mantenha-se hidratado durante o treino',
  'Respire corretamente: expire na força, inspire na volta',
  'Descanse 60-90 segundos entre as séries',
  'Execute os movimentos de forma controlada',
  'Não pule aquecimento nem alongamento final',
];

// Função para buscar treino por dia
export const getWorkoutByDay = (id: string): WorkoutDay | undefined => {
  return workoutPlan.find(w => w.id === id);
};
