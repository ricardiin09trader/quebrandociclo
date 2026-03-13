'use client';

// Quebrando Ciclo - Juices Screen
// 10 sucos detox com benefícios

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ChevronLeft, Clock, Sparkles } from 'lucide-react';
import { Card, Badge, EmptyState } from './SafeArea';
import { juices, Juice } from '@/data/juices';
import { useAppStore } from '@/store';
import { cn } from '@/lib/utils';

// ============================================
// JUICES SCREEN
// ============================================

export function JuicesScreen() {
  const [selectedJuice, setSelectedJuice] = useState<Juice | null>(null);
  const favorites = useAppStore((state) => state.favorites);
  const addFavorite = useAppStore((state) => state.addFavorite);
  const removeFavorite = useAppStore((state) => state.removeFavorite);
  
  if (selectedJuice) {
    const isFavorite = favorites.some(f => f.juiceId === selectedJuice.id);
    
    return (
      <JuiceDetailScreen
        juice={selectedJuice}
        isFavorite={isFavorite}
        onToggleFavorite={() => {
          if (isFavorite) {
            removeFavorite({ juiceId: selectedJuice.id });
          } else {
            addFavorite({ juiceId: selectedJuice.id });
          }
        }}
        onBack={() => setSelectedJuice(null)}
      />
    );
  }
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold mb-2">Sucos Detox</h2>
        <p className="text-sm text-muted-foreground">
          10 sucos nutritivos para sua jornada
        </p>
      </div>
      
      {/* Juice List */}
      <div className="space-y-4">
        {juices.map((juice, index) => {
          const isFavorite = favorites.some(f => f.juiceId === juice.id);
          
          return (
            <motion.div
              key={juice.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card
                onClick={() => setSelectedJuice(juice)}
                className="flex items-center gap-4"
              >
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-green-100 to-water-100 dark:from-green-900/30 dark:to-water-900/30 flex items-center justify-center text-3xl">
                  🥤
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold">{juice.name}</h3>
                  <p className="text-xs text-muted-foreground line-clamp-1 mt-1">
                    {juice.description}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    {juice.tags.slice(0, 2).map(tag => (
                      <Badge key={tag} variant="info" className="text-xs">{tag}</Badge>
                    ))}
                  </div>
                </div>
                <Heart className={cn(
                  'w-5 h-5',
                  isFavorite ? 'text-coral-500 fill-current' : 'text-muted-foreground'
                )} />
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

// ============================================
// JUICE DETAIL SCREEN
// ============================================

interface JuiceDetailScreenProps {
  juice: Juice;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onBack: () => void;
}

function JuiceDetailScreen({ juice, isFavorite, onToggleFavorite, onBack }: JuiceDetailScreenProps) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
          <ChevronLeft className="w-5 h-5" />
          <span>Voltar</span>
        </button>
        <button
          onClick={onToggleFavorite}
          className={cn(
            'flex items-center gap-1 px-3 py-1.5 rounded-full text-sm transition-colors',
            isFavorite 
              ? 'bg-coral-100 text-coral-600 dark:bg-coral-900/30 dark:text-coral-400' 
              : 'bg-muted text-muted-foreground'
          )}
        >
          <Heart className={cn('w-4 h-4', isFavorite && 'fill-current')} />
          {isFavorite ? 'Favorito' : 'Salvar'}
        </button>
      </div>
      
      {/* Hero */}
      <div className="aspect-video bg-gradient-to-br from-green-100 to-water-100 dark:from-green-900/30 dark:to-water-900/30 rounded-2xl flex items-center justify-center">
        <span className="text-8xl">🥤</span>
      </div>
      
      {/* Title & Info */}
      <div>
        <h2 className="text-xl font-bold">{juice.name}</h2>
        <p className="text-sm text-muted-foreground mt-1">{juice.description}</p>
        
        {juice.prepTime && (
          <div className="flex items-center gap-1 mt-3 text-sm text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span>{juice.prepTime} minutos de preparo</span>
          </div>
        )}
      </div>
      
      {/* Benefits */}
      <Card className="bg-gradient-to-br from-leaf-50 to-water-50 dark:from-leaf-900/20 dark:to-water-900/20 border-leaf-200/50">
        <h3 className="font-semibold mb-3 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary" />
          Benefícios
        </h3>
        <ul className="space-y-2">
          {juice.benefits.map((benefit, i) => (
            <li key={i} className="flex items-start gap-2 text-sm">
              <span className="text-primary">✓</span>
              {benefit}
            </li>
          ))}
        </ul>
      </Card>
      
      {/* Ingredients */}
      <Card>
        <h3 className="font-semibold mb-3 flex items-center gap-2">
          <span className="text-lg">🥬</span>
          Ingredientes
        </h3>
        <ul className="space-y-2">
          {juice.ingredients.map((ingredient, i) => (
            <li key={i} className="flex items-start gap-2 text-sm">
              <span className="text-primary">•</span>
              {ingredient}
            </li>
          ))}
        </ul>
      </Card>
      
      {/* Instructions */}
      <Card>
        <h3 className="font-semibold mb-3 flex items-center gap-2">
          <span className="text-lg">👨‍🍳</span>
          Modo de Preparo
        </h3>
        <ol className="space-y-3">
          {juice.instructions.map((step, i) => (
            <li key={i} className="flex gap-3 text-sm">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-semibold flex items-center justify-center">
                {i + 1}
              </span>
              <span className="text-muted-foreground">{step}</span>
            </li>
          ))}
        </ol>
      </Card>
      
      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {juice.tags.map(tag => (
          <Badge key={tag} variant="info">{tag}</Badge>
        ))}
      </div>
    </div>
  );
}
