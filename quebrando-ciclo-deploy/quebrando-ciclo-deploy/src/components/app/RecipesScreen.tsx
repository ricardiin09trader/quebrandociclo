'use client';

// Quebrando Ciclo - Recipes Screen
// 30 receitas organizadas por categoria

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  Heart, 
  ChevronLeft,
  Clock,
  Users,
  Flame,
  ChefHat
} from 'lucide-react';
import { Card, Badge, EmptyState } from './SafeArea';
import { recipes, categoryLabels, Recipe, RecipeCategory, getRecipeById } from '@/data/recipes';
import { useAppStore } from '@/store';
import { cn } from '@/lib/utils';

// ============================================
// RECIPES SCREEN
// ============================================

export function RecipesScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<RecipeCategory | 'all'>('all');
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const favorites = useAppStore((state) => state.favorites);
  const addFavorite = useAppStore((state) => state.addFavorite);
  const removeFavorite = useAppStore((state) => state.removeFavorite);
  const addXP = useAppStore((state) => state.addXP);
  
  // Receita selecionada
  if (selectedRecipe) {
    const isFavorite = favorites.some(f => f.recipeId === selectedRecipe.id);
    
    return (
      <RecipeDetailScreen
        recipe={selectedRecipe}
        isFavorite={isFavorite}
        onToggleFavorite={() => {
          if (isFavorite) {
            removeFavorite({ recipeId: selectedRecipe.id });
          } else {
            addFavorite({ recipeId: selectedRecipe.id });
          }
        }}
        onBack={() => setSelectedRecipe(null)}
      />
    );
  }
  
  // Filtrar receitas
  const filteredRecipes = recipes.filter(recipe => {
    const matchesSearch = recipe.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      recipe.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || recipe.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold mb-2">Receitas Saudáveis</h2>
        <p className="text-sm text-muted-foreground">
          30 receitas deliciosas para sua jornada
        </p>
      </div>
      
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <input
          type="text"
          placeholder="Buscar receitas..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-3 rounded-xl bg-card border border-input focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>
      
      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
        <CategoryChip
          label="Todas"
          emoji="🍽️"
          active={selectedCategory === 'all'}
          onClick={() => setSelectedCategory('all')}
        />
        {Object.entries(categoryLabels).map(([key, label]) => (
          <CategoryChip
            key={key}
            label={label.replace(/^[^\s]+\s/, '')}
            emoji={label.split(' ')[0]}
            active={selectedCategory === key}
            onClick={() => setSelectedCategory(key as RecipeCategory)}
          />
        ))}
      </div>
      
      {/* Recipes Grid */}
      {filteredRecipes.length === 0 ? (
        <EmptyState
          emoji="🔍"
          title="Nenhuma receita encontrada"
          description="Tente buscar por outro termo ou categoria"
        />
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {filteredRecipes.map((recipe, index) => {
            const isFavorite = favorites.some(f => f.recipeId === recipe.id);
            return (
              <motion.div
                key={recipe.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <RecipeCard
                  recipe={recipe}
                  isFavorite={isFavorite}
                  onClick={() => setSelectedRecipe(recipe)}
                  onToggleFavorite={(e) => {
                    e.stopPropagation();
                    if (isFavorite) {
                      removeFavorite({ recipeId: recipe.id });
                    } else {
                      addFavorite({ recipeId: recipe.id });
                    }
                  }}
                />
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ============================================
// RECIPE CARD - CORRIGIDO (sem button aninhado)
// ============================================

interface RecipeCardProps {
  recipe: Recipe;
  isFavorite: boolean;
  onClick: () => void;
  onToggleFavorite: (e: React.MouseEvent) => void;
}

function RecipeCard({ recipe, isFavorite, onClick, onToggleFavorite }: RecipeCardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'bg-card rounded-2xl border border-border/50 shadow-soft overflow-hidden',
        'transition-all duration-200 cursor-pointer',
        'hover:shadow-elevated active:scale-[0.98]'
      )}
    >
      {/* Image placeholder */}
      <div className="aspect-square bg-gradient-to-br from-leaf-100 to-sand-100 dark:from-leaf-900/30 dark:to-sand-900/30 flex items-center justify-center relative">
        <span className="text-5xl">{getCategoryEmoji(recipe.category)}</span>
        <button
          onClick={onToggleFavorite}
          className={cn(
            'absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center transition-colors z-10',
            isFavorite 
              ? 'bg-coral-100 text-coral-500' 
              : 'bg-white/80 dark:bg-black/30 text-muted-foreground'
          )}
        >
          <Heart className={cn('w-4 h-4', isFavorite && 'fill-current')} />
        </button>
      </div>
      
      {/* Info */}
      <div className="p-3">
        <h3 className="font-semibold text-sm line-clamp-1">{recipe.name}</h3>
        <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Flame className="w-3 h-3" />
            {recipe.calories} kcal
          </span>
          {recipe.prepTime && (
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {recipe.prepTime}min
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================
// RECIPE DETAIL SCREEN
// ============================================

interface RecipeDetailScreenProps {
  recipe: Recipe;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onBack: () => void;
}

function RecipeDetailScreen({ recipe, isFavorite, onToggleFavorite, onBack }: RecipeDetailScreenProps) {
  const addXP = useAppStore((state) => state.addXP);
  const [added, setAdded] = useState(false);
  
  return (
    <div className="space-y-6 pb-24">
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
      <div className="aspect-video bg-gradient-to-br from-leaf-100 to-sand-100 dark:from-leaf-900/30 dark:to-sand-900/30 rounded-2xl flex items-center justify-center">
        <span className="text-8xl">{getCategoryEmoji(recipe.category)}</span>
      </div>
      
      {/* Title & Info */}
      <div>
        <h2 className="text-xl font-bold">{recipe.name}</h2>
        <p className="text-sm text-muted-foreground mt-1">{recipe.description}</p>
        
        <div className="flex items-center gap-4 mt-4">
          <div className="flex items-center gap-1 text-sm">
            <Flame className="w-4 h-4 text-coral-500" />
            <span className="font-medium">{recipe.calories}</span>
            <span className="text-muted-foreground">kcal</span>
          </div>
          {recipe.prepTime && (
            <div className="flex items-center gap-1 text-sm">
              <Clock className="w-4 h-4 text-water-500" />
              <span className="font-medium">{recipe.prepTime}</span>
              <span className="text-muted-foreground">min</span>
            </div>
          )}
          <div className="flex items-center gap-1 text-sm">
            <Users className="w-4 h-4 text-leaf-500" />
            <span className="font-medium">{recipe.servings}</span>
            <span className="text-muted-foreground">porção</span>
          </div>
        </div>
        
        {/* Macros */}
        <div className="flex gap-2 mt-4">
          {recipe.protein && (
            <Badge variant="info">{recipe.protein}g proteína</Badge>
          )}
          {recipe.carbs && (
            <Badge>{recipe.carbs}g carbs</Badge>
          )}
          {recipe.fat && (
            <Badge variant="warning">{recipe.fat}g gordura</Badge>
          )}
        </div>
      </div>
      
      {/* Ingredients */}
      <Card>
        <h3 className="font-semibold mb-3 flex items-center gap-2">
          <span className="text-lg">🥗</span>
          Ingredientes
        </h3>
        <ul className="space-y-2">
          {recipe.ingredients.map((ingredient, i) => (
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
          {recipe.instructions.map((step, i) => (
            <li key={i} className="flex gap-3 text-sm">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-semibold flex items-center justify-center">
                {i + 1}
              </span>
              <span className="text-muted-foreground">{step}</span>
            </li>
          ))}
        </ol>
      </Card>
      
      {/* Add to Day Button */}
      <div className="fixed bottom-28 left-0 right-0 px-4">
        <div className="max-w-lg mx-auto">
          <button
            onClick={() => {
              if (!added) {
                setAdded(true);
                addXP(10);
              }
            }}
            className={cn(
              'w-full py-4 rounded-2xl font-semibold text-white transition-all',
              added 
                ? 'bg-leaf-500' 
                : 'bg-primary hover:bg-primary/90'
            )}
          >
            {added ? (
              <span className="flex items-center justify-center gap-2">
                <span>✓</span> Adicionado ao Meu Dia!
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                <ChefHat className="w-5 h-5" />
                Adicionar ao Meu Dia
              </span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================
// CATEGORY CHIP
// ============================================

function CategoryChip({ 
  label, 
  emoji, 
  active, 
  onClick 
}: { 
  label: string; 
  emoji: string; 
  active: boolean; 
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex-shrink-0 px-3 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap',
        active 
          ? 'bg-primary text-white' 
          : 'bg-muted text-muted-foreground hover:bg-muted/80'
      )}
    >
      <span className="mr-1">{emoji}</span>
      {label}
    </button>
  );
}

// ============================================
// HELPERS
// ============================================

function getCategoryEmoji(category: RecipeCategory): string {
  const emojis: Record<RecipeCategory, string> = {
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
