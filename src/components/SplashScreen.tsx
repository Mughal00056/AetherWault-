/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Cpu, Database, Activity, Sparkles } from 'lucide-react';

interface SplashScreenProps {
  onComplete: () => void;
}

const BOOT_STEPS = [
  { text: 'VERIFYING SECURITY TOKENS...', icon: <ShieldCheck className="w-4 h-4 text-neon-purple text-glow" /> },
  { text: 'INTERRUPTING PARALLAX SPACE GRID...', icon: <Activity className="w-4 h-4 text-neon-cyan text-glow" /> },
  { text: 'CACHING HIGH-POLYMETRIC GEOMETRY...', icon: <Cpu className="w-4 h-4 text-neon-blue text-glow" /> },
  { text: 'ESTABLISHING GUEST ACCOUNT SESSIONS...', icon: <Database className="w-4 h-4 text-neon-pink text-glow" /> },
  { text: 'ENGAGING LUXURY ENGINE GLOW LINES...', icon: <Sparkles className="w-4 h-4 text-amber-400 text-glow" /> }
];

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Increment loading steps sequentially
    const stepInterval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < BOOT_STEPS.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 450);

    // Dynamic progress meter simulation
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          clearInterval(stepInterval);
          setTimeout(() => {
            setIsVisible(false);
            setTimeout(onComplete, 400); // Trigger callback after fade-out transition
          }, 300);
          return 100;
        }
        return prev + Math.floor(Math.random() * 8) + 4;
      });
    }, 90);

    return () => {
      clearInterval(stepInterval);
      clearInterval(progressInterval);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div 
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="fixed inset-0 z-50 bg-[#050505] flex flex-col items-center justify-center font-mono selection:bg-transparent"
        >
          {/* Futuristic moving technical matrix grids */}
          <div className="absolute inset-0 animated-grid opacity-[0.25] pointer-events-none" />

          {/* Epic layout contents */}
          <div className="relative max-w-md w-full px-8 text-center flex flex-col items-center">
            
            {/* Spinning decorative geometric logo ring */}
            <div className="relative w-24 h-24 mb-10 flex items-center justify-center">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full border-2 border-dashed border-neon-purple/40"
              />
              <motion.div 
                animate={{ rotate: -360 }}
                transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-2 rounded-full border border-double border-neon-cyan/20"
              />
              <div className="w-16 h-16 rounded-xl bg-gradient-to-tr from-neon-purple to-neon-cyan p-[1px] shadow-[0_0_30px_rgba(168,85,247,0.3)] flex items-center justify-center">
                <div className="w-full h-full bg-obsidian rounded-[11px] flex items-center justify-center">
                  <span className="font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-cyan text-3xl">Æ</span>
                </div>
              </div>
            </div>

            {/* Title banner */}
            <h1 className="font-display font-black text-3xl tracking-[0.15em] text-white uppercase mb-1">
              AETHER<span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-blue">VAULT</span>
            </h1>
            <p className="text-[10px] text-gray-500 tracking-[0.25em] uppercase mb-8">Securing Vanguard Tech</p>

            {/* Diagnostic Step Display Section */}
            <div className="w-full bg-[#0b0b0f] border border-white/5 rounded-xl p-4 mb-4 text-left shadow-[0_10px_35px_rgba(0,0,0,0.5)]">
              <div className="flex items-center justify-between mb-3.5 border-b border-white/5 pb-2.5">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Diagnostic Ingress</span>
                <span className="text-xs text-neon-cyan font-bold">{Math.min(100, progress)}%</span>
              </div>

              <div className="flex items-center gap-3 h-6">
                <AnimatePresence mode="wait">
                  <motion.div 
                    key={currentStep}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    className="flex items-center gap-2"
                  >
                    {BOOT_STEPS[currentStep].icon}
                    <span className="text-[10px] text-gray-200 tracking-wider font-semibold">
                      {BOOT_STEPS[currentStep].text}
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Bar progress visual */}
            <div className="w-full h-[3px] bg-white/5 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-gradient-to-r from-neon-purple via-neon-cyan to-neon-blue"
                style={{ width: `${Math.min(100, progress)}%` }}
              />
            </div>

            {/* Core systems footer status lines */}
            <div className="w-full flex items-center justify-between text-[8px] text-gray-600 mt-6 tracking-widest uppercase">
              <span>Core-Node: Online</span>
              <span>Port: Static-3000</span>
              <span>Secure Connection</span>
            </div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
