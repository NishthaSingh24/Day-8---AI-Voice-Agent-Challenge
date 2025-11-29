'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FolderOpen, X, Package, Search, FileText, Trash2, Shield, Sword, Footprints } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ClueItem {
  id: string;
  name: string;
  importance: number; // 1-10
  type: 'clue' | 'suspect' | 'location';
}

interface CartDisplayProps {
  className?: string;
  messages: any[];
}

// Importance mapping
const CLUE_IMPORTANCE: Record<string, number> = {
  'gun': 10,
  'letter': 8,
  'lipstick': 5,
  'matchbook': 4,
  'photo': 7,
  'fingerprint': 9,
  'witness': 6,
};

function getImportance(itemName: string): number {
  const nameLower = itemName.toLowerCase().trim();
  for (const [key, val] of Object.entries(CLUE_IMPORTANCE)) {
    if (nameLower.includes(key)) return val;
  }
  return 5; // Default importance
}

export function CartDisplay({ className, messages }: CartDisplayProps) {
  const [clues, setClues] = useState<ClueItem[]>([]);
  const [isOpen, setIsOpen] = useState(true);
  const [processedMessages, setProcessedMessages] = useState<Set<string>>(new Set());

  useEffect(() => {
    const lastMessage = messages[messages.length - 1];
    if (!lastMessage || !lastMessage.message) return;

    const messageId = `${lastMessage.timestamp || Date.now()}-${lastMessage.message}`;
    if (processedMessages.has(messageId)) return;

    const messageText = lastMessage.message.toLowerCase();
    setProcessedMessages(prev => new Set(prev).add(messageId));

    // Check for clues being added
    // "Clue added: X" or "Suspect identified: Y"
    if (messageText.includes("clue added") || messageText.includes("suspect identified")) {
      parseAndAddClue(lastMessage.message);
    }
  }, [messages, processedMessages]);

  const parseAndAddClue = (message: string) => {
    // Regex for "Clue added: [Name]"
    const clueMatch = message.match(/clue added:\s*([^.]+)/i);
    if (clueMatch) {
      addClue(clueMatch[1].trim(), 'clue');
      return;
    }

    const suspectMatch = message.match(/suspect identified:\s*([^.]+)/i);
    if (suspectMatch) {
      addClue(suspectMatch[1].trim(), 'suspect');
      return;
    }
  };

  const addClue = (name: string, type: 'clue' | 'suspect' | 'location') => {
    setClues(prev => {
      if (prev.find(c => c.name.toLowerCase() === name.toLowerCase())) return prev;
      return [...prev, {
        id: `clue-${Date.now()}`,
        name,
        importance: getImportance(name),
        type
      }];
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 100, scale: 0.9 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.4, type: "spring", bounce: 0.3 }}
      className={cn(
        'bg-zinc-900/95 backdrop-blur-xl border border-zinc-700 rounded-sm shadow-2xl overflow-hidden',
        className
      )}
    >
      {/* Header */}
      <div className="relative bg-zinc-800 border-b border-zinc-700 px-5 py-4">
        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ rotate: clues.length > 0 ? [0, -2, 2, -2, 0] : 0 }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <FolderOpen className="w-6 h-6 text-zinc-400" />
            </motion.div>
            <div>
              <h3 className="font-serif text-lg text-zinc-200 flex items-center gap-2 tracking-wider">
                CASE NOTEBOOK
                {clues.length > 0 && (
                  <span className="bg-zinc-700 text-zinc-300 text-xs font-bold rounded-sm w-6 h-6 flex items-center justify-center">
                    {clues.length}
                  </span>
                )}
              </h3>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-zinc-500 hover:text-zinc-300 transition-colors"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Package className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Clues List */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            className="overflow-hidden bg-zinc-900"
          >
            <div className="max-h-[450px] overflow-y-auto custom-scrollbar p-4 space-y-2">
              {clues.length === 0 ? (
                <div className="text-center py-8 opacity-50">
                  <Search className="w-12 h-12 mx-auto mb-2 text-zinc-600" />
                  <p className="text-sm font-serif text-zinc-400">No clues found yet.</p>
                </div>
              ) : (
                <AnimatePresence mode="popLayout">
                  {clues.map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="bg-zinc-800/50 border border-zinc-700/50 p-3 rounded-sm flex items-start gap-3"
                    >
                      <div className="mt-1">
                        {item.type === 'suspect' ? <Footprints className="w-4 h-4 text-red-900/70" /> : <FileText className="w-4 h-4 text-zinc-500" />}
                      </div>
                      <div>
                        <p className="text-zinc-300 font-serif text-sm">{item.name}</p>
                        <div className="flex gap-1 mt-1">
                          {Array.from({ length: Math.min(5, Math.ceil(item.importance / 2)) }).map((_, i) => (
                            <div key={i} className="w-1 h-3 bg-zinc-700 rounded-full" />
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
