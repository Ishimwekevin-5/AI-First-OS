import React, { useState, useRef, useEffect } from 'react';
import { useKernel } from '../context/KernelContext';
import { Terminal as TerminalIcon, ChevronRight, Cpu, Zap, Box } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const KernelTerminal: React.FC = () => {
  const { runCommand, logs } = useKernel();
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<{ cmd: string; res: string }[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const cmd = input.trim();
    setInput('');
    const res = await runCommand(cmd);
    setHistory(prev => [...prev, { cmd, res }]);
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history, logs]);

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div 
        ref={scrollRef}
        className="flex-1 p-4 overflow-y-auto mono text-sm space-y-4 bg-black/20"
      >
        <div className="text-white/40 mb-8">
          <pre className="text-[10px] leading-none">
{`    ___         __  __               ____  _____
   /   |  ___  / /_/ /_  ___  ____  / __ \\/ ___/
  / /| | / _ \\/ __/ __ \\/ _ \\/ ___/ / / / /\\__ \\ 
 / ___ |/  __/ /_/ / / /  __/ /    / /_/ /___/ / 
/_/  |_|\\___/\\__/_/ /_/\\___/_/     \\____//____/  
                                                 `}
          </pre>
          <p className="mt-4 text-xs font-medium text-white/60">AI-First Kernel Runtime | Local-Only SLM | eBPF Orchestration</p>
          <p className="text-[10px] opacity-30">Type 'help' for available kernel modules.</p>
        </div>

        {history.map((item, i) => (
          <div key={i} className="space-y-1">
            <div className="flex items-center gap-2 text-accent-blue">
              <ChevronRight size={14} />
              <span className="font-medium">{item.cmd}</span>
            </div>
            <div className="text-white/80 pl-6 whitespace-pre-wrap border-l border-white/10 ml-1">
              {item.res}
            </div>
          </div>
        ))}

        <form onSubmit={handleSubmit} className="flex items-center gap-2 text-white/80">
          <ChevronRight size={14} className="text-accent-blue" />
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 bg-transparent border-none outline-none focus:ring-0 p-0 text-sm mono"
            autoFocus
            spellCheck={false}
            placeholder="Enter semantic command..."
          />
          <button type="button" className="p-1 hover:bg-white/10 rounded-full transition-all text-white/20 hover:text-accent-blue">
            <Zap size={14} />
          </button>
        </form>
      </div>

      <div className="bg-black/40 px-4 py-1 flex items-center gap-4 border-t border-white/5 text-[10px] mono text-white/40">
        <div className="flex items-center gap-1">
          <Cpu size={10} />
          <span>SLM: ACTIVE</span>
        </div>
        <div className="flex items-center gap-1">
          <Zap size={10} />
          <span>eBPF: 142 HOOKS</span>
        </div>
        <div className="flex items-center gap-1">
          <Box size={10} />
          <span>WASM: 3 SANDBOXES</span>
        </div>
      </div>
    </div>
  );
};
