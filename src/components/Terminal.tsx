'use client';

import { useEffect, useRef, useState } from 'react';
import { useOBAStore } from '@/store/useOBAStore';
import { motion } from 'framer-motion';

export default function Terminal() {
  const { terminalLines, addTerminalLine, startAuthorization, resetAuthorization } = useOBAStore();
  const [userInput, setUserInput] = useState('');
  const [cursorVisible, setCursorVisible] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [terminalLines]);

  useEffect(() => {
    const interval = setInterval(() => setCursorVisible(v => !v), 530);
    return () => clearInterval(interval);
  }, []);

  const handleInputSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim()) return;

    const cmd = userInput.trim().toUpperCase();
    addTerminalLine(`> ${userInput}`, 'input');

    // Basic Command Processing
    if (cmd === 'INITIATE' || cmd === 'START') {
      startAuthorization();
    } else if (cmd === 'RESET' || cmd === 'ABORT') {
      resetAuthorization();
      useOBAStore.setState({ runCount: 0 }); // FULL RESET to Run 0
      addTerminalLine('SYSTEM MASTER RESET: RUN COUNTER RETURNED TO ZERO.', 'warning');
    } else if (cmd === 'FORCE_FLARE') {
      resetAuthorization();
      useOBAStore.setState({ runCount: 0 }); // Next run will be #1
      addTerminalLine('TEST MODE: SOLAR FLARE (CRISIS) ENABLED FOR NEXT RUN.', 'warning');
      addTerminalLine('TYPE "INITIATE" TO BEGIN SOLAR SEQUENCE.', 'info');
    } else if (cmd === 'FORCE_PREMIUM') {
      resetAuthorization();
      useOBAStore.setState({ runCount: 1 }); // Next run will be #2
      addTerminalLine('TEST MODE: VIP UPSELL + MINIGAME ENABLED FOR NEXT RUN.', 'warning');
      addTerminalLine('TYPE "INITIATE" TO BEGIN PREMIUM SEQUENCE.', 'info');
    } else if (cmd === 'FORCE_DIVINE') {
      resetAuthorization();
      useOBAStore.setState({ runCount: 2 }); // Next run will be #3
      addTerminalLine('TEST MODE: DIVINE ENDING (SUPER BEAM) ENABLED FOR NEXT RUN.', 'warning');
      addTerminalLine('TYPE "INITIATE" TO BEGIN DIVINE SEQUENCE.', 'info');
    } else if (cmd === 'FORCE_NORMAL') {
      resetAuthorization();
      useOBAStore.setState({ runCount: 3 }); // Next run will be #4
      addTerminalLine('TEST MODE: STANDARD SUCCESS FLOW ENABLED FOR NEXT RUN.', 'warning');
      addTerminalLine('TYPE "INITIATE" TO BEGIN NORMAL SEQUENCE.', 'info');
    } else if (cmd === 'HELP') {
      addTerminalLine('Available commands: INITIATE, RESET, FORCE_FLARE, FORCE_PREMIUM, FORCE_DIVINE, FORCE_NORMAL, CLEAR, HELP', 'info');
    } else if (cmd === 'CLEAR') {
      useOBAStore.getState().clearTerminal();
    } else {
      addTerminalLine(`Unknown command: ${cmd}`, 'error');
    }

    setUserInput('');
  };

  const focusInput = () => inputRef.current?.focus();

  const typeColors = {
    system: 'text-plasma-cyan font-bold',
    info: 'text-ghost',
    warning: 'text-solar-amber',
    error: 'text-alert-red',
    success: 'text-neon-green',
    input: 'text-plasma-cyan opacity-80 italic',
  };

  return (
    <div 
      className="bg-void/90 rounded-sm border border-plasma-cyan/10 overflow-hidden h-full flex flex-col cursor-text"
      onClick={focusInput}
    >
      {/* Terminal Header */}
      <div className="flex items-center gap-2 px-3 py-1.5 bg-nebula/60 border-b border-plasma-cyan/10">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-alert-red/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-solar-amber/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-neon-green/80" />
        </div>
        <span className="font-mono text-[10px] text-ghost/60 ml-2 uppercase tracking-widest font-bold">OBA_INTERNAL_TTY</span>
      </div>

      {/* Terminal Body */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-3 font-mono text-xs leading-relaxed min-h-[200px]"
      >
        {terminalLines.length === 0 && (
          <div className="text-ghost/30 mb-2">
            <p>{'>'} OBA Terminal v3.7.1 [RUNNING]</p>
            <p>{'>'} TYPE 'INITIATE' OR USE DASHBOARD BUTTON.</p>
          </div>
        )}
        {terminalLines.map((line, i) => (
          <div key={i} className="flex gap-2 mb-0.5 animate-in fade-in duration-300">
            <span className="text-ghost/20 select-none shrink-0 text-[10px]">[{line.timestamp}]</span>
            <span className={typeColors[line.type]}>{line.text}</span>
          </div>
        ))}
        
        {/* Input Area */}
        <form onSubmit={handleInputSubmit} className="flex items-center gap-2 mt-1 relative">
          <span className="text-neon-green/60 select-none shrink-0">{'>'}</span>
          <div className="flex-1 flex items-center relative">
            <input
              ref={inputRef}
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              autoFocus
              className="bg-transparent border-none outline-none text-plasma-cyan w-full font-mono text-xs caret-transparent"
              autoComplete="off"
              autoCorrect="off"
              spellCheck="false"
            />
            {/* Visual Cursor */}
            <motion.div 
               className="absolute bg-plasma-cyan w-1.5 h-3.5"
               style={{ 
                 left: `${userInput.length * 7.2}px`, // Monospace approximation
               }}
               animate={{ opacity: cursorVisible ? 1 : 0 }}
               transition={{ duration: 0 }}
            />
          </div>
        </form>
      </div>
    </div>
  );
}
