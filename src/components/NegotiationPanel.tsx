'use client';

import { useEffect, useState } from 'react';
import { useOBAStore } from '@/store/useOBAStore';
import HUD from './HUD';
import { motion, AnimatePresence } from 'framer-motion';

interface ChatMessage {
  role: 'satellite' | 'user';
  text: string;
}

export default function NegotiationPanel() {
  const { activeSatellite, dialogueIndex, advanceDialogue, authState, setAuthState, addTerminalLine } = useOBAStore();
  const shouldFail = useOBAStore((s) => s.shouldFail);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [showUserPrompt, setShowUserPrompt] = useState(false);

  // Reset messages when entering negotiation
  useEffect(() => {
    if (authState === 'NEGOTIATION' && activeSatellite) {
      setMessages([]);
      setIsTyping(true);
      // Show greeting
      const timer = setTimeout(() => {
        setMessages([{ role: 'satellite', text: activeSatellite.greeting }]);
        setIsTyping(false);
        setShowUserPrompt(true);
        addTerminalLine(`[${activeSatellite.name}]: ${activeSatellite.greeting}`, 'info');
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [authState, activeSatellite, addTerminalLine]);

  const handleUserResponse = () => {
    if (!activeSatellite) return;
    const currentDialogue = activeSatellite.dialogueTree[dialogueIndex];
    if (!currentDialogue) {
      // End of dialogue - determine outcome
      finishNegotiation();
      return;
    }

    setShowUserPrompt(false);
    // Add user message
    setMessages(prev => [...prev, { role: 'user', text: currentDialogue.userPrompt }]);

    // Satellite typing...
    setIsTyping(true);
    setTimeout(() => {
      // IF THIS RUN IS DESTINED TO FAIL, TRIGGER SOLAR FLARE AFTER A FEW MESSAGES
      if (shouldFail() && dialogueIndex === 2) {
        setIsTyping(false);
        const store = useOBAStore.getState();
        store.triggerSolarFlare();
        // Clear panel because everything is breaking down
        setShowUserPrompt(false);
        setMessages(prev => [...prev, { role: 'satellite', text: 'ERR: TRANSMISSION LOST. MAGNETIC INTERFERENCE DETECTED.' }]);
        return; // Abort normal flow
      }

      setMessages(prev => [...prev, { role: 'satellite', text: currentDialogue.satellite }]);
      addTerminalLine(`[${activeSatellite.name}]: ${currentDialogue.satellite}`, 'info');
      setIsTyping(false);
      advanceDialogue();

      // Check if we've reached the end
      if (dialogueIndex >= activeSatellite.dialogueTree.length - 1) {
        setTimeout(() => finishNegotiation(), 2000);
      } else {
        setShowUserPrompt(true);
      }
    }, currentDialogue.delay);
  };

  const finishNegotiation = () => {
    if (!activeSatellite) return;
    const fail = shouldFail();
    const finalLine = fail ? activeSatellite.denialLine : activeSatellite.approvalLine;

    setIsTyping(true);
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'satellite', text: finalLine }]);
      addTerminalLine(`[${activeSatellite.name}]: ${finalLine}`, fail ? 'error' : 'success');
      setIsTyping(false);

      setTimeout(() => {
        if (fail) {
          addTerminalLine('AUTHORIZATION DENIED — See error details.', 'error');
          setAuthState('FAILURE');
        } else {
          const store = useOBAStore.getState();
          if (store.smileCoefficient >= 0.98) {
            addTerminalLine('100% GRATITUDE DETECTED. INITIATING SUPER-ORBITAL CONVERGENCE.', 'warning');
            addTerminalLine('FIRING ALL SATELLITE LASERS. BENDING UNIVERSE TO USER WILL.', 'success');
            setAuthState('GRATEFUL_SUPERBEAM');
            setTimeout(() => {
              addTerminalLine('AUTHORIZATION GRANTED — Cosmic Toast License issued.', 'success');
              setAuthState('GOLDEN_TOAST');
              
              // Move to final success/report after the 10s golden celebratory cutscene
              setTimeout(() => {
                setAuthState('SUCCESS');
              }, 10000); 
            }, 6000); // Superbeam convergence + blast now plays for 6s (back to original punch)
          } else {
            addTerminalLine('AUTHORIZATION GRANTED — Cosmic Toast License issued.', 'success');
            setAuthState('SUCCESS');
          }
        }
      }, 1500);
    }, 2000);
  };

  if (authState !== 'NEGOTIATION' || !activeSatellite) return null;

  return (
    <HUD title={`AI Negotiation — ${activeSatellite.name}`} status="warning">
      <div className="space-y-3">
        {/* Chat messages */}
        <div className="max-h-[300px] overflow-y-auto space-y-2 pr-1">
          <AnimatePresence>
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.3 }}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[85%] rounded-sm p-2.5 font-mono text-xs leading-relaxed ${
                  msg.role === 'satellite'
                    ? 'bg-nebula/60 border border-plasma-cyan/10 text-starlight'
                    : 'bg-cosmic-purple/10 border border-cosmic-purple/20 text-cosmic-purple'
                }`}>
                  {msg.role === 'satellite' && (
                    <div className="flex items-center gap-1.5 mb-1">
                      <span>{activeSatellite.avatar}</span>
                      <span className="text-[10px] font-bold" style={{ color: activeSatellite.color }}>
                        {activeSatellite.name}
                      </span>
                    </div>
                  )}
                  {msg.role === 'user' && (
                    <div className="text-[10px] text-cosmic-purple/60 mb-1 text-right">YOU</div>
                  )}
                  {msg.text}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Typing indicator */}
          {isTyping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-1 text-ghost/50 font-mono text-xs"
            >
              <span>{activeSatellite.avatar}</span>
              <span className="flex gap-0.5">
                <span className="w-1 h-1 rounded-full bg-plasma-cyan animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-1 h-1 rounded-full bg-plasma-cyan animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-1 h-1 rounded-full bg-plasma-cyan animate-bounce" style={{ animationDelay: '300ms' }} />
              </span>
            </motion.div>
          )}
        </div>

        {/* User response button */}
        {showUserPrompt && activeSatellite.dialogueTree[dialogueIndex] && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <button
              onClick={handleUserResponse}
              className="w-full py-2.5 rounded-sm font-mono text-xs tracking-wider
                bg-cosmic-purple/10 text-cosmic-purple border border-cosmic-purple/30
                hover:bg-cosmic-purple/20 transition-all cursor-pointer text-left px-3"
            >
              {'> '}{activeSatellite.dialogueTree[dialogueIndex].userPrompt}
            </button>
          </motion.div>
        )}

        {/* Final response if at end of dialogue tree */}
        {showUserPrompt && !activeSatellite.dialogueTree[dialogueIndex] && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <button
              onClick={handleUserResponse}
              className="w-full py-2.5 rounded-sm font-mono text-xs tracking-wider
                bg-solar-amber/10 text-solar-amber border border-solar-amber/30
                hover:bg-solar-amber/20 transition-all cursor-pointer"
            >
              ⚡ AWAIT FINAL VERDICT
            </button>
          </motion.div>
        )}
      </div>
    </HUD>
  );
}
