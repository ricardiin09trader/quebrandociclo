'use client';

// Quebrando Ciclo - Home Screen
// Dashboard principal com frase motivacional e progresso

import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  ChevronRight, 
  Droplets, 
  Utensils, 
  Brain,
  Flame,
  Calendar,
  Plus,
  Minus
} from 'lucide-react';
import { Card, Badge, ProgressRing, WaterQuickAction } from './SafeArea';
import { useAppStore } from '@/store';
import { getDailyQuote } from '@/data/motivation';
import { cn } from '@/lib/utils';

// ============================================
// HOME SCREEN
// ============================================

interface HomeScreenProps {
  onNavigate: (tab: 'phases' | 'recipes' | 'favorites') => void;
}

// Função pura para calcular saudação (executada no servidor e cliente)
function getGreetingByHour(hour: number): string {
  if (hour < 12) return 'Bom dia! Pronta para mais um dia de transformação?';
  if (hour < 18) return 'Boa tarde! Como está sua jornada hoje?';
  return 'Boa noite! Não esqueça de registrar seu progresso do dia.';
}

export function HomeScreen({ onNavigate }: HomeScreenProps) {
  const user = useAppStore((state) => state.user);
  const stats = useAppStore((state) => state.stats);
  const progress = useAppStore((state) => state.progress);
  const dailyCheck = useAppStore((state) => state.dailyCheck);
  const setDailyCheck = useAppStore((state) => state.setDailyCheck);
  
  // Saudação fixa para evitar hydration mismatch (será atualizada no cliente)
  const greeting = 'Olá! Como está sua jornada hoje?';
  
  const dailyQuote = getDailyQuote();
  
  // Calcular progresso do dia
  const todayProgress = [
    dailyCheck.waterCompleted,
    dailyCheck.mealBreakfast,
    dailyCheck.mealLunch,
    dailyCheck.mealSnack,
    dailyCheck.mealDinner,
    dailyCheck.contentRead,
  ].filter(Boolean).length / 6 * 100;

  return (
    <div className="space-y-6">
      {/* Saudação */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <h2 className="text-2xl font-bold">
          {user?.name ? `Olá, ${user.name.split(' ')[0]}! 👋` : 'Olá! 👋'}
        </h2>
        <p className="text-muted-foreground mt-1">
          {greeting}
        </p>
      </motion.div>
      
      {/* Frase Motivacional */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="bg-gradient-to-br from-leaf-50 to-sand-50 dark:from-leaf-900/20 dark:to-sand-900/20 border-leaf-200/50">
          <div className="flex gap-4">
            <div className="text-4xl">✨</div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Frase do dia</p>
              <p className="text-base font-medium italic leading-relaxed">
                "{dailyQuote.quote}"
              </p>
              {dailyQuote.author && (
                <p className="text-xs text-muted-foreground mt-2">
                  — {dailyQuote.author}
                </p>
              )}
            </div>
          </div>
        </Card>
      </motion.div>
      
      {/* Progress Cards */}
      <div className="grid grid-cols-2 gap-4">
        {/* Streak */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="text-center">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-coral-100 dark:bg-coral-900/30 flex items-center justify-center mb-2">
                <Flame className="w-6 h-6 text-coral-500" />
              </div>
              <span className="text-3xl font-bold text-coral-500">{stats.currentStreak}</span>
              <span className="text-xs text-muted-foreground">dias seguidos</span>
            </div>
          </Card>
        </motion.div>
        
        {/* Level */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.35 }}
        >
          <Card className="text-center">
            <div className="flex flex-col items-center">
              <ProgressRing progress={Math.max(0, 100 - (stats.xpToNextLevel / (stats.level * 100)) * 100)} size={56}>
                <span className="text-lg font-bold text-primary">{stats.level}</span>
              </ProgressRing>
              <span className="text-xs text-muted-foreground mt-1">nível atual</span>
            </div>
          </Card>
        </motion.div>
      </div>
      
      {/* Progresso do Dia */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Progresso de Hoje</h3>
            <Badge variant={todayProgress >= 50 ? 'success' : 'default'}>
              {Math.round(todayProgress)}%
            </Badge>
          </div>
          
          <div className="h-2 bg-muted rounded-full overflow-hidden mb-4">
            <motion.div
              className="h-full bg-gradient-to-r from-primary to-leaf-400 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${todayProgress}%` }}
              transition={{ duration: 0.5, delay: 0.5 }}
            />
          </div>
          
          <div className="grid grid-cols-3 gap-3">
            <QuickCheckItem
              icon={<Droplets className="w-4 h-4" />}
              label="Água"
              checked={dailyCheck.waterGlasses >= 6}
              count={`${dailyCheck.waterGlasses}/8`}
            />
            <QuickCheckItem
              icon={<Utensils className="w-4 h-4" />}
              label="Refeições"
              checked={dailyCheck.mealBreakfast && dailyCheck.mealLunch && dailyCheck.mealDinner}
              count={`${[dailyCheck.mealBreakfast, dailyCheck.mealLunch, dailyCheck.mealDinner].filter(Boolean).length}/3`}
            />
            <QuickCheckItem
              icon={<Brain className="w-4 h-4" />}
              label="Conteúdo"
              checked={dailyCheck.contentRead}
              count={dailyCheck.contentRead ? '✓' : '○'}
            />
          </div>
        </Card>
      </motion.div>
      
      {/* Fase Atual */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card 
          onClick={() => onNavigate('phases')}
          className="flex items-center justify-between"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-leaf-600 flex items-center justify-center text-white text-2xl">
              {getPhaseEmoji(progress.currentPhase)}
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Fase Atual</p>
              <h3 className="font-semibold">{getPhaseTitle(progress.currentPhase)}</h3>
              <div className="flex items-center gap-2 mt-1">
                <div className="w-20 h-1.5 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary rounded-full"
                    style={{ 
                      width: `${getPhaseProgress(progress)}%` 
                    }}
                  />
                </div>
                <span className="text-xs text-muted-foreground">
                  {getPhaseProgress(progress)}%
                </span>
              </div>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-muted-foreground" />
        </Card>
      </motion.div>
      
      {/* Ações Rápidas */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <h3 className="font-semibold mb-3">Ações Rápidas</h3>
        <div className="space-y-3">
          {/* Ação de Água com botões */}
          <WaterQuickActionCard />
          
          <QuickAction
            icon="🥗"
            title="Ver Plano Alimentar"
            description="Confira suas refeições de hoje"
            onClick={() => onNavigate('phases')}
          />
          <QuickAction
            icon="📖"
            title="Continuar Jornada"
            description="Retome de onde parou"
            onClick={() => onNavigate('phases')}
          />
        </div>
      </motion.div>
    </div>
  );
}

// ============================================
// HELPERS
// ============================================

function getPhaseEmoji(phase: number): string {
  const emojis = ['🧠', '💧', '🥗', '🍳', '🥤'];
  return emojis[phase - 1] || '🌱';
}

function getPhaseTitle(phase: number): string {
  const titles = [
    'Mentalidade',
    'Hidratação',
    'Plano Alimentar',
    'Receitas Saudáveis',
    'Sucos Detox'
  ];
  return titles[phase - 1] || 'Início';
}

function getPhaseProgress(progress: {
  currentPhase: number;
  phase1Progress: number;
  phase2Progress: number;
  phase3Progress: number;
  phase4Progress: number;
  phase5Progress: number;
}): number {
  const phaseKey = `phase${progress.currentPhase}Progress` as keyof typeof progress;
  return progress[phaseKey] || 0;
}

// ============================================
// SUB-COMPONENTS
// ============================================

function QuickCheckItem({ 
  icon, 
  label, 
  checked, 
  count 
}: { 
  icon: React.ReactNode; 
  label: string; 
  checked: boolean;
  count: string;
}) {
  return (
    <div className={cn(
      'flex flex-col items-center p-2 rounded-xl transition-colors',
      checked ? 'bg-leaf-50 dark:bg-leaf-900/20' : 'bg-muted/50'
    )}>
      <div className={cn(
        'mb-1',
        checked ? 'text-primary' : 'text-muted-foreground'
      )}>
        {icon}
      </div>
      <span className="text-xs font-medium">{label}</span>
      <span className="text-xs text-muted-foreground">{count}</span>
    </div>
  );
}

function QuickAction({ 
  icon, 
  title, 
  description, 
  onClick 
}: { 
  icon: string; 
  title: string; 
  description: string;
  onClick: () => void;
}) {
  return (
    <Card onClick={onClick} className="flex items-center gap-4 py-3">
      <span className="text-2xl">{icon}</span>
      <div className="flex-1">
        <h4 className="font-medium">{title}</h4>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <ChevronRight className="w-5 h-5 text-muted-foreground" />
    </Card>
  );
}

// ============================================
// WATER QUICK ACTION CARD
// ============================================

function WaterQuickActionCard() {
  const user = useAppStore((state) => state.user);
  const dailyCheck = useAppStore((state) => state.dailyCheck);
  const setDailyCheck = useAppStore((state) => state.setDailyCheck);
  
  const waterGoal = user?.waterGoal || 2000;
  const glassSize = 250;
  const glassesGoal = Math.ceil(waterGoal / glassSize);
  const currentGlasses = dailyCheck.waterGlasses;
  
  const addGlass = () => {
    const newGlasses = currentGlasses + 1;
    setDailyCheck({ waterGlasses: newGlasses });
    
    if (newGlasses >= glassesGoal && !dailyCheck.waterCompleted) {
      setDailyCheck({ waterCompleted: true });
    }
  };
  
  const removeGlass = () => {
    if (currentGlasses > 0) {
      setDailyCheck({ waterGlasses: currentGlasses - 1 });
    }
  };
  
  return (
    <Card className="bg-gradient-to-br from-water-50 to-sand-50 dark:from-water-900/20 dark:to-sand-900/20 border-water-200/50">
      <div className="flex items-center gap-4">
        <span className="text-2xl">💧</span>
        <div className="flex-1">
          <h4 className="font-medium">Registrar Água</h4>
          <p className="text-sm text-muted-foreground">
            {currentGlasses * glassSize}ml de {waterGoal}ml
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              removeGlass();
            }}
            disabled={currentGlasses <= 0}
            className="w-8 h-8 rounded-full bg-muted flex items-center justify-center disabled:opacity-50 hover:bg-muted/80 transition-colors"
          >
            <Minus className="w-4 h-4" />
          </button>
          
          <div className="w-12 text-center">
            <span className="text-lg font-bold text-water-500">{currentGlasses}</span>
            <span className="text-xs text-muted-foreground">/{glassesGoal}</span>
          </div>
          
          <button
            onClick={(e) => {
              e.stopPropagation();
              addGlass();
            }}
            className="w-8 h-8 rounded-full bg-water-500 text-white flex items-center justify-center hover:bg-water-600 transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      {/* Mini progress bar */}
      <div className="mt-3 h-1.5 bg-water-100 dark:bg-water-900/30 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-water-500 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(100, (currentGlasses / glassesGoal) * 100)}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>
      
      {dailyCheck.waterCompleted && (
        <div className="mt-2 text-center">
          <Badge variant="success">✓ Meta de água batida!</Badge>
        </div>
      )}
    </Card>
  );
}
