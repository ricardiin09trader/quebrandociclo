'use client';

// Quebrando Ciclo - Install Prompt
// Componente que ensina como instalar o app

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Smartphone, Share, Plus } from 'lucide-react';

export function InstallPrompt() {
  const [show, setShow] = useState(false);
  
  useEffect(() => {
    // Verificar se já foi dispensado
    const dismissedAt = localStorage.getItem('install-prompt-dismissed');
    if (dismissedAt) {
      const daysSinceDismissed = (Date.now() - parseInt(dismissedAt)) / (1000 * 60 * 60 * 24);
      if (daysSinceDismissed < 7) {
        return; // Não mostrar por 7 dias
      }
    }
    
    // Mostrar após 30 segundos
    const timer = setTimeout(() => {
      // Verificar se não está já instalado
      const isStandalone = window.matchMedia('(display-mode: standalone)').matches;
      if (!isStandalone) {
        setShow(true);
      }
    }, 30000);
    
    return () => clearTimeout(timer);
  }, []);
  
  const handleDismiss = useCallback(() => {
    setShow(false);
    localStorage.setItem('install-prompt-dismissed', Date.now().toString());
  }, []);
  
  if (!show) return null;
  
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 100 }}
        className="fixed inset-x-4 bottom-32 z-40 mx-auto max-w-md"
      >
        <div className="bg-card rounded-3xl border border-border shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary to-leaf-600 p-4 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center">
                  <Smartphone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold">Instalar o App 📲</h3>
                  <p className="text-sm text-white/80">Acesse offline direto da tela inicial</p>
                </div>
              </div>
              <button
                onClick={handleDismiss}
                className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          {/* Content */}
          <div className="p-4 space-y-4">
            {/* iPhone */}
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-2">iPhone (Safari)</p>
              <div className="flex items-center gap-2 text-sm">
                <div className="flex items-center gap-1 text-primary">
                  <span>1.</span>
                  <Share className="w-4 h-4" />
                </div>
                <span>→</span>
                <span>"Adicionar à Tela de Início"</span>
              </div>
            </div>
            
            {/* Android */}
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-2">Android (Chrome)</p>
              <div className="flex items-center gap-2 text-sm">
                <div className="flex items-center gap-1 text-primary">
                  <span>1.</span>
                  <Plus className="w-4 h-4" />
                </div>
                <span>→</span>
                <span>"Instalar aplicativo"</span>
              </div>
            </div>
          </div>
          
          {/* Footer */}
          <div className="px-4 pb-4">
            <button
              onClick={handleDismiss}
              className="w-full py-3 bg-muted rounded-2xl text-sm font-medium text-muted-foreground"
            >
              Entendi, talvez depois
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

// Modal completo de instalação
export function InstallModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null;
  
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-end justify-center bg-black/50"
        onClick={onClose}
      >
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="w-full max-w-lg bg-background rounded-t-3xl overflow-hidden"
          onClick={e => e.stopPropagation()}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-primary to-leaf-600 p-6 text-white text-center">
            <div className="w-16 h-16 rounded-2xl bg-white/20 mx-auto flex items-center justify-center mb-4">
              <span className="text-3xl">📲</span>
            </div>
            <h2 className="text-xl font-bold">Instalar o App</h2>
            <p className="text-sm text-white/80 mt-1">
              Acesse offline direto da tela inicial
            </p>
          </div>
          
          {/* Instructions */}
          <div className="p-6 space-y-6">
            {/* iPhone */}
            <div className="space-y-3">
              <h3 className="font-semibold flex items-center gap-2">
                <span className="text-lg">📱</span>
                iPhone (Safari)
              </h3>
              <div className="space-y-2">
                <div className="flex items-start gap-3 p-3 rounded-xl bg-muted">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-white text-sm flex items-center justify-center font-medium">1</span>
                  <div>
                    <p className="font-medium">Toque no ícone de compartilhar</p>
                    <p className="text-sm text-muted-foreground">Ícone de seta para cima na barra inferior</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-xl bg-muted">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-white text-sm flex items-center justify-center font-medium">2</span>
                  <div>
                    <p className="font-medium">Role para baixo</p>
                    <p className="text-sm text-muted-foreground">Toque em "Adicionar à Tela de Início"</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-xl bg-muted">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-white text-sm flex items-center justify-center font-medium">3</span>
                  <div>
                    <p className="font-medium">Toque em "Adicionar"</p>
                    <p className="text-sm text-muted-foreground">No canto superior direito</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Android */}
            <div className="space-y-3">
              <h3 className="font-semibold flex items-center gap-2">
                <span className="text-lg">🤖</span>
                Android (Chrome)
              </h3>
              <div className="space-y-2">
                <div className="flex items-start gap-3 p-3 rounded-xl bg-muted">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-white text-sm flex items-center justify-center font-medium">1</span>
                  <div>
                    <p className="font-medium">Toque no menu (três pontos)</p>
                    <p className="text-sm text-muted-foreground">No canto superior direito</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-xl bg-muted">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-white text-sm flex items-center justify-center font-medium">2</span>
                  <div>
                    <p className="font-medium">Toque em "Instalar aplicativo"</p>
                    <p className="text-sm text-muted-foreground">Ou "Adicionar à tela inicial"</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-xl bg-muted">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-white text-sm flex items-center justify-center font-medium">3</span>
                  <div>
                    <p className="font-medium">Confirme tocando em "Instalar"</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Footer */}
          <div className="p-6 pt-0">
            <button
              onClick={onClose}
              className="w-full py-4 bg-primary text-white rounded-2xl font-semibold"
            >
              Entendi!
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
