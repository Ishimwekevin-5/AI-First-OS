export interface KernelLog {
  timestamp: string;
  level: 'INFO' | 'WARN' | 'ERROR' | 'DEBUG';
  module: string;
  message: string;
}

export interface WasmInstance {
  id: string;
  name: string;
  memory: number; // MB
  status: 'RUNNING' | 'PAUSED' | 'IDLE';
  uptime: number;
}

export interface SemanticFile {
  id: string;
  name: string;
  type: string;
  vector: number[]; // Simulated vector
  tags: string[];
  lastAccessed: string;
}

export interface SystemMetrics {
  cpu: number;
  memory: number;
  ebpfHooks: number;
  wasmSandboxes: number;
}
