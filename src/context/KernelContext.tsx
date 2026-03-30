import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { KernelLog, WasmInstance, SemanticFile, SystemMetrics } from '../types';

interface KernelContextType {
  logs: KernelLog[];
  wasmInstances: WasmInstance[];
  files: SemanticFile[];
  metrics: SystemMetrics;
  addLog: (message: string, level?: KernelLog['level'], module?: string) => void;
  runCommand: (cmd: string) => Promise<string>;
}

const KernelContext = createContext<KernelContextType | undefined>(undefined);

export const KernelProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [logs, setLogs] = useState<KernelLog[]>([]);
  const [wasmInstances, setWasmInstances] = useState<WasmInstance[]>([
    { id: 'w-1', name: 'network-stack.wasm', memory: 128, status: 'RUNNING', uptime: 0 },
    { id: 'w-2', name: 'audio-driver.wasm', memory: 64, status: 'RUNNING', uptime: 0 },
    { id: 'w-3', name: 'gemini-slm-bridge.wasm', memory: 512, status: 'RUNNING', uptime: 0 },
  ]);
  const [files, setFiles] = useState<SemanticFile[]>([
    { id: 'f-1', name: 'kernel_init.sys', type: 'system', vector: [0.1, 0.9, 0.3], tags: ['boot', 'core'], lastAccessed: new Date().toISOString() },
    { id: 'f-2', name: 'user_config.json', type: 'config', vector: [0.5, 0.5, 0.8], tags: ['user', 'settings'], lastAccessed: new Date().toISOString() },
    { id: 'f-3', name: 'neural_weights.bin', type: 'data', vector: [0.9, 0.1, 0.5], tags: ['ai', 'weights'], lastAccessed: new Date().toISOString() },
  ]);
  const [metrics, setMetrics] = useState<SystemMetrics>({
    cpu: 12,
    memory: 45,
    ebpfHooks: 142,
    wasmSandboxes: 3
  });

  const addLog = useCallback((message: string, level: KernelLog['level'] = 'INFO', module: string = 'KERNEL') => {
    const newLog: KernelLog = {
      timestamp: new Date().toLocaleTimeString(),
      level,
      module,
      message
    };
    setLogs(prev => [newLog, ...prev].slice(0, 100));
  }, []);

  useEffect(() => {
    addLog('AetherOS Kernel v0.1.0-alpha initialized', 'INFO', 'BOOT');
    addLog('eBPF hardware orchestration layer active', 'INFO', 'EBPF');
    addLog('WASM sandboxing environment ready', 'INFO', 'WASM');
    addLog('Semantic Vector FS mounted at /', 'INFO', 'VFS');

    const interval = setInterval(() => {
      setMetrics(prev => ({
        ...prev,
        cpu: Math.min(100, Math.max(0, prev.cpu + (Math.random() * 10 - 5))),
        memory: Math.min(100, Math.max(0, prev.memory + (Math.random() * 2 - 1))),
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, [addLog]);

  const runCommand = async (cmd: string): Promise<string> => {
    addLog(`Executing: ${cmd}`, 'DEBUG', 'SHELL');
    
    if (cmd === 'help') {
      return `Available Kernel Modules:
- wasm run <name>    : Spawn a new sandboxed process
- ebpf list          : List active hardware orchestration hooks
- vfs search <term>  : Semantic search in vector file system
- sys info           : Display kernel architecture details
- slm status         : Check local model health
- voice listen       : Initialize voice-to-kernel bridge`;
    }

    if (cmd === 'sys info') {
      return `AetherOS Kernel Architecture:
- Kernel Type: AI-Native Microkernel
- Isolation: WASM (WebAssembly) Sandboxing
- Hardware: eBPF (Extended Berkeley Packet Filter)
- Storage: Semantic Vector FS (No directories)
- Intelligence: Local SLM (Small Language Model)`;
    }

    if (cmd === 'slm status') {
      return `SLM Status:
- Model: Gemini-Nano-v2 (Simulated)
- Quantization: 4-bit
- Context Window: 32k tokens
- Latency: 12ms
- State: OPTIMIZED`;
    }

    if (cmd === 'voice listen') {
      addLog('Initializing voice bridge...', 'INFO', 'VOICE');
      return `Voice bridge active. Listening for semantic intent... (Microphone access required)`;
    }

    // Default AI response for unknown commands
    return `AI Kernel: Command '${cmd}' processed via SLM. No direct hardware mapping found. Routing to semantic reasoning layer...`;
  };

  return (
    <KernelContext.Provider value={{ logs, wasmInstances, files, metrics, addLog, runCommand }}>
      {children}
    </KernelContext.Provider>
  );
};

export const useKernel = () => {
  const context = useContext(KernelContext);
  if (!context) throw new Error('useKernel must be used within KernelProvider');
  return context;
};
