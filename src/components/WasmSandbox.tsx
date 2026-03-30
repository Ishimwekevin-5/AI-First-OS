import React from 'react';
import { useKernel } from '../context/KernelContext';
import { Box, Play, Pause, Square, Cpu, HardDrive } from 'lucide-react';
import { motion } from 'motion/react';

export const WasmSandbox: React.FC = () => {
  const { wasmInstances } = useKernel();

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b border-white/5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Box size={16} className="text-accent-green" />
            <span className="text-xs font-bold mono uppercase tracking-widest text-accent-green">
              WASM Sandboxes
            </span>
          </div>
          <div className="text-[10px] mono text-white/40">ACTIVE: {wasmInstances.length}</div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {wasmInstances.map((instance, i) => (
          <motion.div 
            key={instance.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-4 rounded-lg bg-black/40 border border-white/5 space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className={instance.status === 'RUNNING' ? 'w-2 h-2 rounded-full bg-accent-green animate-pulse' : 'w-2 h-2 rounded-full bg-white/20'} />
                <span className="text-sm font-bold mono">{instance.name}</span>
              </div>
              <div className="flex gap-2">
                <button className="p-1 hover:bg-white/10 rounded text-white/40 hover:text-white transition-all">
                  <Pause size={12} />
                </button>
                <button className="p-1 hover:bg-white/10 rounded text-white/40 hover:text-accent-red transition-all">
                  <Square size={12} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <div className="text-[10px] mono text-white/40 flex items-center gap-1">
                  <Cpu size={10} /> CPU
                </div>
                <div className="text-xs mono text-accent-green">
                  {Math.floor(Math.random() * 15) + 1}%
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-[10px] mono text-white/40 flex items-center gap-1">
                  <HardDrive size={10} /> MEMORY
                </div>
                <div className="text-xs mono text-accent-blue">
                  {instance.memory} MB
                </div>
              </div>
            </div>

            <div className="w-full bg-white/5 h-0.5 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-accent-green"
                animate={{ width: ['20%', '60%', '40%', '80%', '30%'] }}
                transition={{ duration: 5, repeat: Infinity }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
