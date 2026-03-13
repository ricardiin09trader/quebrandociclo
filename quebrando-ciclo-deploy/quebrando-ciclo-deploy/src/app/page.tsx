'use client';

// Quebrando Ciclo - Main App Page
// Página principal que une todos os componentes

import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { AppLayout, TabId, Toast, Confetti } from '@/components/app/SafeArea';
import { HomeScreen } from '@/components/app/HomeScreen';
import { PhasesScreen } from '@/components/app/PhasesScreen';
import { RecipesScreen } from '@/components/app/RecipesScreen';
import { JuicesScreen } from '@/components/app/JuicesScreen';
import { FavoritesScreen } from '@/components/app/FavoritesScreen';
import { ProfileScreen } from '@/components/app/ProfileScreen';
import { OnboardingScreen } from '@/components/app/OnboardingScreen';
import { useAppStore } from '@/store';

// Install Prompt Component - definido localmente para evitar problemas de import
function InstallPrompt() {
  const [show, setShow] = useState(false);
  
  React.useEffect(() => {
    const dismissedAt = localStorage.getItem('install-prompt-dismissed');
    if (dismissedAt) {
      const daysSinceDismissed = (Date.now() - parseInt(dismissedAt)) / (1000 * 60 * 60 * 24);
      if (daysSinceDismissed < 7) {
        return;
      }
    }
    
    const timer = setTimeout(() => {
      const isStandalone = window.matchMedia('(display-mode: standalone)').matches;
      if (!isStandalone) {
        setShow(true);
      }
    }, 30000);
    
    return () => clearTimeout(timer);
  }, []);
  
  const handleDismiss = () => {
    setShow(false);
    localStorage.setItem('install-prompt-dismissed', Date.now().toString());
  };
  
  if (!show) return null;
  
  return (
    <AnimatePresence>
      <div
        className="fixed inset-x-4 bottom-32 z-40 mx-auto max-w-md bg-card rounded-3xl border border-border shadow-2xl overflow-hidden"
      >
        <div className="bg-gradient-to-r from-primary to-emerald-600 p-4 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center">
                <span className="text-2xl">📲</span>
              </div>
              <div>
                <h3 className="font-semibold">Instalar o App</h3>
                <p className="text-sm text-white/80">Acesse offline direto da tela inicial</p>
              </div>
            </div>
            <button
              onClick={handleDismiss}
              className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center"
            >
              ✕
            </button>
          </div>
        </div>
        
        <div className="p-4 space-y-3">
          <p className="text-sm font-medium text-muted-foreground">iPhone (Safari)</p>
          <p className="text-sm">1. Toque no ícone de compartilhar → "Adicionar à Tela de Início"</p>
          
          <p className="text-sm font-medium text-muted-foreground">Android (Chrome)</p>
          <p className="text-sm">1. Menu (três pontos) → "Instalar aplicativo"</p>
        </div>
        
        <div className="px-4 pb-4">
          <button
            onClick={handleDismiss}
            className="w-full py-3 bg-muted rounded-2xl text-sm font-medium text-muted-foreground"
          >
            Entendi, talvez depois
          </button>
        </div>
      </div>
    </AnimatePresence>
  );
}

export default function QuebrandoCicloApp() {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const user = useAppStore((state) => state.user);
  const showOnboarding = useAppStore((state) => state.showOnboarding);
  const setShowOnboarding = useAppStore((state) => state.setShowOnboarding);
  const showConfetti = useAppStore((state) => state.showConfetti);
  
  // Verificar se é um novo usuário
  const isNewUser = !user || showOnboarding;
  
  // Onboarding para novos usuários
  if (isNewUser) {
    return (
      <OnboardingScreen 
        onComplete={() => setShowOnboarding(false)} 
      />
    );
  }
  
  // Renderizar conteúdo da tab ativa
  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <HomeScreen 
            onNavigate={(tab) => setActiveTab(tab)} 
          />
        );
      case 'phases':
        return <PhasesScreen />;
      case 'recipes':
        return <RecipesScreen />;
      case 'favorites':
        return <FavoritesScreen />;
      case 'profile':
        return <ProfileScreen onNavigate={(tab) => setActiveTab(tab)} />;
      default:
        return <HomeScreen onNavigate={(tab) => setActiveTab(tab)} />;
    }
  };
  
  // Headers específicos por tab
  const getHeaderConfig = () => {
    switch (activeTab) {
      case 'home':
        return { title: 'Quebrando Ciclo', showXP: true };
      case 'phases':
        return { title: 'Minha Jornada', showXP: true };
      case 'recipes':
        return { title: 'Receitas', showXP: false };
      case 'favorites':
        return { title: 'Favoritos', showXP: false };
      case 'profile':
        return { title: 'Meu Perfil', showXP: false };
      default:
        return { title: 'Quebrando Ciclo', showXP: true };
    }
  };
  
  const headerConfig = getHeaderConfig();
  
  return (
    <>
      <AppLayout
        activeTab={activeTab}
        onTabChange={setActiveTab}
        headerTitle={headerConfig.title}
        showXP={headerConfig.showXP}
      >
        {renderContent()}
      </AppLayout>
      
      {/* Toast notifications */}
      <Toast />
      
      {/* Confetti animation */}
      <Confetti show={showConfetti} />
      
      {/* Install prompt */}
      <InstallPrompt />
    </>
  );
}
