'use client';

// Quebrando Ciclo - Phases Screen
// Jornada em 5 fases + extras

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronRight, 
  ChevronLeft, 
  Check, 
  Lock,
  Droplets,
  Brain,
  UtensilsCrossed,
  ChefHat,
  GlassWater,
  Heart,
  Dumbbell,
  Plus,
  Minus
} from 'lucide-react';
import { Card, Badge, ProgressRing } from './SafeArea';
import { useAppStore } from '@/store';
import { phaseLessons, getLessonsByPhase, PhaseLesson } from '@/data/phase-content';
import { emotionalLessons, EmotionalLesson } from '@/data/emotional-eating';
import { MealPlanScreen } from './MealPlanScreen';
import { JuicesScreen } from './JuicesScreen';
import { WorkoutScreen } from './WorkoutScreen';
import { EmotionalEatingScreen } from './EmotionalEatingScreen';
import { cn } from '@/lib/utils';

// ============================================
// PHASES SCREEN
// ============================================

interface PhasesScreenProps {
  onBack?: () => void;
}

export function PhasesScreen({ onBack }: PhasesScreenProps) {
  const progress = useAppStore((state) => state.progress);
  const completeLesson = useAppStore((state) => state.completeLesson);
  const completedLessons = useAppStore((state) => state.completedLessons);
  const [selectedPhase, setSelectedPhase] = useState<number | 'workout' | 'emotional' | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<PhaseLesson | EmotionalLesson | null>(null);
  const [showMealPlan, setShowMealPlan] = useState(false);
  const [showJuices, setShowJuices] = useState(false);
  
  // Plano alimentar
  if (showMealPlan) {
    return <MealPlanScreen />;
  }
  
  // Sucos Detox
  if (showJuices) {
    return <JuicesScreen />;
  }
  
  // Treino
  if (selectedPhase === 'workout') {
    return <WorkoutScreen onBack={() => setSelectedPhase(null)} />;
  }
  
  // Comer Emocional
  if (selectedPhase === 'emotional') {
    return <EmotionalEatingScreen onBack={() => setSelectedPhase(null)} />;
  }
  
  // Lição selecionada
  if (selectedLesson) {
    const isCompleted = completedLessons.includes(selectedLesson.id);
    const phase = 'phase' in selectedLesson ? selectedLesson.phase : 3;
    const xpReward = selectedLesson.xpReward;
    
    return (
      <LessonScreen 
        lesson={selectedLesson}
        isCompleted={isCompleted}
        onBack={() => setSelectedLesson(null)}
        onComplete={() => {
          if (!isCompleted) {
            completeLesson(selectedLesson.id, phase, xpReward);
          }
          setSelectedLesson(null);
        }}
      />
    );
  }
  
  // Fase selecionada - mostrar conteúdo
  if (selectedPhase !== null && typeof selectedPhase === 'number') {
    // Fase 2 - Hidratação
    if (selectedPhase === 2) {
      return (
        <HydrationPhaseScreen
          onBack={() => setSelectedPhase(null)}
          onSelectLesson={setSelectedLesson}
        />
      );
    }
    
    // Fase 3 - Plano Alimentar
    if (selectedPhase === 3) {
      return (
        <div className="space-y-6">
          <button onClick={() => setSelectedPhase(null)} className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
            <ChevronLeft className="w-5 h-5" />
            <span>Voltar</span>
          </button>
          
          <div className="text-center py-4">
            <span className="text-5xl mb-3 block">🥗</span>
            <h2 className="text-xl font-bold">Fase 3: Plano Alimentar</h2>
            <p className="text-sm text-muted-foreground mt-1">
              1500kcal de forma consciente
            </p>
          </div>
          
          <Card 
            onClick={() => setShowMealPlan(true)}
            className="bg-gradient-to-r from-leaf-50 to-sand-50 dark:from-leaf-900/20 dark:to-sand-900/20 flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-leaf-400 to-leaf-500 flex items-center justify-center text-white text-2xl">
                🍽️
              </div>
              <div>
                <h3 className="font-semibold">Ver Plano Alimentar</h3>
                <p className="text-sm text-muted-foreground">5 refeições diárias</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </Card>
          
          <div className="border-t border-border pt-4">
            <h3 className="font-semibold mb-3">Lições da Fase</h3>
            <PhaseLessonsList 
              phase={3} 
              onSelectLesson={setSelectedLesson}
            />
          </div>
        </div>
      );
    }
    
    // Fase 5 - Sucos Detox
    if (selectedPhase === 5) {
      return (
        <div className="space-y-6">
          <button onClick={() => setSelectedPhase(null)} className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
            <ChevronLeft className="w-5 h-5" />
            <span>Voltar</span>
          </button>
          
          <div className="text-center py-4">
            <span className="text-5xl mb-3 block">🥤</span>
            <h2 className="text-xl font-bold">Fase 5: Sucos Detox</h2>
            <p className="text-sm text-muted-foreground mt-1">
              10 sucos nutritivos
            </p>
          </div>
          
          <Card 
            onClick={() => setShowJuices(true)}
            className="bg-gradient-to-r from-green-50 to-water-50 dark:from-green-900/20 dark:to-water-900/20 flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-400 to-green-500 flex items-center justify-center text-white text-2xl">
                🥤
              </div>
              <div>
                <h3 className="font-semibold">Ver Sucos Detox</h3>
                <p className="text-sm text-muted-foreground">10 receitas detox</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </Card>
          
          <div className="border-t border-border pt-4">
            <h3 className="font-semibold mb-3">Lições da Fase</h3>
            <PhaseLessonsList 
              phase={5} 
              onSelectLesson={setSelectedLesson}
            />
          </div>
        </div>
      );
    }
    
    // Outras fases - mostrar lições
    return (
      <PhaseLessonsScreen
        phase={selectedPhase}
        onBack={() => setSelectedPhase(null)}
        onSelectLesson={setSelectedLesson}
      />
    );
  }
  
  // Lista de fases
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold mb-2">Sua Jornada de Transformação</h2>
        <p className="text-sm text-muted-foreground">
          Complete cada fase para desbloquear a próxima
        </p>
      </div>
      
      <div className="space-y-4">
        {[
          { id: 1, title: 'Mentalidade', emoji: '🧠', desc: 'Transforme sua mente primeiro', icon: Brain, color: 'from-purple-500 to-purple-600' },
          { id: 2, title: 'Hidratação', emoji: '💧', desc: 'O poder da água na transformação', icon: Droplets, color: 'from-water-400 to-water-500' },
          { id: 3, title: 'Plano Alimentar', emoji: '🥗', desc: 'Alimentação consciente 1500kcal', icon: UtensilsCrossed, color: 'from-leaf-400 to-leaf-500' },
          { id: 4, title: 'Comer Emocional', emoji: '❤️', desc: 'Liberte-se da fome emocional', icon: Heart, color: 'from-coral-400 to-coral-500' },
          { id: 5, title: 'Sucos Detox', emoji: '🥤', desc: '10 sucos nutritivos', icon: GlassWater, color: 'from-green-400 to-green-500' },
        ].map((phase, index) => {
          const isUnlocked = phase.id === 1 || (progress as any)[`phase${phase.id - 1}Completed`];
          const phaseProgress = (progress as any)[`phase${phase.id}Progress`] || 0;
          const isCompleted = (progress as any)[`phase${phase.id}Completed`];
          
          return (
            <motion.div
              key={phase.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card
                onClick={() => isUnlocked && setSelectedPhase(phase.id)}
                className={cn(
                  'flex items-center gap-4 p-4',
                  !isUnlocked && 'opacity-60 cursor-not-allowed'
                )}
              >
                <div className={cn(
                  'w-14 h-14 rounded-2xl flex items-center justify-center text-white text-2xl bg-gradient-to-br',
                  phase.color
                )}>
                  {isCompleted ? <Check className="w-7 h-7" /> : phase.emoji}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">Fase {phase.id}: {phase.title}</h3>
                    {isCompleted && <Badge variant="success">Completo</Badge>}
                  </div>
                  <p className="text-sm text-muted-foreground">{phase.desc}</p>
                  
                  {isUnlocked && !isCompleted && (
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-primary rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${phaseProgress}%` }}
                          transition={{ duration: 0.5 }}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground">{phaseProgress}%</span>
                    </div>
                  )}
                </div>
                
                {isUnlocked ? (
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                ) : (
                  <Lock className="w-5 h-5 text-muted-foreground" />
                )}
              </Card>
            </motion.div>
          );
        })}
      </div>
      
      {/* Extras */}
      <div className="border-t border-border pt-6">
        <h3 className="font-semibold mb-4">Extras 🎁</h3>
        <div className="space-y-3">
          <Card 
            onClick={() => setSelectedPhase('emotional')}
            className="flex items-center gap-4 bg-gradient-to-r from-coral-50 to-sand-50 dark:from-coral-900/20 dark:to-sand-900/20"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-coral-400 to-coral-500 flex items-center justify-center text-white text-xl">
              ❤️
            </div>
            <div className="flex-1">
              <h3 className="font-semibold">Comer Emocional</h3>
              <p className="text-sm text-muted-foreground">Liberte-se da fome emocional</p>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </Card>
          
          <Card 
            onClick={() => setSelectedPhase('workout')}
            className="flex items-center gap-4 bg-gradient-to-r from-purple-50 to-sand-50 dark:from-purple-900/20 dark:to-sand-900/20"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-400 to-purple-500 flex items-center justify-center text-white text-xl">
              💪
            </div>
            <div className="flex-1">
              <h3 className="font-semibold">Ficha de Treino</h3>
              <p className="text-sm text-muted-foreground">Treino para iniciantes</p>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </Card>
        </div>
      </div>
    </div>
  );
}

// ============================================
// HYDRATION PHASE SCREEN
// ============================================

interface HydrationPhaseScreenProps {
  onBack: () => void;
  onSelectLesson: (lesson: PhaseLesson) => void;
}

function HydrationPhaseScreen({ onBack, onSelectLesson }: HydrationPhaseScreenProps) {
  const user = useAppStore((state) => state.user);
  const dailyCheck = useAppStore((state) => state.dailyCheck);
  const setDailyCheck = useAppStore((state) => state.setDailyCheck);
  
  const waterGoal = user?.waterGoal || 2000;
  const glassSize = 250;
  const glassesGoal = Math.ceil(waterGoal / glassSize);
  const currentGlasses = dailyCheck.waterGlasses;
  const progressPercent = Math.min((currentGlasses / glassesGoal) * 100, 100);
  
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
    <div className="space-y-6">
      <button onClick={onBack} className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
        <ChevronLeft className="w-5 h-5" />
        <span>Voltar</span>
      </button>
      
      <div className="text-center py-4">
        <span className="text-5xl mb-3 block">💧</span>
        <h2 className="text-xl font-bold">Fase 2: Hidratação</h2>
        <p className="text-sm text-muted-foreground mt-1">
          O poder da água na transformação
        </p>
      </div>
      
      {/* Water Tracker Card */}
      <Card className="bg-gradient-to-br from-water-50 to-sand-50 dark:from-water-900/20 dark:to-sand-900/20">
        <div className="text-center">
          <ProgressRing progress={progressPercent} size={120}>
            <div className="text-center">
              <span className="text-3xl font-bold text-water-500">{currentGlasses}</span>
              <span className="text-sm text-muted-foreground">/{glassesGoal}</span>
              <p className="text-xs text-muted-foreground">copos</p>
            </div>
          </ProgressRing>
          
          <p className="text-sm text-muted-foreground mt-4">
            Meta diária: {waterGoal}ml ({glassesGoal} copos de {glassSize}ml)
          </p>
          
          <div className="flex items-center justify-center gap-4 mt-4">
            <button
              onClick={removeGlass}
              disabled={currentGlasses <= 0}
              className="w-12 h-12 rounded-full bg-muted flex items-center justify-center disabled:opacity-50 hover:bg-muted/80 transition-colors"
            >
              <Minus className="w-6 h-6" />
            </button>
            
            <button
              onClick={addGlass}
              className="w-16 h-16 rounded-full bg-gradient-to-br from-water-400 to-water-500 text-white flex items-center justify-center shadow-lg active:scale-95 transition-transform"
            >
              <Plus className="w-8 h-8" />
            </button>
          </div>
          
          {dailyCheck.waterCompleted && (
            <Badge variant="success" className="mt-4">
              ✓ Meta batida! +10 XP
            </Badge>
          )}
        </div>
      </Card>
      
      {/* Lessons */}
      <div className="border-t border-border pt-4">
        <h3 className="font-semibold mb-3">Lições da Fase</h3>
        <PhaseLessonsList phase={2} onSelectLesson={onSelectLesson} />
      </div>
    </div>
  );
}

// ============================================
// PHASE LESSONS SCREEN
// ============================================

interface PhaseLessonsScreenProps {
  phase: number;
  onBack: () => void;
  onSelectLesson: (lesson: PhaseLesson) => void;
}

function PhaseLessonsScreen({ phase, onBack, onSelectLesson }: PhaseLessonsScreenProps) {
  const lessons = getLessonsByPhase(phase);
  const progress = useAppStore((state) => state.progress);
  
  const phaseConfig = [
    { title: 'Mentalidade', emoji: '🧠', color: 'purple' },
    { title: 'Hidratação', emoji: '💧', color: 'water' },
    { title: 'Plano Alimentar', emoji: '🥗', color: 'leaf' },
    { title: 'Comer Emocional', emoji: '❤️', color: 'coral' },
    { title: 'Sucos Detox', emoji: '🥤', color: 'green' },
  ][phase - 1];
  
  const phaseProgress = (progress as any)[`phase${phase}Progress`] || 0;
  const isCompleted = (progress as any)[`phase${phase}Completed`];
  
  return (
    <div className="space-y-6">
      <button onClick={onBack} className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
        <ChevronLeft className="w-5 h-5" />
        <span>Voltar</span>
      </button>
      
      <div className="text-center py-4">
        <span className="text-5xl mb-3 block">{phaseConfig.emoji}</span>
        <h2 className="text-xl font-bold">Fase {phase}: {phaseConfig.title}</h2>
        <p className="text-sm text-muted-foreground mt-1">
          {lessons.length} lições para completar
        </p>
        
        <div className="mt-4 flex items-center gap-2 justify-center">
          <div className="w-40 h-2 bg-muted rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-primary rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${phaseProgress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
          <span className="text-sm text-muted-foreground">{phaseProgress}%</span>
        </div>
        
        {isCompleted && (
          <Badge variant="success" className="mt-3">
            ✓ Fase Completa!
          </Badge>
        )}
      </div>
      
      <PhaseLessonsList phase={phase} onSelectLesson={onSelectLesson} />
    </div>
  );
}

// ============================================
// PHASE LESSONS LIST
// ============================================

interface PhaseLessonsListProps {
  phase: number;
  onSelectLesson: (lesson: PhaseLesson) => void;
}

function PhaseLessonsList({ phase, onSelectLesson }: PhaseLessonsListProps) {
  const lessons = getLessonsByPhase(phase);
  const completedLessons = useAppStore((state) => state.completedLessons);
  
  return (
    <div className="space-y-3">
      {lessons.map((lesson, index) => {
        const isCompleted = completedLessons.includes(lesson.id);
        
        return (
          <motion.div
            key={lesson.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card
              onClick={() => onSelectLesson(lesson)}
              className={cn(
                'flex items-center gap-4',
                isCompleted && 'border-leaf-300 dark:border-leaf-700 bg-leaf-50/50 dark:bg-leaf-900/20'
              )}
            >
              <div className={cn(
                'w-10 h-10 rounded-full flex items-center justify-center font-semibold',
                isCompleted 
                  ? 'bg-leaf-500 text-white' 
                  : 'bg-primary/10 text-primary'
              )}>
                {isCompleted ? <Check className="w-5 h-5" /> : index + 1}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-medium">{lesson.title}</h3>
                  {isCompleted && <Badge variant="success" className="text-xs">Concluída</Badge>}
                </div>
                <p className="text-xs text-muted-foreground">
                  {isCompleted ? '✓ Concluída' : `+${lesson.xpReward} XP`}
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}

// ============================================
// LESSON SCREEN
// ============================================

interface LessonScreenProps {
  lesson: PhaseLesson | EmotionalLesson;
  isCompleted: boolean;
  onBack: () => void;
  onComplete: () => void;
}

function LessonScreen({ lesson, isCompleted, onBack, onComplete }: LessonScreenProps) {
  const [showExercise, setShowExercise] = useState(false);
  const [exerciseComplete, setExerciseComplete] = useState(false);
  
  // Check if it's an emotional lesson
  const isEmotional = 'hasTable' in lesson;
  
  return (
    <div className="space-y-6">
      <button onClick={onBack} className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
        <ChevronLeft className="w-5 h-5" />
        <span>Voltar</span>
      </button>
      
      <div>
        {isCompleted ? (
          <Badge variant="success">✓ Concluída</Badge>
        ) : (
          <Badge>+{lesson.xpReward} XP</Badge>
        )}
        <h2 className="text-xl font-bold mt-2">{lesson.title}</h2>
      </div>
      
      <AnimatePresence mode="wait">
        {!showExercise ? (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            {/* Conteúdo */}
            <Card className="prose prose-sm dark:prose-invert max-w-none">
              <div className="whitespace-pre-line text-sm leading-relaxed">
                {lesson.content.split('**').map((part, i) => 
                  i % 2 === 1 ? (
                    <strong key={i} className="font-semibold text-primary">{part}</strong>
                  ) : (
                    <span key={i}>{part}</span>
                  )
                )}
              </div>
            </Card>
            
            {/* Destaque */}
            {lesson.highlight && (
              <Card className="bg-gradient-to-r from-leaf-50 to-sand-50 dark:from-leaf-900/20 dark:to-sand-900/20 border-leaf-200/50">
                <p className="text-sm font-medium text-leaf-700 dark:text-leaf-400">
                  {lesson.highlight}
                </p>
              </Card>
            )}
            
            {/* Tabela emocional */}
            {isEmotional && (lesson as EmotionalLesson).hasTable && (lesson as EmotionalLesson).tableData && (
              <Card>
                <h3 className="font-semibold mb-3">📋 Emoções e Respostas</h3>
                <div className="space-y-2">
                  {(lesson as EmotionalLesson).tableData!.map((row, i) => (
                    <div key={i} className="flex items-start gap-2 p-2 rounded-lg bg-muted/50">
                      <span className="font-medium text-sm min-w-[140px]">{row.emotion}</span>
                      <span className="text-sm text-muted-foreground">{row.response}</span>
                    </div>
                  ))}
                </div>
              </Card>
            )}
            
            {/* Se já foi completada */}
            {isCompleted ? (
              <Card className="bg-leaf-50 dark:bg-leaf-900/20 border-leaf-200">
                <p className="text-center text-leaf-700 dark:text-leaf-400 font-medium">
                  ✓ Você já completou esta lição!
                </p>
              </Card>
            ) : (
              <>
                {lesson.exercise && (
                  <button
                    onClick={() => setShowExercise(true)}
                    className="w-full py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary/90 transition-colors active:scale-[0.98]"
                  >
                    Próximo: Exercício Prático
                  </button>
                )}
                
                {!lesson.exercise && (
                  <button
                    onClick={onComplete}
                    className="w-full py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary/90 transition-colors active:scale-[0.98]"
                  >
                    Concluir Lição
                  </button>
                )}
              </>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="exercise"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            <Card className="bg-gradient-to-br from-coral-50 to-sand-50 dark:from-coral-900/20 dark:to-sand-900/20">
              <div className="text-center mb-4">
                <span className="text-3xl">✍️</span>
                <h3 className="font-semibold text-lg mt-2">{lesson.exercise?.title}</h3>
              </div>
              <p className="text-sm text-muted-foreground text-center">
                {lesson.exercise?.description}
              </p>
            </Card>
            
            <textarea
              placeholder="Escreva sua reflexão aqui..."
              className="w-full h-40 p-4 rounded-xl border border-input bg-background resize-none focus:outline-none focus:ring-2 focus:ring-primary"
            />
            
            <button
              onClick={() => {
                setExerciseComplete(true);
                setTimeout(onComplete, 800);
              }}
              className={cn(
                'w-full py-3 rounded-xl font-medium transition-all active:scale-[0.98]',
                exerciseComplete 
                  ? 'bg-leaf-500 text-white' 
                  : 'bg-primary text-white hover:bg-primary/90'
              )}
            >
              {exerciseComplete ? (
                <span className="flex items-center justify-center gap-2">
                  <Check className="w-5 h-5" /> Concluído!
                </span>
              ) : (
                'Concluir Exercício'
              )}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
