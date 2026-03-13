'use client';

// Quebrando Ciclo - Splash/Welcome Component
// Tela inicial com logo do app

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

export function AppSplash() {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-leaf-50 to-sand-50 dark:from-leaf-900/50 dark:to-sand-900/50 flex items-center justify-center z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <div className="w-32 h-32 mx-auto mb-6 relative">
          <Image
            src="/logo-app.png"
            alt="Quebrando Ciclo"
            fill
            className="object-contain"
            priority
          />
        </div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-2xl font-bold text-gradient mb-2"
        >
          Quebrando Ciclo
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-sm text-muted-foreground"
        >
          Sua jornada de transformação
        </motion.p>
      </motion.div>
    </div>
  );
}
