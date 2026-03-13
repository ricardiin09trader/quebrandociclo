// Quebrando Ciclo - Global Store
// Gerenciamento de estado com Zustand

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

// ============================================
// TIPOS
// ============================================

export interface User {
  id: string;
  email: string;
  name: string | null;
  weight: number | null;
  height: number | null;
  goalWeight: number | null;
  age: number | null;
  objective: string | null;
  waterGoal: number;
  darkMode: boolean;
}

export interface UserStats {
  totalXP: number;
  level: number;
  xpToNextLevel: number;
  currentStreak: number;
  longestStreak: number;
  totalAchievements: number;
}

export interface UserProgress {
  currentPhase: number;
  phase1Progress: number;
  phase1Completed: boolean;
  phase2Progress: number;
  phase2Completed: boolean;
  phase3Progress: number;
  phase3Completed: boolean;
  phase4Progress: number;
  phase4Completed: boolean;
  phase5Progress: number;
  phase5Completed: boolean;
}

export interface DailyCheck {
  waterCompleted: boolean;
  waterGlasses: number;
  mealBreakfast: boolean;
  mealLunch: boolean;
  mealSnack: boolean;
  mealDinner: boolean;
  mealCeia: boolean;
  contentRead: boolean;
  exerciseDone: boolean;
  xpEarned: number;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'mentalidade' | 'hidratacao' | 'alimentacao' | 'exercicio' | 'geral';
  unlockedAt?: string;
}

export interface Favorite {
  recipeId?: string;
  juiceId?: string;
}

// ============================================
// STORE STATE
// ============================================

interface AppState {
  // Usuário
  user: User | null;
  setUser: (user: User | null) => void;
  
  // Stats
  stats: UserStats;
  setStats: (stats: UserStats) => void;
  addXP: (amount: number) => void;
  
  // Progresso
  progress: UserProgress;
  setProgress: (progress: UserProgress) => void;
  advancePhase: () => void;
  
  // Lições completadas
  completedLessons: string[];
  completeLesson: (lessonId: string, phase: number, xpReward: number) => void;
  isLessonCompleted: (lessonId: string) => boolean;
  
  // Check diário
  dailyCheck: DailyCheck;
  setDailyCheck: (check: Partial<DailyCheck>) => void;
  resetDailyCheck: () => void;
  
  // Fase atual
  currentPhase: number;
  setCurrentPhase: (phase: number) => void;
  
  // UI State
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  showOnboarding: boolean;
  setShowOnboarding: (show: boolean) => void;
  
  // Notificações
  toast: { message: string; type: 'success' | 'error' | 'info' } | null;
  showToast: (message: string, type: 'success' | 'error' | 'info') => void;
  clearToast: () => void;
  
  // Favoritos
  favorites: Favorite[];
  addFavorite: (favorite: Favorite) => void;
  removeFavorite: (favorite: Favorite) => void;
  isFavorite: (recipeId?: string, juiceId?: string) => boolean;
  
  // Conquistas
  achievements: Achievement[];
  unlockAchievement: (achievement: Achievement) => void;
  hasAchievement: (id: string) => boolean;
  
  // Peso
  weightHistory: { date: string; weight: number }[];
  addWeight: (weight: number) => void;
  
  // Confetti
  showConfetti: boolean;
  triggerConfetti: () => void;
}

// Estado inicial do check diário
const initialDailyCheck: DailyCheck = {
  waterCompleted: false,
  waterGlasses: 0,
  mealBreakfast: false,
  mealLunch: false,
  mealSnack: false,
  mealDinner: false,
  mealCeia: false,
  contentRead: false,
  exerciseDone: false,
  xpEarned: 0,
};

// Estado inicial das stats
const initialStats: UserStats = {
  totalXP: 0,
  level: 1,
  xpToNextLevel: 100,
  currentStreak: 0,
  longestStreak: 0,
  totalAchievements: 0,
};

// Estado inicial do progresso
// Começar do zero - primeira fase
const initialProgress: UserProgress = {
  currentPhase: 1,
  phase1Progress: 0,
  phase1Completed: false,
  phase2Progress: 0,
  phase2Completed: false,
  phase3Progress: 0,
  phase3Completed: false,
  phase4Progress: 0,
  phase4Completed: false,
  phase5Progress: 0,
  phase5Completed: false,
};

// ============================================
// CALCULAR NÍVEL
// ============================================

const calculateLevel = (totalXP: number): { level: number; xpToNextLevel: number } => {
  let level = 1;
  let xpNeeded = 100;
  let totalXpNeeded = 100;
  
  while (totalXP >= totalXpNeeded) {
    level++;
    xpNeeded = level * 100;
    totalXpNeeded += xpNeeded;
  }
  
  const xpToNextLevel = totalXpNeeded - totalXP;
  
  return { level, xpToNextLevel };
};

// ============================================
// NÚMERO DE LIÇÕES POR FASE
// ============================================

const lessonsPerPhase: Record<number, number> = {
  1: 5,  // Fase 1: Mentalidade
  2: 3,  // Fase 2: Hidratação
  3: 3,  // Fase 3: Plano Alimentar
  4: 2,  // Fase 4: Receitas
  5: 2,  // Fase 5: Sucos Detox
};

// ============================================
// CONQUISTAS DISPONÍVEIS
// ============================================

export const availableAchievements: Achievement[] = [
  // Progresso
  { id: 'first_flame', name: 'Primeira Chama', description: 'Completou 3 dias seguidos', icon: '🔥', category: 'geral' },
  { id: 'water_source', name: 'Fonte de Vida', description: 'Bateu a meta de água 7 dias seguidos', icon: '💧', category: 'hidratacao' },
  { id: 'free_mind', name: 'Mente Livre', description: 'Completou todas as lições de Mentalidade', icon: '🧠', category: 'mentalidade' },
  { id: 'healthy_chef', name: 'Chef Saudável', description: 'Experimentou 10 receitas diferentes', icon: '🥗', category: 'alimentacao' },
  { id: 'cycle_broken', name: 'Ciclo Quebrado', description: 'Completou todas as 5 fases', icon: '🏆', category: 'geral' },
  { id: 'consistency', name: 'Consistência', description: '30 dias seguidos usando o app', icon: '📅', category: 'geral' },
  
  // Água
  { id: 'hydration_hero', name: 'Herói da Hidratação', description: 'Bateu a meta de água 30 vezes', icon: '🌊', category: 'hidratacao' },
  { id: 'first_glass', name: 'Primeiro Gole', description: 'Registrou seu primeiro copo de água', icon: '💧', category: 'hidratacao' },
  
  // Alimentação
  { id: 'first_meal', name: 'Primeira Refeição', description: 'Completou sua primeira refeição do plano', icon: '🍽️', category: 'alimentacao' },
  { id: 'perfect_day', name: 'Dia Perfeito', description: 'Completou todas as refeições de um dia', icon: '⭐', category: 'alimentacao' },
  
  // Exercício
  { id: 'first_workout', name: 'Primeiro Treino', description: 'Registrou seu primeiro exercício', icon: '💪', category: 'exercicio' },
  { id: 'workout_week', name: 'Semana Ativa', description: 'Fez exercícios 7 dias seguidos', icon: '🏃', category: 'exercicio' },
  
  // Mentalidade
  { id: 'self_knowledge', name: 'Autoconhecimento', description: 'Completou um exercício de reflexão', icon: '🧠', category: 'mentalidade' },
  { id: 'belief_breaker', name: 'Quebradora de Crenças', description: 'Identificou 5 crenças limitantes', icon: '🔓', category: 'mentalidade' },
];

// ============================================
// STORE
// ============================================

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Usuário null - mostrar onboarding
      user: null,
      setUser: (user) => set({ user }),
      
      // Stats
      stats: initialStats,
      setStats: (stats) => set({ stats }),
      addXP: (amount) => {
        const currentStats = get().stats;
        const newTotalXP = currentStats.totalXP + amount;
        const { level, xpToNextLevel } = calculateLevel(newTotalXP);
        
        set({
          stats: {
            ...currentStats,
            totalXP: newTotalXP,
            level,
            xpToNextLevel,
          },
        });
        
        get().showToast(`+${amount} XP ganho!`, 'success');
        checkAchievements();
      },
      
      // Progresso
      progress: initialProgress,
      setProgress: (progress) => set({ progress }),
      advancePhase: () => {
        const currentProgress = get().progress;
        const nextPhase = Math.min(currentProgress.currentPhase + 1, 5);
        
        const phaseKey = `phase${currentProgress.currentPhase}Completed` as keyof UserProgress;
        const progressKey = `phase${currentProgress.currentPhase}Progress` as keyof UserProgress;
        
        set({
          progress: {
            ...currentProgress,
            currentPhase: nextPhase,
            [phaseKey]: true,
            [progressKey]: 100,
          },
        });
        
        get().addXP(100);
        get().showToast(`🎉 Fase completada! +100 XP bônus!`, 'success');
        get().triggerConfetti();
        checkAchievements();
      },
      
      // Lições completadas
      completedLessons: [],
      completeLesson: (lessonId, phase, xpReward) => {
        const currentCompleted = get().completedLessons;
        
        if (currentCompleted.includes(lessonId)) {
          return;
        }
        
        const newCompletedLessons = [...currentCompleted, lessonId];
        const phaseLessonsCompleted = newCompletedLessons.filter(id => id.startsWith(`phase${phase}`)).length;
        const totalLessonsInPhase = lessonsPerPhase[phase] || 5;
        const newProgress = Math.round((phaseLessonsCompleted / totalLessonsInPhase) * 100);
        
        const currentProgress = get().progress;
        const progressKey = `phase${phase}Progress` as keyof UserProgress;
        const completedKey = `phase${phase}Completed` as keyof UserProgress;
        
        set({
          completedLessons: newCompletedLessons,
          progress: {
            ...currentProgress,
            [progressKey]: newProgress,
            [completedKey]: newProgress >= 100,
          },
        });
        
        get().addXP(xpReward);
        checkAchievements();
      },
      isLessonCompleted: (lessonId) => {
        return get().completedLessons.includes(lessonId);
      },
      
      // Check diário
      dailyCheck: initialDailyCheck,
      setDailyCheck: (check) => {
        const current = get().dailyCheck;
        const updated = { ...current, ...check };
        
        // Calcular XP ganho
        let xpToAdd = 0;
        Object.entries(check).forEach(([key, value]) => {
          if (value === true && current[key as keyof DailyCheck] === false) {
            if (key === 'waterCompleted') xpToAdd += 10;
            else if (key.startsWith('meal')) xpToAdd += 5;
            else if (key === 'contentRead') xpToAdd += 10;
            else if (key === 'exerciseDone') xpToAdd += 15;
          }
        });
        
        if (xpToAdd > 0) {
          const currentStats = get().stats;
          const newTotalXP = currentStats.totalXP + xpToAdd;
          const { level, xpToNextLevel } = calculateLevel(newTotalXP);
          
          set({
            stats: {
              ...currentStats,
              totalXP: newTotalXP,
              level,
              xpToNextLevel,
            },
            dailyCheck: {
              ...updated,
              xpEarned: current.xpEarned + xpToAdd,
            },
          });
          
          get().showToast(`+${xpToAdd} XP ganho!`, 'success');
          checkAchievements();
        } else {
          set({ dailyCheck: updated });
        }
      },
      resetDailyCheck: () => set({ dailyCheck: initialDailyCheck }),
      
      // Fase atual
      currentPhase: 1, // Começar da fase 1
      setCurrentPhase: (phase) => set({ currentPhase: phase }),
      
      // UI State
      isLoading: false,
      setIsLoading: (loading) => set({ isLoading: loading }),
      showOnboarding: true, // Mostrar onboarding
      setShowOnboarding: (show) => set({ showOnboarding: show }),
      
      // Notificações
      toast: null,
      showToast: (message, type) => {
        set({ toast: { message, type } });
        setTimeout(() => set({ toast: null }), 3000);
      },
      clearToast: () => set({ toast: null }),
      
      // Favoritos
      favorites: [],
      addFavorite: (favorite) => {
        set({ favorites: [...get().favorites, favorite] });
      },
      removeFavorite: (favorite) => {
        set({
          favorites: get().favorites.filter(
            (f) => !(f.recipeId === favorite.recipeId && f.juiceId === favorite.juiceId)
          ),
        });
      },
      isFavorite: (recipeId, juiceId) => {
        return get().favorites.some(
          (f) => (recipeId && f.recipeId === recipeId) || (juiceId && f.juiceId === juiceId)
        );
      },
      
      // Conquistas
      achievements: [],
      unlockAchievement: (achievement) => {
        const current = get().achievements;
        if (!current.find((a) => a.id === achievement.id)) {
          set({
            achievements: [...current, { ...achievement, unlockedAt: new Date().toISOString() }],
            stats: {
              ...get().stats,
              totalAchievements: get().stats.totalAchievements + 1,
            },
          });
          get().showToast(`🏆 ${achievement.name}!`, 'success');
          get().triggerConfetti();
        }
      },
      hasAchievement: (id) => {
        return get().achievements.some(a => a.id === id);
      },
      
      // Peso
      weightHistory: [],
      addWeight: (weight) => {
        const today = new Date().toISOString().split('T')[0];
        const history = get().weightHistory.filter(h => !h.date.startsWith(today));
        const newHistory = [...history, { date: new Date().toISOString(), weight }];
        set({ weightHistory: newHistory });
        
        // Update user weight
        const user = get().user;
        if (user) {
          set({ user: { ...user, weight } });
        }
        
        // Check for goal reached
        const userGoal = get().user?.goalWeight;
        if (userGoal && weight <= userGoal) {
          get().showToast('🎉 Você atingiu sua meta!', 'success');
          get().triggerConfetti();
        } else if (userGoal && weight < (user?.weight || weight)) {
          const messages = [
            'Cada pequeno passo conta! Continue assim! 💪',
            'Seu esforço está valendo a pena! 🌟',
            'Você está mais perto do seu objetivo! 🎯',
            'Continue se dedicando, os resultados vêm! ✨',
            'Sua consistência é inspiradora! 💚',
          ];
          get().showToast(messages[Math.floor(Math.random() * messages.length)], 'success');
          get().triggerConfetti();
        }
        
        get().addXP(5);
      },
      
      // Confetti
      showConfetti: false,
      triggerConfetti: () => {
        set({ showConfetti: true });
        setTimeout(() => set({ showConfetti: false }), 1500);
      },
    }),
    {
      name: 'quebrando-ciclo-v4', // Nova versão para resetar o estado (primeiro acesso)
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        user: state.user,
        stats: state.stats,
        progress: state.progress,
        completedLessons: state.completedLessons,
        dailyCheck: state.dailyCheck,
        currentPhase: state.currentPhase,
        showOnboarding: state.showOnboarding,
        favorites: state.favorites,
        achievements: state.achievements,
        weightHistory: state.weightHistory,
      }),
    }
  )
);

// ============================================
// CHECK ACHIEVEMENTS FUNCTION
// ============================================

const checkAchievements = () => {
  const state = useAppStore.getState();
  
  // Verificar conquistas de hidratação
  if (state.dailyCheck.waterGlasses >= 1 && !state.hasAchievement('first_glass')) {
    state.unlockAchievement(availableAchievements.find(a => a.id === 'first_glass')!);
  }
  
  // Verificar conquistas de alimentação
  const mealsCompleted = [
    state.dailyCheck.mealBreakfast,
    state.dailyCheck.mealLunch,
    state.dailyCheck.mealDinner,
  ].filter(Boolean).length;
  
  if (mealsCompleted >= 1 && !state.hasAchievement('first_meal')) {
    state.unlockAchievement(availableAchievements.find(a => a.id === 'first_meal')!);
  }
  
  if (state.dailyCheck.mealBreakfast && state.dailyCheck.mealLunch && state.dailyCheck.mealDinner && !state.hasAchievement('perfect_day')) {
    state.unlockAchievement(availableAchievements.find(a => a.id === 'perfect_day')!);
  }
  
  // Verificar conquista de mentalidade
  if (state.progress.phase1Completed && !state.hasAchievement('free_mind')) {
    state.unlockAchievement(availableAchievements.find(a => a.id === 'free_mind')!);
  }
  
  // Verificar conquista de quebrar o ciclo
  if (state.progress.phase1Completed && state.progress.phase2Completed && 
      state.progress.phase3Completed && state.progress.phase4Completed && 
      state.progress.phase5Completed && !state.hasAchievement('cycle_broken')) {
    state.unlockAchievement(availableAchievements.find(a => a.id === 'cycle_broken')!);
  }
  
  // Verificar conquista de consistência
  if (state.stats.currentStreak >= 3 && !state.hasAchievement('first_flame')) {
    state.unlockAchievement(availableAchievements.find(a => a.id === 'first_flame')!);
  }
  
  if (state.stats.currentStreak >= 30 && !state.hasAchievement('consistency')) {
    state.unlockAchievement(availableAchievements.find(a => a.id === 'consistency')!);
  }
  
  // Verificar conquista de exercício
  if (state.dailyCheck.exerciseDone && !state.hasAchievement('first_workout')) {
    state.unlockAchievement(availableAchievements.find(a => a.id === 'first_workout')!);
  }
};

// ============================================
// HOOKS AUXILIARES
// ============================================

export const useUser = () => useAppStore((state) => state.user);
export const useStats = () => useAppStore((state) => state.stats);
export const useProgress = () => useAppStore((state) => state.progress);
export const useDailyCheck = () => useAppStore((state) => state.dailyCheck);
export const useFavorites = () => useAppStore((state) => state.favorites);
export const useCompletedLessons = () => useAppStore((state) => state.completedLessons);
export const useAchievements = () => useAppStore((state) => state.achievements);
export const useWeightHistory = () => useAppStore((state) => state.weightHistory);
