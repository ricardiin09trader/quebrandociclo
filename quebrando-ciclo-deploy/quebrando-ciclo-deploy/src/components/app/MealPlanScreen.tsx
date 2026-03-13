'use client';

// Quebrando Ciclo - Meal Plan Screen
// Plano alimentar de 1500kcal organizado

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, Clock, Flame, Check } from 'lucide-react';
import { Card, Badge } from './SafeArea';
import { mealPlan, Meal, MealOption } from '@/data/meal-plan';
import { useAppStore } from '@/store';
import { cn } from '@/lib/utils';

// ============================================
// MEAL PLAN SCREEN
// ============================================

export function MealPlanScreen() {
  const [selectedMeal, setSelectedMeal] = useState<Meal | null>(null);
  const [selectedOption, setSelectedOption] = useState<MealOption | null>(null);
  const dailyCheck = useAppStore((state) => state.dailyCheck);
  const setDailyCheck = useAppStore((state) => state.setDailyCheck);
  
  // Opção selecionada
  if (selectedOption) {
    return (
      <MealOptionScreen
        option={selectedOption}
        meal={selectedMeal!}
        isCompleted={isMealCompleted(selectedMeal!.id, dailyCheck)}
        onComplete={() => {
          markMealCompleted(selectedMeal!.id, setDailyCheck);
          setSelectedOption(null);
        }}
        onBack={() => setSelectedOption(null)}
      />
    );
  }
  
  // Refeição selecionada
  if (selectedMeal) {
    return (
      <MealDetailScreen
        meal={selectedMeal}
        onSelectOption={(option) => setSelectedOption(option)}
        onBack={() => setSelectedMeal(null)}
      />
    );
  }
  
  // Lista de refeições
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold mb-2">Plano Alimentar</h2>
        <p className="text-sm text-muted-foreground">
          {mealPlan.reduce((a, m) => a + m.calories, 0)} kcal distribuídos em {mealPlan.length} refeições
        </p>
      </div>
      
      {/* Progresso do dia */}
      <Card className="bg-gradient-to-r from-leaf-50 to-sand-50 dark:from-leaf-900/20 dark:to-sand-900/20">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium">Progresso de Hoje</span>
          <span className="text-sm text-muted-foreground">
            {getCompletedMealsCount(dailyCheck)}/{mealPlan.length} refeições
          </span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-primary to-leaf-400 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${(getCompletedMealsCount(dailyCheck) / mealPlan.length) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </Card>
      
      {/* Lista de refeições */}
      <div className="space-y-3">
        {mealPlan.map((meal, index) => {
          const isCompleted = isMealCompleted(meal.id, dailyCheck);
          
          return (
            <motion.div
              key={meal.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card
                onClick={() => setSelectedMeal(meal)}
                className={cn(
                  'flex items-center gap-4',
                  isCompleted && 'border-leaf-300 dark:border-leaf-700'
                )}
              >
                <div className={cn(
                  'w-12 h-12 rounded-xl flex items-center justify-center text-2xl',
                  isCompleted 
                    ? 'bg-leaf-100 dark:bg-leaf-900/30' 
                    : 'bg-muted'
                )}>
                  {isCompleted ? '✓' : getMealEmoji(meal.id)}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{meal.name}</h3>
                    {isCompleted && (
                      <Badge variant="success" className="text-xs">Concluído</Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {meal.time}
                    </span>
                    <span className="flex items-center gap-1">
                      <Flame className="w-3 h-3" />
                      {meal.calories} kcal
                    </span>
                  </div>
                </div>
                
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

// ============================================
// MEAL DETAIL SCREEN
// ============================================

interface MealDetailScreenProps {
  meal: Meal;
  onSelectOption: (option: MealOption) => void;
  onBack: () => void;
}

function MealDetailScreen({ meal, onSelectOption, onBack }: MealDetailScreenProps) {
  return (
    <div className="space-y-6">
      <button onClick={onBack} className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
        <ChevronLeft className="w-5 h-5" />
        <span>Voltar</span>
      </button>
      
      <div className="text-center">
        <span className="text-5xl block mb-2">{getMealEmoji(meal.id)}</span>
        <h2 className="text-xl font-bold">{meal.name}</h2>
        <p className="text-sm text-muted-foreground mt-1">
          {meal.time} • {meal.calories} kcal
        </p>
      </div>
      
      <div className="space-y-3">
        <p className="text-sm text-muted-foreground">Escolha uma opção:</p>
        
        {meal.options.map((option, index) => (
          <motion.div
            key={option.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card
              onClick={() => onSelectOption(option)}
              className="flex items-center gap-4"
            >
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
                {index + 1}
              </div>
              <div className="flex-1">
                <h3 className="font-medium">{option.name}</h3>
                <p className="text-xs text-muted-foreground">{option.items.length} itens</p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ============================================
// MEAL OPTION SCREEN
// ============================================

interface MealOptionScreenProps {
  option: MealOption;
  meal: Meal;
  isCompleted: boolean;
  onComplete: () => void;
  onBack: () => void;
}

function MealOptionScreen({ option, meal, isCompleted, onComplete, onBack }: MealOptionScreenProps) {
  const [showSubstitutions, setShowSubstitutions] = useState(false);
  
  return (
    <div className="space-y-6">
      <button onClick={onBack} className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
        <ChevronLeft className="w-5 h-5" />
        <span>Voltar</span>
      </button>
      
      <div>
        <Badge>+10 XP</Badge>
        <h2 className="text-xl font-bold mt-2">{option.name}</h2>
        <p className="text-sm text-muted-foreground mt-1">{option.items.length} itens para esta refeição</p>
      </div>
      
      {/* Items */}
      <Card>
        <h3 className="font-semibold mb-3 flex items-center gap-2">
          <span className="text-lg">🍽️</span>
          O que comer
        </h3>
        <ul className="space-y-3">
          {option.items.map((item, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="flex-shrink-0 w-5 h-5 rounded-full bg-leaf-100 dark:bg-leaf-900/30 text-leaf-600 text-xs font-semibold flex items-center justify-center">
                ✓
              </span>
              <div className="text-sm">
                <span className="font-medium">{item.food}</span>
                <span className="text-muted-foreground"> - {item.quantity}</span>
              </div>
            </li>
          ))}
        </ul>
      </Card>
      
      {/* Substitutions */}
      {option.substitutions && option.substitutions.length > 0 && (
        <Card className="cursor-pointer">
          <button
            onClick={() => setShowSubstitutions(!showSubstitutions)}
            className="w-full flex items-center justify-between"
          >
            <h3 className="font-semibold flex items-center gap-2">
              <span className="text-lg">🔄</span>
              Substituições
            </h3>
            <ChevronRight className={cn(
              'w-5 h-5 text-muted-foreground transition-transform',
              showSubstitutions && 'rotate-90'
            )} />
          </button>
          
          <AnimatePresence>
            {showSubstitutions && (
              <motion.ul
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="mt-3 space-y-3 overflow-hidden"
              >
                {option.substitutions.map((sub, i) => (
                  <li key={i} className="text-sm">
                    <p className="font-medium text-foreground">Substituir {sub.for}:</p>
                    <ul className="ml-4 mt-1 space-y-1">
                      {sub.options.map((opt, j) => (
                        <li key={j} className="text-muted-foreground">
                          • {opt.food} - {opt.quantity}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </Card>
      )}
      
      {/* Complete button */}
      <button
        onClick={onComplete}
        disabled={isCompleted}
        className={cn(
          'w-full py-4 rounded-2xl font-semibold transition-colors',
          isCompleted
            ? 'bg-leaf-500 text-white'
            : 'bg-primary text-white hover:bg-primary/90'
        )}
      >
        {isCompleted ? (
          <span className="flex items-center justify-center gap-2">
            <Check className="w-5 h-5" /> Refeição Concluída!
          </span>
        ) : (
          'Marcar como Concluído'
        )}
      </button>
    </div>
  );
}

// ============================================
// HELPERS
// ============================================

function getMealEmoji(id: string): string {
  const emojis: Record<string, string> = {
    breakfast: '☀️',
    lunch: '🍽️',
    snack: '🍎',
    dinner: '🌙',
    ceia: '🌟',
  };
  return emojis[id] || '🍽️';
}

function isMealCompleted(mealId: string, dailyCheck: any): boolean {
  const mealChecks: Record<string, string> = {
    breakfast: 'mealBreakfast',
    lunch: 'mealLunch',
    snack: 'mealSnack',
    dinner: 'mealDinner',
    ceia: 'mealCeia',
  };
  return dailyCheck[mealChecks[mealId]] || false;
}

function markMealCompleted(mealId: string, setDailyCheck: any): void {
  const mealChecks: Record<string, string> = {
    breakfast: 'mealBreakfast',
    lunch: 'mealLunch',
    snack: 'mealSnack',
    dinner: 'mealDinner',
    ceia: 'mealCeia',
  };
  setDailyCheck({ [mealChecks[mealId]]: true });
}

function getCompletedMealsCount(dailyCheck: any): number {
  return [
    dailyCheck.mealBreakfast,
    dailyCheck.mealLunch,
    dailyCheck.mealSnack,
    dailyCheck.mealDinner,
    dailyCheck.mealCeia,
  ].filter(Boolean).length;
}
