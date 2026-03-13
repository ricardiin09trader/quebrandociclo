'use client';

// Quebrando Ciclo - Favorites Screen
// Receitas e sucos favoritos

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, ChevronLeft, Clock, Flame } from 'lucide-react';
import { Card, Badge, EmptyState } from './SafeArea';
import { recipes, getRecipeById } from '@/data/recipes';
import { juices, getJuiceById } from '@/data/juices';
import { useAppStore } from '@/store';
import { cn } from '@/lib/utils';

// ============================================
// FAVORITES SCREEN
// ============================================

export function FavoritesScreen() {
  const favorites = useAppStore((state) => state.favorites);
  const removeFavorite = useAppStore((state) => state.removeFavorite);
  const [activeTab, setActiveTab] = useState<'recipes' | 'juices'>('recipes');
  
  // Filtrar favoritos por tipo
  const recipeFavorites = favorites.filter(f => f.recipeId);
  const juiceFavorites = favorites.filter(f => f.juiceId);
  
  const favoriteRecipes = recipeFavorites
    .map(f => getRecipeById(f.recipeId!))
    .filter(Boolean);
  
  const favoriteJuices = juiceFavorites
    .map(f => getJuiceById(f.juiceId!))
    .filter(Boolean);
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold mb-2">Meus Favoritos</h2>
        <p className="text-sm text-muted-foreground">
          Suas receitas e sucos preferidos
        </p>
      </div>
      
      {/* Tabs */}
      <div className="flex gap-2 p-1 bg-muted rounded-xl">
        <button
          onClick={() => setActiveTab('recipes')}
          className={cn(
            'flex-1 py-2 rounded-lg text-sm font-medium transition-colors',
            activeTab === 'recipes' 
              ? 'bg-card text-foreground shadow-sm' 
              : 'text-muted-foreground'
          )}
        >
          🍳 Receitas ({favoriteRecipes.length})
        </button>
        <button
          onClick={() => setActiveTab('juices')}
          className={cn(
            'flex-1 py-2 rounded-lg text-sm font-medium transition-colors',
            activeTab === 'juices' 
              ? 'bg-card text-foreground shadow-sm' 
              : 'text-muted-foreground'
          )}
        >
          🥤 Sucos ({favoriteJuices.length})
        </button>
      </div>
      
      {/* Content */}
      {activeTab === 'recipes' ? (
        favoriteRecipes.length === 0 ? (
          <EmptyState
            emoji="🥗"
            title="Nenhuma receita favorita"
            description="Explore as receitas e salve suas preferidas!"
          />
        ) : (
          <div className="space-y-3">
            {favoriteRecipes.map((recipe, index) => (
              <motion.div
                key={recipe!.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-leaf-100 to-sand-100 dark:from-leaf-900/30 dark:to-sand-900/30 flex items-center justify-center text-3xl">
                    {getCategoryEmoji(recipe!.category)}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold">{recipe!.name}</h3>
                    <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                      <span>{recipe!.calories} kcal</span>
                      {recipe!.prepTime && <span>• {recipe!.prepTime}min</span>}
                    </div>
                  </div>
                  <button
                    onClick={() => removeFavorite({ recipeId: recipe!.id })}
                    className="p-2 rounded-full bg-coral-100 text-coral-500 dark:bg-coral-900/30"
                  >
                    <Heart className="w-5 h-5 fill-current" />
                  </button>
                </Card>
              </motion.div>
            ))}
          </div>
        )
      ) : (
        favoriteJuices.length === 0 ? (
          <EmptyState
            emoji="🥤"
            title="Nenhum suco favorito"
            description="Explore os sucos detox e salve seus preferidos!"
          />
        ) : (
          <div className="space-y-3">
            {favoriteJuices.map((juice, index) => (
              <motion.div
                key={juice!.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-green-100 to-water-100 dark:from-green-900/30 dark:to-water-900/30 flex items-center justify-center text-3xl">
                    🥤
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold">{juice!.name}</h3>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-1">
                      {juice!.benefits[0]}
                    </p>
                  </div>
                  <button
                    onClick={() => removeFavorite({ juiceId: juice!.id })}
                    className="p-2 rounded-full bg-coral-100 text-coral-500 dark:bg-coral-900/30"
                  >
                    <Heart className="w-5 h-5 fill-current" />
                  </button>
                </Card>
              </motion.div>
            ))}
          </div>
        )
      )}
    </div>
  );
}

// Helper
function getCategoryEmoji(category: string): string {
  const emojis: Record<string, string> = {
    cafe_salgado: '🍳',
    cafe_doce: '🥞',
    principal: '🍽️',
    lanche_doce: '🍰',
    lanche_salgado: '🥪',
    vegetariana: '🥗',
    proteina: '🥩',
    sopa: '🥣',
  };
  return emojis[category] || '🍳';
}
