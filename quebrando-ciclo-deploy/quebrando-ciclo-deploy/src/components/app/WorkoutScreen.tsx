'use client';

// Quebrando Ciclo - Workout Screen
// Ficha de treino para iniciantes

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, Check, ChevronDown, ChevronUp, AlertTriangle } from 'lucide-react';
import { Card, Badge } from './SafeArea';
import { workoutPlan, workoutDisclaimer, workoutTips } from '@/data/workout';
import { useAppStore } from '@/store';
import { cn } from '@/lib/utils';

// ============================================
// WORKOUT SCREEN
// ============================================

export function WorkoutScreen({ onBack }: { onBack: () => void }) {
  const [expandedDay, setExpandedDay] = useState<string | null>(null);
  const addXP = useAppStore((state) => state.addXP);
  const dailyCheck = useAppStore((state) => state.dailyCheck);
  const setDailyCheck = useAppStore((state) => state.setDailyCheck);
  
  const toggleDay = (id: string) => {
    setExpandedDay(expandedDay === id ? null : id);
  };
  
  const handleMarkDone = () => {
    if (!dailyCheck.exerciseDone) {
      setDailyCheck({ exerciseDone: true });
      addXP(15);
    }
  };
  
  return (
    <div className="space-y-6">
      <button onClick={onBack} className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
        <ChevronLeft className="w-5 h-5" />
        <span>Voltar</span>
      </button>
      
      <div className="text-center py-4">
        <span className="text-5xl mb-3 block">💪</span>
        <h2 className="text-xl font-bold">Ficha de Treino</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Protocolo para iniciantes
        </p>
      </div>
      
      {/* Disclaimer */}
      <Card className="bg-amber-50 dark:bg-amber-900/20 border-amber-200">
        <div className="flex gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-amber-700 dark:text-amber-400">{workoutDisclaimer.title}</p>
            <p className="text-sm text-amber-600 dark:text-amber-500 mt-1">
              {workoutDisclaimer.content}
            </p>
          </div>
        </div>
      </Card>
      
      {/* Tips */}
      <div>
        <h3 className="font-semibold mb-3">Dicas Importantes</h3>
        <div className="space-y-2">
          {workoutTips.map((tip, i) => (
            <div key={i} className="flex items-start gap-2 text-sm">
              <span className="text-primary">•</span>
              <span className="text-muted-foreground">{tip}</span>
            </div>
          ))}
        </div>
      </div>
      
      {/* Workout Days */}
      <div className="space-y-3">
        {workoutPlan.map((day, index) => (
          <motion.div
            key={day.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card 
              className={cn(
                'overflow-hidden',
                expandedDay === day.id && 'ring-2 ring-primary'
              )}
            >
              {/* Day Header */}
              <button
                onClick={() => toggleDay(day.id)}
                className="w-full flex items-center justify-between p-4"
              >
                <div className="flex items-center gap-3">
                  <div className={cn(
                    'w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold',
                    expandedDay === day.id ? 'bg-primary' : 'bg-muted'
                  )}>
                    {index + 1}
                  </div>
                  <div className="text-left">
                    <h3 className="font-semibold">{day.name}</h3>
                    <p className="text-xs text-muted-foreground">{day.muscleGroup}</p>
                  </div>
                </div>
                {expandedDay === day.id ? (
                  <ChevronUp className="w-5 h-5 text-muted-foreground" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-muted-foreground" />
                )}
              </button>
              
              {/* Exercises */}
              {expandedDay === day.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="border-t border-border"
                >
                  <div className="p-4 space-y-3">
                    {day.exercises.map((exercise, i) => (
                      <div 
                        key={i}
                        className="flex items-center justify-between p-3 bg-muted/50 rounded-xl"
                      >
                        <div>
                          <p className="font-medium text-sm">{exercise.name}</p>
                          {exercise.notes && (
                            <p className="text-xs text-muted-foreground">{exercise.notes}</p>
                          )}
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-semibold">{exercise.sets}x</p>
                          <p className="text-xs text-muted-foreground">{exercise.reps} reps</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </Card>
          </motion.div>
        ))}
      </div>
      
      {/* Mark Done Button */}
      <button
        onClick={handleMarkDone}
        disabled={dailyCheck.exerciseDone}
        className={cn(
          'w-full py-4 rounded-2xl font-semibold transition-colors',
          dailyCheck.exerciseDone 
            ? 'bg-leaf-500 text-white' 
            : 'bg-primary text-white hover:bg-primary/90'
        )}
      >
        {dailyCheck.exerciseDone ? (
          <span className="flex items-center justify-center gap-2">
            <Check className="w-5 h-5" /> Treino Registrado! +15 XP
          </span>
        ) : (
          'Registrar Treino de Hoje'
        )}
      </button>
    </div>
  );
}
