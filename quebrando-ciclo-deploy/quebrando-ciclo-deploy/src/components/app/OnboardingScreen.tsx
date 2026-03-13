'use client';

// Quebrando Ciclo - Onboarding Screen
// Fluxo de cadastro simplificado para novos usuários

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, Target, Droplets, Sparkles } from 'lucide-react';
import { Card, Badge } from './SafeArea';
import { useAppStore } from '@/store';
import { cn } from '@/lib/utils';

// ============================================
// ONBOARDING SCREEN
// ============================================

interface OnboardingScreenProps {
  onComplete: () => void;
}

export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [goalWeight, setGoalWeight] = useState('');
  
  const setUser = useAppStore((state) => state.setUser);
  const addXP = useAppStore((state) => state.addXP);
  
  // Calcular meta de água
  const waterGoal = weight ? Math.round(parseFloat(weight) * 35) : 2000;
  
  const steps = [
    // 0: Welcome
    {
      emoji: '🌱',
      title: 'Bem-vinda ao Quebrando Ciclo!',
      subtitle: 'Você está prestes a começar uma jornada de transformação',
      content: (
        <div className="space-y-6 text-center">
          <p className="text-muted-foreground leading-relaxed">
            Este app foi criado para ajudar você a alcançar seus objetivos 
            de forma saudável, <strong className="text-primary">sem dietas restritivas</strong> e 
            com muito autocuidado.
          </p>
          <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="text-center">
              <span className="text-3xl block mb-2">🧠</span>
              <span className="text-xs text-muted-foreground">Mentalidade</span>
            </div>
            <div className="text-center">
              <span className="text-3xl block mb-2">🥗</span>
              <span className="text-xs text-muted-foreground">Alimentação</span>
            </div>
            <div className="text-center">
              <span className="text-3xl block mb-2">🏆</span>
              <span className="text-xs text-muted-foreground">Gamificação</span>
            </div>
          </div>
        </div>
      ),
    },
    // 1: Name
    {
      emoji: '✨',
      title: 'Como posso te chamar?',
      subtitle: 'Vamos personalizar sua experiência',
      content: (
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Seu nome</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Digite seu primeiro nome"
              className="w-full px-4 py-4 rounded-2xl bg-background border border-input focus:outline-none focus:ring-2 focus:ring-primary text-lg"
              autoFocus
            />
          </div>
          <p className="text-sm text-muted-foreground text-center">
            Usei seu nome para criar uma experiência mais pessoal 💚
          </p>
        </div>
      ),
    },
    // 2: Weight & Height
    {
      emoji: '📊',
      title: 'Vamos conhecer você melhor',
      subtitle: 'Essas informações nos ajudam a personalizar seu plano',
      content: (
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Peso atual (kg)</label>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="Ex: 70"
              className="w-full px-4 py-4 rounded-2xl bg-background border border-input focus:outline-none focus:ring-2 focus:ring-primary text-lg"
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-2 block">Altura (cm)</label>
            <input
              type="number"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              placeholder="Ex: 165"
              className="w-full px-4 py-4 rounded-2xl bg-background border border-input focus:outline-none focus:ring-2 focus:ring-primary text-lg"
            />
          </div>
        </div>
      ),
    },
    // 3: Goal Weight
    {
      emoji: '🎯',
      title: 'Qual é sua meta de peso?',
      subtitle: 'Defina um objetivo realista para sua jornada',
      content: (
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Peso desejado (kg)</label>
            <input
              type="number"
              value={goalWeight}
              onChange={(e) => setGoalWeight(e.target.value)}
              placeholder="Ex: 60"
              className="w-full px-4 py-4 rounded-2xl bg-background border border-input focus:outline-none focus:ring-2 focus:ring-primary text-lg"
            />
          </div>
          {weight && goalWeight && (
            <div className="p-4 rounded-2xl bg-gradient-to-r from-leaf-50 to-sand-50 dark:from-leaf-900/20 dark:to-sand-900/20 border border-leaf-200/50">
              <div className="flex items-center gap-3">
                <Droplets className="w-6 h-6 text-water-500" />
                <div>
                  <p className="text-sm font-medium">Sua meta de água diária</p>
                  <p className="text-2xl font-bold text-water-500">{waterGoal}ml</p>
                  <p className="text-xs text-muted-foreground">Calculado com base no seu peso</p>
                </div>
              </div>
            </div>
          )}
        </div>
      ),
    },
    // 4: Ready
    {
      emoji: '🚀',
      title: 'Tudo pronto!',
      subtitle: 'Sua jornada começa agora',
      content: (
        <div className="space-y-6 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200 }}
            className="text-7xl"
          >
            💚
          </motion.div>
          <p className="text-muted-foreground">
            Parabéns por dar o primeiro passo, <strong className="text-primary">{name || 'amiga'}</strong>! 
            Você ganhou <strong className="text-primary">50 XP</strong> de boas-vindas.
          </p>
          <Card className="bg-gradient-to-br from-leaf-50 to-sand-50 dark:from-leaf-900/20 dark:to-sand-900/20 border-leaf-200/50">
            <p className="text-sm italic font-medium text-leaf-700 dark:text-leaf-400">
              "Você não está de dieta. Você está quebrando um ciclo." ✨
            </p>
          </Card>
          <div className="p-4 rounded-2xl bg-muted/50">
            <p className="text-xs text-muted-foreground">
              💡 <strong>Dica:</strong> Para uma melhor experiência, você pode instalar este app na tela inicial do seu celular. O app funciona offline!
            </p>
          </div>
        </div>
      ),
    },
  ];
  
  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      // Salvar usuário
      setUser({
        id: 'user-' + Date.now(),
        email: '',
        name,
        weight: weight ? parseFloat(weight) : null,
        height: height ? parseFloat(height) : null,
        goalWeight: goalWeight ? parseFloat(goalWeight) : null,
        objective: 'emagrecer',
        waterGoal,
        darkMode: false,
        age: null,
      });
      addXP(50);
      onComplete();
    }
  };
  
  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1);
    }
  };
  
  const canProceed = () => {
    if (step === 1) return name.trim().length >= 2;
    return true;
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-leaf-50 via-background to-sand-50 dark:from-leaf-900/10 dark:via-background dark:to-sand-900/10 flex flex-col">
      {/* Progress bar */}
      <div className="pt-12 px-6">
        <div className="h-1.5 bg-muted rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-primary to-leaf-400 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${((step + 1) / steps.length) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
        <div className="flex justify-between mt-2">
          <span className="text-xs text-muted-foreground">Passo {step + 1} de {steps.length}</span>
          <span className="text-xs text-muted-foreground">{Math.round(((step + 1) / steps.length) * 100)}%</span>
        </div>
      </div>
      
      {/* Content */}
      <div className="flex-1 flex items-center justify-center p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="w-full max-w-md"
          >
            <div className="text-center mb-8">
              <motion.span 
                key={steps[step].emoji}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="text-6xl block mb-4"
              >
                {steps[step].emoji}
              </motion.span>
              <h1 className="text-2xl font-bold mb-2">{steps[step].title}</h1>
              <p className="text-muted-foreground">{steps[step].subtitle}</p>
            </div>
            
            {steps[step].content}
          </motion.div>
        </AnimatePresence>
      </div>
      
      {/* Navigation */}
      <div className="p-6 safe-bottom">
        <div className="max-w-md mx-auto flex gap-4">
          {step > 0 && (
            <button
              onClick={handleBack}
              className="flex-1 py-4 rounded-2xl border border-border font-medium text-muted-foreground hover:bg-muted transition-colors"
            >
              Voltar
            </button>
          )}
          <button
            onClick={handleNext}
            disabled={!canProceed()}
            className={cn(
              'flex-1 py-4 rounded-2xl font-semibold transition-all',
              canProceed()
                ? 'bg-gradient-to-r from-primary to-leaf-600 text-white hover:shadow-lg active:scale-[0.98]'
                : 'bg-muted text-muted-foreground cursor-not-allowed'
            )}
          >
            {step === steps.length - 1 ? 'Começar Jornada 💚' : 'Continuar'}
          </button>
        </div>
      </div>
    </div>
  );
}
