'use client';

// Quebrando Ciclo - Layout Principal
// Design estilo iOS com navegação por tabs

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Home, 
  Droplets, 
  Utensils, 
  BookOpen, 
  Heart,
  User,
  Sparkles,
  Plus,
  Minus
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAppStore } from '@/store';

// ============================================
// TIPOS
// ============================================

export type TabId = 'home' | 'phases' | 'recipes' | 'favorites' | 'profile';

interface Tab {
  id: TabId;
  label: string;
  icon: React.ReactNode;
  activeIcon: React.ReactNode;
}

// ============================================
// TABS CONFIG
// ============================================

const tabs: Tab[] = [
  {
    id: 'home',
    label: 'Início',
    icon: <Home className="w-6 h-6" />,
    activeIcon: <Home className="w-6 h-6" />,
  },
  {
    id: 'phases',
    label: 'Jornada',
    icon: <BookOpen className="w-6 h-6" />,
    activeIcon: <BookOpen className="w-6 h-6" />,
  },
  {
    id: 'recipes',
    label: 'Receitas',
    icon: <Utensils className="w-6 h-6" />,
    activeIcon: <Utensils className="w-6 h-6" />,
  },
  {
    id: 'favorites',
    label: 'Favoritos',
    icon: <Heart className="w-6 h-6" />,
    activeIcon: <Heart className="w-6 h-6" />,
  },
  {
    id: 'profile',
    label: 'Perfil',
    icon: <User className="w-6 h-6" />,
    activeIcon: <User className="w-6 h-6" />,
  },
];

// ============================================
// COMPONENTE DE NAVEGAÇÃO
// ============================================

interface BottomNavProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 safe-bottom">
      <div className="glass border-t border-border/50">
        <div className="max-w-lg mx-auto px-2">
          <div className="flex items-center justify-around py-2">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => onTabChange(tab.id)}
                  className={cn(
                    'flex flex-col items-center justify-center min-w-[60px] py-1 px-3 rounded-xl transition-all duration-200',
                    isActive 
                      ? 'text-primary' 
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  <motion.div
                    animate={isActive ? { scale: 1.1 } : { scale: 1 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                  >
                    {isActive ? tab.activeIcon : tab.icon}
                  </motion.div>
                  <span className="text-xs mt-1 font-medium">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}

// ============================================
// HEADER
// ============================================

interface HeaderProps {
  title?: string;
  showXP?: boolean;
  rightAction?: React.ReactNode;
}

export function Header({ title = 'Quebrando Ciclo', showXP = true, rightAction }: HeaderProps) {
  const stats = useAppStore((state) => state.stats);
  
  return (
    <header className="sticky top-0 z-40 safe-top">
      <div className="glass border-b border-border/50">
        <div className="max-w-lg mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🌱</span>
              <h1 className="text-lg font-semibold text-gradient">{title}</h1>
            </div>
            
            <div className="flex items-center gap-3">
              {showXP && (
                <div className="flex items-center gap-1.5 bg-primary/10 px-3 py-1.5 rounded-full">
                  <Sparkles className="w-4 h-4 text-primary" />
                  <span className="text-sm font-semibold text-primary">{stats.totalXP} XP</span>
                </div>
              )}
              {rightAction}
            </div>
          </div>
          
          {showXP && (
            <div className="mt-2 flex items-center gap-2">
              <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-gradient-to-r from-primary to-leaf-400 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.max(0, 100 - (stats.xpToNextLevel / (stats.level * 100)) * 100)}%` }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                />
              </div>
              <span className="text-xs text-muted-foreground">Nível {stats.level}</span>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

// ============================================
// LAYOUT PRINCIPAL
// ============================================

interface AppLayoutProps {
  children: React.ReactNode;
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
  headerTitle?: string;
  showHeader?: boolean;
  showXP?: boolean;
  headerRightAction?: React.ReactNode;
}

export function AppLayout({ 
  children, 
  activeTab, 
  onTabChange,
  headerTitle,
  showHeader = true,
  showXP = true,
  headerRightAction,
}: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {showHeader && (
        <Header 
          title={headerTitle} 
          showXP={showXP}
          rightAction={headerRightAction}
        />
      )}
      
      <main className="flex-1 pb-24 overflow-y-auto">
        <div className="max-w-lg mx-auto w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="px-4 py-4"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
      
      <BottomNav activeTab={activeTab} onTabChange={onTabChange} />
    </div>
  );
}

// ============================================
// CARD BASE - CORRIGIDO (sem button aninhado)
// ============================================

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  animated?: boolean;
}

export function Card({ children, className, onClick, animated = true }: CardProps) {
  // Se tem onClick, usa div com role button em vez de button
  // Isso evita o problema de botões aninhados
  if (onClick) {
    return (
      <div
        onClick={onClick}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onClick();
          }
        }}
        role="button"
        tabIndex={0}
        className={cn(
          'bg-card rounded-2xl p-4 border border-border/50 shadow-soft',
          'transition-all duration-200 cursor-pointer',
          'hover:shadow-elevated active:scale-[0.98]',
          'focus:outline-none focus:ring-2 focus:ring-primary/50',
          className
        )}
      >
        {children}
      </div>
    );
  }
  
  return (
    <div
      className={cn(
        'bg-card rounded-2xl p-4 border border-border/50 shadow-soft',
        className
      )}
    >
      {children}
    </div>
  );
}

// ============================================
// BADGE
// ============================================

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'info';
  className?: string;
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  const variants = {
    default: 'bg-muted text-muted-foreground',
    success: 'bg-leaf-100 text-leaf-700 dark:bg-leaf-900/30 dark:text-leaf-400',
    warning: 'bg-coral-100 text-coral-700 dark:bg-coral-900/30 dark:text-coral-400',
    info: 'bg-water-100 text-water-700 dark:bg-water-900/30 dark:text-water-400',
  };
  
  return (
    <span className={cn(
      'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
      variants[variant],
      className
    )}>
      {children}
    </span>
  );
}

// ============================================
// PROGRESS RING
// ============================================

interface ProgressRingProps {
  progress: number;
  size?: number;
  strokeWidth?: number;
  children?: React.ReactNode;
  className?: string;
}

export function ProgressRing({ 
  progress, 
  size = 80, 
  strokeWidth = 6,
  children,
  className 
}: ProgressRingProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const clampedProgress = Math.max(0, Math.min(100, progress));
  const offset = circumference - (clampedProgress / 100) * circumference;
  
  return (
    <div className={cn('relative inline-flex items-center justify-center', className)}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          className="fill-none stroke-muted"
          strokeWidth={strokeWidth}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          className="fill-none stroke-primary"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          style={{ strokeDasharray: circumference }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        {children}
      </div>
    </div>
  );
}

// ============================================
// EMPTY STATE
// ============================================

interface EmptyStateProps {
  icon?: React.ReactNode;
  emoji?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export function EmptyState({ icon, emoji, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      {emoji ? (
        <span className="text-6xl mb-4">{emoji}</span>
      ) : icon ? (
        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4 text-muted-foreground">
          {icon}
        </div>
      ) : null}
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      {description && (
        <p className="text-muted-foreground text-sm mb-4 max-w-xs">{description}</p>
      )}
      {action}
    </div>
  );
}

// ============================================
// CONFETTI ANIMATION
// ============================================

export function Confetti({ show }: { show: boolean }) {
  if (!show) return null;
  
  return (
    <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center">
      <motion.div
        initial={{ scale: 0, rotate: 0 }}
        animate={{ scale: [0, 1.2, 1], rotate: [0, 180, 360] }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="text-6xl"
      >
        🎉
      </motion.div>
    </div>
  );
}

// ============================================
// TOAST NOTIFICATION
// ============================================

export function Toast() {
  const toast = useAppStore((state) => state.toast);
  
  if (!toast) return null;
  
  const bgColors = {
    success: 'bg-leaf-500',
    error: 'bg-destructive',
    info: 'bg-water-500',
  };
  
  return (
    <AnimatePresence>
      <motion.div
        key={toast.message}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 50 }}
        className={cn(
          'fixed bottom-28 left-1/2 -translate-x-1/2 z-50',
          'px-4 py-2 rounded-full text-white text-sm font-medium shadow-lg',
          bgColors[toast.type]
        )}
      >
        {toast.message}
      </motion.div>
    </AnimatePresence>
  );
}

// ============================================
// WATER QUICK ACTION COMPONENT
// ============================================

interface WaterQuickActionProps {
  onNavigate?: () => void;
}

export function WaterQuickAction({ onNavigate }: WaterQuickActionProps) {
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
      
      <div className="flex-1 text-center">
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
  );
}
