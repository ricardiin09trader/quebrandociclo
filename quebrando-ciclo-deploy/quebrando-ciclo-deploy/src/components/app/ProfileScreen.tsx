'use client';

// Quebrando Ciclo - Profile Screen
// Perfil, stats, conquistas e configurações

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Award, 
  TrendingUp, 
  Target,
  Moon,
  Sun,
  ChevronRight,
  ChevronLeft,
  Scale,
  Smartphone,
  Check,
  RotateCcw,
  AlertTriangle
} from 'lucide-react';
import { Card, Badge, ProgressRing, EmptyState } from './SafeArea';
import { InstallModal } from './InstallPrompt';
import { useAppStore, availableAchievements } from '@/store';
import { cn } from '@/lib/utils';

// ============================================
// PROFILE SCREEN
// ============================================

interface ProfileScreenProps {
  onNavigate?: (tab: 'phases' | 'recipes' | 'favorites') => void;
}

export function ProfileScreen({ onNavigate }: ProfileScreenProps) {
  const user = useAppStore((state) => state.user);
  const stats = useAppStore((state) => state.stats);
  const progress = useAppStore((state) => state.progress);
  const userAchievements = useAppStore((state) => state.achievements);
  const weightHistory = useAppStore((state) => state.weightHistory);
  const addWeight = useAppStore((state) => state.addWeight);
  const setUser = useAppStore((state) => state.setUser);
  const setShowOnboarding = useAppStore((state) => state.setShowOnboarding);
  
  const [showAchievements, setShowAchievements] = useState(false);
  const [showWeightLog, setShowWeightLog] = useState(false);
  const [showInstallGuide, setShowInstallGuide] = useState(false);
  const [showConquistas, setShowConquistas] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  
  // Função para reiniciar o app
  const handleReset = () => {
    // Limpar localStorage
    localStorage.removeItem('quebrando-ciclo-v4');
    localStorage.removeItem('quebrando-ciclo-v3');
    localStorage.removeItem('quebrando-ciclo-v2');
    localStorage.removeItem('quebrando-ciclo-storage');
    localStorage.removeItem('install-prompt-dismissed');
    
    // Recarregar a página para resetar o estado
    window.location.reload();
  };
  
  // Calcular IMC se tiver dados
  const bmi = user?.weight && user?.height 
    ? (user.weight / Math.pow(user.height / 100, 2)).toFixed(1)
    : null;
  
  // Tela de conquistas detalhadas
  if (showConquistas) {
    return (
      <ConquistasScreen onBack={() => setShowConquistas(false)} />
    );
  }
  
  // Tela de achievements antiga
  if (showAchievements) {
    return (
      <AchievementsScreen onBack={() => setShowAchievements(false)} />
    );
  }
  
  // Tela de peso
  if (showWeightLog) {
    return (
      <WeightLogScreen onBack={() => setShowWeightLog(false)} />
    );
  }
  
  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-leaf-600 mx-auto flex items-center justify-center text-white text-4xl font-bold mb-4">
          {user?.name?.[0]?.toUpperCase() || '👤'}
        </div>
        <h2 className="text-xl font-bold">{user?.name || 'Quebrando Ciclo'}</h2>
        <p className="text-sm text-muted-foreground">{user?.email}</p>
      </motion.div>
      
      {/* Stats Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="p-6">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <ProgressRing 
                progress={Math.max(0, 100 - (stats.xpToNextLevel / (stats.level * 100)) * 100)} 
                size={60}
              >
                <span className="text-lg font-bold text-primary">{stats.level}</span>
              </ProgressRing>
              <p className="text-xs text-muted-foreground mt-1">Nível</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-coral-500">{stats.currentStreak}</div>
              <p className="text-xs text-muted-foreground mt-1">Dias Seguidos</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-leaf-500">{stats.totalXP}</div>
              <p className="text-xs text-muted-foreground mt-1">XP Total</p>
            </div>
          </div>
        </Card>
      </motion.div>
      
      {/* Body Stats */}
      {user?.weight && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card 
            onClick={() => setShowWeightLog(true)}
            className="flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-water-100 dark:bg-water-900/30 flex items-center justify-center">
                <Scale className="w-6 h-6 text-water-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Peso Atual</p>
                <p className="text-xl font-bold">{user.weight} kg</p>
                {bmi && (
                  <Badge variant="info" className="mt-1">IMC: {bmi}</Badge>
                )}
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </Card>
        </motion.div>
      )}
      
      {/* Menu Items */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="space-y-3"
      >
        <MenuItem
          emoji="🏆"
          title="Conquistas"
          description={`${userAchievements.length} de ${availableAchievements.length} desbloqueadas`}
          onClick={() => setShowConquistas(true)}
        />
        
        <MenuItem
          emoji="📊"
          title="Evolução de Peso"
          description="Acompanhe seu progresso"
          onClick={() => setShowWeightLog(true)}
        />
        
        <MenuItem
          emoji="🎯"
          title="Minha Meta"
          description={user?.goalWeight ? `Objetivo: ${user.goalWeight} kg` : 'Definir meta de peso'}
          onClick={() => setShowWeightLog(true)}
        />
        
        <MenuItem
          emoji="📲"
          title="Instalar o App"
          description="Acesse offline da tela inicial"
          onClick={() => setShowInstallGuide(true)}
        />
        
        <MenuItem
          emoji="🔄"
          title="Reiniciar App"
          description="Apagar todos os dados e recomeçar"
          onClick={() => setShowResetConfirm(true)}
          danger
        />
      </motion.div>
      
      {/* Modal de confirmação de reset */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-card rounded-3xl p-6 max-w-sm w-full shadow-2xl"
          >
            <div className="text-center mb-6">
              <div className="w-16 h-16 rounded-full bg-coral-100 dark:bg-coral-900/30 flex items-center justify-center mx-auto mb-4">
                <AlertTriangle className="w-8 h-8 text-coral-500" />
              </div>
              <h3 className="text-xl font-bold mb-2">Tem certeza?</h3>
              <p className="text-muted-foreground text-sm">
                Esta ação vai apagar todos os seus dados, incluindo progresso, conquistas e favoritos. 
                <strong className="text-coral-500"> Não é possível desfazer!</strong>
              </p>
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={() => setShowResetConfirm(false)}
                className="flex-1 py-3 rounded-xl border border-border font-medium hover:bg-muted transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={handleReset}
                className="flex-1 py-3 rounded-xl bg-coral-500 text-white font-semibold hover:bg-coral-600 transition-colors"
              >
                Reiniciar
              </button>
            </div>
          </motion.div>
        </div>
      )}
      
      {/* Phase Progress */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h3 className="font-semibold mb-3">Progresso nas Fases</h3>
        <div className="space-y-2">
          {['Mentalidade', 'Hidratação', 'Plano Alimentar', 'Receitas', 'Sucos Detox'].map((phase, i) => {
            const phaseProgress = (progress as any)[`phase${i + 1}Progress`] || 0;
            const isCompleted = (progress as any)[`phase${i + 1}Completed`];
            
            return (
              <div key={i} className="flex items-center gap-3">
                <div className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center text-sm',
                  isCompleted 
                    ? 'bg-leaf-100 text-leaf-600 dark:bg-leaf-900/30' 
                    : 'bg-muted text-muted-foreground'
                )}>
                  {isCompleted ? '✓' : i + 1}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span>{phase}</span>
                    <span className="text-muted-foreground">{phaseProgress}%</span>
                  </div>
                  <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      className={cn(
                        'h-full rounded-full',
                        isCompleted ? 'bg-leaf-500' : 'bg-primary'
                      )}
                      initial={{ width: 0 }}
                      animate={{ width: `${phaseProgress}%` }}
                      transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
      
      {/* Install Modal */}
      <InstallModal isOpen={showInstallGuide} onClose={() => setShowInstallGuide(false)} />
    </div>
  );
}

// ============================================
// MENU ITEM
// ============================================

function MenuItem({
  emoji,
  title,
  description,
  onClick,
  danger
}: {
  emoji?: string;
  title: string;
  description: string;
  onClick: () => void;
  danger?: boolean;
}) {
  return (
    <Card 
      onClick={onClick} 
      className={cn(
        "flex items-center gap-4",
        danger && "border-coral-200 dark:border-coral-800"
      )}
    >
      <div className={cn(
        "w-10 h-10 rounded-xl flex items-center justify-center",
        danger ? "bg-coral-100 dark:bg-coral-900/30" : "bg-muted"
      )}>
        {emoji ? <span className="text-xl">{emoji}</span> : null}
      </div>
      <div className="flex-1">
        <h4 className={cn("font-medium", danger && "text-coral-600 dark:text-coral-400")}>{title}</h4>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <ChevronRight className="w-5 h-5 text-muted-foreground" />
    </Card>
  );
}

// ============================================
// CONQUISTAS SCREEN (NOVA)
// ============================================

function ConquistasScreen({ onBack }: { onBack: () => void }) {
  const userAchievements = useAppStore((state) => state.achievements);
  
  const allConquistas = [
    { id: 'first_flame', emoji: '🔥', name: 'Primeira Chama', desc: '3 dias seguidos', requirement: '3 dias de sequência' },
    { id: 'water_source', emoji: '💧', name: 'Fonte de Vida', desc: 'Meta de água 7 dias', requirement: '7 dias batendo meta de água' },
    { id: 'free_mind', emoji: '🧠', name: 'Mente Livre', desc: 'Fase 1 completa', requirement: 'Completar todas as lições de Mentalidade' },
    { id: 'healthy_chef', emoji: '🥗', name: 'Chef Saudável', desc: '10 receitas', requirement: 'Experimentar 10 receitas diferentes' },
    { id: 'cycle_broken', emoji: '🏆', name: 'Ciclo Quebrado', desc: 'Todas as fases', requirement: 'Completar as 5 fases' },
    { id: 'consistency', emoji: '📅', name: 'Consistência', desc: '30 dias seguidos', requirement: '30 dias de sequência' },
  ];
  
  return (
    <div className="space-y-6">
      <button onClick={onBack} className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
        <ChevronLeft className="w-5 h-5" />
        <span>Voltar</span>
      </button>
      
      <div className="text-center">
        <h2 className="text-xl font-bold">Conquistas 🏆</h2>
        <p className="text-muted-foreground mt-1">
          {userAchievements.length} de {allConquistas.length} desbloqueadas
        </p>
      </div>
      
      {/* Grid de Conquistas */}
      <div className="grid grid-cols-2 gap-4">
        {allConquistas.map((conquista) => {
          const unlocked = userAchievements.some(a => a.id === conquista.id);
          
          return (
            <motion.div
              key={conquista.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className={cn(
                'p-4 rounded-2xl text-center transition-all',
                unlocked 
                  ? 'bg-gradient-to-br from-leaf-50 to-sand-50 dark:from-leaf-900/20 dark:to-sand-900/20 border border-leaf-200/50' 
                  : 'bg-muted opacity-60'
              )}
            >
              <span className={cn('text-4xl block mb-2', !unlocked && 'grayscale')}>
                {conquista.emoji}
              </span>
              <p className="font-semibold text-sm">{conquista.name}</p>
              <p className="text-xs text-muted-foreground mt-1">{conquista.desc}</p>
              {unlocked && (
                <div className="mt-2">
                  <Badge variant="success" className="text-xs">
                    <Check className="w-3 h-3 mr-1" />
                    Desbloqueada!
                  </Badge>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
      
      {/* Como funcionam */}
      <Card className="bg-muted/50">
        <h3 className="font-semibold mb-2">Como funcionam?</h3>
        <p className="text-sm text-muted-foreground">
          Conquistas são desbloqueadas automaticamente conforme você usa o app e completa objetivos. 
          Continue consistente e todas serão suas! 💪
        </p>
      </Card>
    </div>
  );
}

// ============================================
// ACHIEVEMENTS SCREEN (ANTIGA)
// ============================================

function AchievementsScreen({ onBack }: { onBack: () => void }) {
  const userAchievements = useAppStore((state) => state.achievements);
  
  return (
    <div className="space-y-6">
      <button onClick={onBack} className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
        <ChevronLeft className="w-5 h-5" />
        <span>Voltar</span>
      </button>
      
      <div>
        <h2 className="text-xl font-bold">Conquistas</h2>
        <p className="text-sm text-muted-foreground">
          {userAchievements.length} de {availableAchievements.length} desbloqueadas
        </p>
      </div>
      
      <div className="grid grid-cols-3 gap-3">
        {availableAchievements.map((achievement) => {
          const unlocked = userAchievements.some(a => a.id === achievement.id);
          
          return (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className={cn(
                'p-4 rounded-2xl text-center transition-all',
                unlocked 
                  ? 'bg-gradient-to-br from-leaf-50 to-sand-50 dark:from-leaf-900/20 dark:to-sand-900/20 border border-leaf-200/50' 
                  : 'bg-muted opacity-50'
              )}
            >
              <span className="text-3xl block mb-2">
                {unlocked ? achievement.icon : '🔒'}
              </span>
              <p className="text-xs font-medium line-clamp-2">{achievement.name}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

// ============================================
// WEIGHT LOG SCREEN
// ============================================

function WeightLogScreen({ onBack }: { onBack: () => void }) {
  const user = useAppStore((state) => state.user);
  const weightHistory = useAppStore((state) => state.weightHistory);
  const addWeight = useAppStore((state) => state.addWeight);
  const setUser = useAppStore((state) => state.setUser);
  
  const [weight, setWeight] = useState(user?.weight?.toString() || '');
  const [goalWeight, setGoalWeight] = useState(user?.goalWeight?.toString() || '');
  const [saved, setSaved] = useState(false);
  
  const handleSave = () => {
    if (weight) {
      addWeight(parseFloat(weight));
      setUser({
        ...user!,
        weight: parseFloat(weight),
        goalWeight: goalWeight ? parseFloat(goalWeight) : null,
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }
  };
  
  return (
    <div className="space-y-6">
      <button onClick={onBack} className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
        <ChevronLeft className="w-5 h-5" />
        <span>Voltar</span>
      </button>
      
      <div>
        <h2 className="text-xl font-bold">Evolução de Peso</h2>
        <p className="text-sm text-muted-foreground">
          Acompanhe sua jornada
        </p>
      </div>
      
      {/* Chart placeholder */}
      <Card className="h-48 flex items-center justify-center bg-gradient-to-br from-leaf-50 to-sand-50 dark:from-leaf-900/20 dark:to-sand-900/20">
        <div className="text-center">
          <span className="text-5xl block mb-2">📈</span>
          <p className="text-sm text-muted-foreground">
            Registre seu peso para ver a evolução
          </p>
        </div>
      </Card>
      
      {/* Weight input */}
      <Card>
        <h3 className="font-semibold mb-4">Registrar Peso</h3>
        <div className="space-y-4">
          <div>
            <label className="text-sm text-muted-foreground mb-2 block">Peso atual (kg)</label>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="Peso atual"
              step="0.1"
              className="w-full px-4 py-3 rounded-xl bg-background border border-input focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          
          <div>
            <label className="text-sm text-muted-foreground mb-2 block">Meta de peso (kg)</label>
            <input
              type="number"
              value={goalWeight}
              onChange={(e) => setGoalWeight(e.target.value)}
              placeholder="Objetivo"
              step="0.1"
              className="w-full px-4 py-3 rounded-xl bg-background border border-input focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          
          <button 
            onClick={handleSave}
            className={cn(
              'w-full py-3 rounded-xl font-semibold text-white transition-all',
              saved 
                ? 'bg-leaf-500' 
                : 'bg-primary hover:bg-primary/90'
            )}
          >
            {saved ? '✓ Salvo!' : 'Salvar Registro'}
          </button>
        </div>
      </Card>
      
      {/* History */}
      {weightHistory.length > 0 && (
        <div>
          <h3 className="font-semibold mb-3">Histórico</h3>
          <div className="space-y-2">
            {weightHistory.slice(-10).reverse().map((entry, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-card rounded-xl">
                <span className="text-sm text-muted-foreground">
                  {new Date(entry.date).toLocaleDateString('pt-BR')}
                </span>
                <span className="font-semibold">{entry.weight} kg</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
