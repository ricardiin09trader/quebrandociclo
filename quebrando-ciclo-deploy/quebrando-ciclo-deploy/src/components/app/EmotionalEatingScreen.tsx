'use client';

// Quebrando Ciclo - Emotional Eating Screen
// Conteúdo do eBook "Comer Emocional"

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Check } from 'lucide-react';
import { Card, Badge } from './SafeArea';
import { emotionalLessons, EmotionalLesson } from '@/data/emotional-eating';
import { useAppStore } from '@/store';
import { cn } from '@/lib/utils';

// ============================================
// EMOTIONAL EATING SCREEN
// ============================================

export function EmotionalEatingScreen({ onBack }: { onBack: () => void }) {
  const [selectedLesson, setSelectedLesson] = useState<EmotionalLesson | null>(null);
  const completedLessons = useAppStore((state) => state.completedLessons);
  const completeLesson = useAppStore((state) => state.completeLesson);
  
  if (selectedLesson) {
    const isCompleted = completedLessons.includes(selectedLesson.id);
    
    return (
      <EmotionalLessonScreen
        lesson={selectedLesson}
        isCompleted={isCompleted}
        onBack={() => setSelectedLesson(null)}
        onComplete={() => {
          if (!isCompleted) {
            completeLesson(selectedLesson.id, 4, selectedLesson.xpReward);
          }
          setSelectedLesson(null);
        }}
      />
    );
  }
  
  return (
    <div className="space-y-6">
      <button onClick={onBack} className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
        <ChevronLeft className="w-5 h-5" />
        <span>Voltar</span>
      </button>
      
      <div className="text-center py-4">
        <span className="text-5xl mb-3 block">❤️</span>
        <h2 className="text-xl font-bold">Como se Libertar da Fome Emocional</h2>
        <p className="text-sm text-muted-foreground mt-1">
          {emotionalLessons.length} lições para autoconhecimento
        </p>
      </div>
      
      {/* Lista de lições */}
      <div className="space-y-3">
        {emotionalLessons.map((lesson, index) => {
          const isCompleted = completedLessons.includes(lesson.id);
          
          return (
            <motion.div
              key={lesson.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card
                onClick={() => setSelectedLesson(lesson)}
                className={cn(
                  'flex items-center gap-4',
                  isCompleted && 'border-leaf-300 dark:border-leaf-700 bg-leaf-50/50 dark:bg-leaf-900/20'
                )}
              >
                <div className={cn(
                  'w-10 h-10 rounded-full flex items-center justify-center font-semibold',
                  isCompleted ? 'bg-leaf-500 text-white' : 'bg-primary/10 text-primary'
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
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

// ============================================
// EMOTIONAL LESSON SCREEN
// ============================================

interface EmotionalLessonScreenProps {
  lesson: EmotionalLesson;
  isCompleted: boolean;
  onBack: () => void;
  onComplete: () => void;
}

function EmotionalLessonScreen({ lesson, isCompleted, onBack, onComplete }: EmotionalLessonScreenProps) {
  const [showExercise, setShowExercise] = useState(false);
  const [exerciseComplete, setExerciseComplete] = useState(false);
  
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
              <Card className="bg-gradient-to-r from-coral-50 to-sand-50 dark:from-coral-900/20 dark:to-sand-900/20 border-coral-200/50">
                <p className="text-sm font-medium text-coral-700 dark:text-coral-400">
                  {lesson.highlight}
                </p>
              </Card>
            )}
            
            {/* Tabela */}
            {lesson.hasTable && lesson.tableData && (
              <Card>
                <h3 className="font-semibold mb-3">📋 Emoções e Respostas</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-2 font-medium">Emoção/Sentimento</th>
                        <th className="text-left py-2 font-medium">Resposta</th>
                      </tr>
                    </thead>
                    <tbody>
                      {lesson.tableData.map((row, i) => (
                        <tr key={i} className="border-b border-border/50">
                          <td className="py-2 pr-4">{row.emotion}</td>
                          <td className="py-2 text-muted-foreground">{row.response}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            )}
            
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
                    className="w-full py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary/90"
                  >
                    Próximo: Exercício Prático
                  </button>
                )}
                
                {!lesson.exercise && (
                  <button
                    onClick={onComplete}
                    className="w-full py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary/90"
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
                'w-full py-3 rounded-xl font-medium transition-colors',
                exerciseComplete 
                  ? 'bg-leaf-500 text-white' 
                  : 'bg-primary text-white hover:bg-primary/90'
              )}
            >
              {exerciseComplete ? '✓ Concluído!' : 'Concluir Exercício'}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
