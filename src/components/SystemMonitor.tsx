import React from 'react';
import { useKernel } from '../context/KernelContext';
import { LineChart, Line, ResponsiveContainer, YAxis, XAxis, Tooltip } from 'recharts';
import { Activity, Shield, Cpu, HardDrive } from 'lucide-react';

export const SystemMonitor: React.FC = () => {
  const { metrics, logs } = useKernel();

  // Simulated history for the chart
  const [history, setHistory] = React.useState<{ time: string; cpu: number; mem: number }[]>([]);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setHistory(prev => {
        const next = [...prev, { time: new Date().toLocaleTimeString(), cpu: metrics.cpu, mem: metrics.memory }];
        return next.slice(-20);
      });
    }, 2000);
    return () => clearInterval(interval);
  }, [metrics]);

  return (
    <div className="space-y-4 h-full flex flex-col p-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white/5 p-4 rounded-xl border border-white/5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold mono uppercase text-white/40">CPU LOAD</span>
            <Cpu size={14} className="text-accent-blue" />
          </div>
          <div className="text-2xl font-medium mono">{Math.round(metrics.cpu)}%</div>
          <div className="w-full bg-white/5 h-1 mt-2 rounded-full overflow-hidden">
            <div 
              className="h-full bg-accent-blue transition-all duration-500" 
              style={{ width: `${metrics.cpu}%` }} 
            />
          </div>
        </div>

        <div className="bg-white/5 p-4 rounded-xl border border-white/5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold mono uppercase text-white/40">MEM USAGE</span>
            <HardDrive size={14} className="text-accent-green" />
          </div>
          <div className="text-2xl font-medium mono">{Math.round(metrics.memory)}%</div>
          <div className="w-full bg-white/5 h-1 mt-2 rounded-full overflow-hidden">
            <div 
              className="h-full bg-accent-green transition-all duration-500" 
              style={{ width: `${metrics.memory}%` }} 
            />
          </div>
        </div>
      </div>

      <div className="bg-white/5 p-4 rounded-xl border border-white/5 flex-1 flex flex-col min-h-0">
        <div className="flex items-center justify-between mb-4">
          <span className="text-[10px] font-bold mono uppercase text-white/40">eBPF Hardware Orchestration</span>
          <Shield size={14} className="text-accent-blue opacity-50" />
        </div>
        <div className="flex-1 min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={history}>
              <Line 
                type="monotone" 
                dataKey="cpu" 
                stroke="#007AFF" 
                strokeWidth={2} 
                dot={false} 
                isAnimationActive={false}
              />
              <Line 
                type="monotone" 
                dataKey="mem" 
                stroke="#34C759" 
                strokeWidth={2} 
                dot={false} 
                isAnimationActive={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white/5 p-4 rounded-xl border border-white/5 h-48 flex flex-col min-h-0">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-bold mono uppercase text-white/40">Kernel Event Log</span>
          <Activity size={14} className="text-accent-red opacity-50" />
        </div>
        <div className="flex-1 overflow-y-auto space-y-1 text-[10px] mono">
          {logs.slice(0, 20).map((log, i) => (
            <div key={i} className="flex gap-2">
              <span className="text-white/20">[{log.timestamp}]</span>
              <span className={
                log.level === 'ERROR' ? 'text-accent-red' : 
                log.level === 'WARN' ? 'text-yellow-500' : 
                'text-accent-green'
              }>
                {log.level}
              </span>
              <span className="text-white/40">[{log.module}]</span>
              <span className="text-white/80">{log.message}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
