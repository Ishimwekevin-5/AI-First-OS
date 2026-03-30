/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { KernelProvider } from './context/KernelContext';
import { KernelTerminal } from './components/KernelTerminal';
import { SystemMonitor } from './components/SystemMonitor';
import { SemanticFS } from './components/SemanticFS';
import { WasmSandbox } from './components/WasmSandbox';
import { Window } from './components/Window';
import { cn } from './lib/utils';
import { 
  Terminal as TerminalIcon, 
  Activity, 
  Database, 
  Box, 
  Wifi, 
  Battery, 
  Search, 
  Command,
  Apple,
  Cpu,
  ShieldCheck
} from 'lucide-react';
import { motion, AnimatePresence, useDragControls } from 'motion/react';

export default function App() {
  const [windowStates, setWindowStates] = useState({
    terminal: { isOpen: true, isMinimized: false, isMaximized: false, zIndex: 10 },
    monitor: { isOpen: true, isMinimized: false, isMaximized: false, zIndex: 20 },
    fs: { isOpen: true, isMinimized: false, isMaximized: false, zIndex: 30 },
    wasm: { isOpen: true, isMinimized: false, isMaximized: false, zIndex: 40 }
  });

  const terminalControls = useDragControls();
  const monitorControls = useDragControls();
  const fsControls = useDragControls();
  const wasmControls = useDragControls();

  const [maxZ, setMaxZ] = useState(50);

  const bringToFront = (key: keyof typeof windowStates) => {
    const newZ = maxZ + 1;
    setMaxZ(newZ);
    setWindowStates(prev => ({
      ...prev,
      [key]: { ...prev[key], zIndex: newZ }
    }));
  };

  const toggleWindow = (key: keyof typeof windowStates) => {
    if (!windowStates[key].isOpen || windowStates[key].isMinimized) {
      bringToFront(key);
    }
    setWindowStates(prev => ({
      ...prev,
      [key]: { 
        ...prev[key], 
        isOpen: true, 
        isMinimized: !prev[key].isMinimized 
      }
    }));
  };

  const closeWindow = (key: keyof typeof windowStates) => {
    setWindowStates(prev => ({
      ...prev,
      [key]: { ...prev[key], isOpen: false }
    }));
  };

  const minimizeWindow = (key: keyof typeof windowStates) => {
    setWindowStates(prev => ({
      ...prev,
      [key]: { ...prev[key], isMinimized: true }
    }));
  };

  const maximizeWindow = (key: keyof typeof windowStates) => {
    bringToFront(key);
    setWindowStates(prev => ({
      ...prev,
      [key]: { ...prev[key], isMaximized: !prev[key].isMaximized }
    }));
  };

  return (
    <KernelProvider>
      <div className="macos-bg h-screen w-screen flex flex-col relative select-none">
        {/* Top Menu Bar */}
        <header className="h-7 glass border-none flex items-center justify-between px-4 z-[9999]">
          <div className="flex items-center gap-4 text-[13px] font-semibold">
            <Apple size={16} className="text-white" />
            <span className="font-bold">AetherOS</span>
            <span className="font-normal opacity-80">Kernel</span>
            <span className="font-normal opacity-80">Hardware</span>
            <span className="font-normal opacity-80">Security</span>
            <span className="font-normal opacity-80">View</span>
          </div>
          <div className="flex items-center gap-4 text-[13px]">
            <div className="flex items-center gap-1 opacity-80">
              <ShieldCheck size={14} className="text-accent-green" />
              <span>Secure</span>
            </div>
            <div className="flex items-center gap-1 opacity-80">
              <Cpu size={14} className="text-accent-blue" />
              <span>AI Sync</span>
            </div>
            <Wifi size={16} className="opacity-80" />
            <Battery size={16} className="opacity-80" />
            <Search size={16} className="opacity-80" />
            <span className="font-medium">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
          </div>
        </header>

        {/* Desktop Area */}
        <main className="flex-1 p-6 relative overflow-hidden">
          <AnimatePresence>
            {/* Terminal Window */}
            {windowStates.terminal.isOpen && !windowStates.terminal.isMinimized && (
              <motion.div 
                drag={!windowStates.terminal.isMaximized}
                dragControls={terminalControls}
                dragListener={false}
                dragMomentum={false}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ 
                  opacity: 1, 
                  scale: 1, 
                  y: 0,
                  top: windowStates.terminal.isMaximized ? 0 : undefined,
                  left: windowStates.terminal.isMaximized ? 0 : undefined,
                  width: windowStates.terminal.isMaximized ? '100%' : 600,
                  height: windowStates.terminal.isMaximized ? 'calc(100% - 28px)' : 400,
                  zIndex: windowStates.terminal.isMaximized ? 9000 : windowStates.terminal.zIndex
                }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                style={{ 
                  position: 'absolute',
                  top: windowStates.terminal.isMaximized ? 0 : 40,
                  left: windowStates.terminal.isMaximized ? 0 : 40,
                }}
                onPointerDown={() => bringToFront('terminal')}
              >
                <Window 
                  title="Terminal — AetherOS" 
                  icon={<TerminalIcon size={14} />} 
                  className="h-full"
                  onClose={() => closeWindow('terminal')}
                  onMinimize={() => minimizeWindow('terminal')}
                  onMaximize={() => maximizeWindow('terminal')}
                  isMaximized={windowStates.terminal.isMaximized}
                  dragControls={terminalControls}
                >
                  <KernelTerminal />
                </Window>
              </motion.div>
            )}

            {/* System Monitor Window */}
            {windowStates.monitor.isOpen && !windowStates.monitor.isMinimized && (
              <motion.div 
                drag={!windowStates.monitor.isMaximized}
                dragControls={monitorControls}
                dragListener={false}
                dragMomentum={false}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ 
                  opacity: 1, 
                  scale: 1, 
                  y: 0,
                  top: windowStates.monitor.isMaximized ? 0 : undefined,
                  right: windowStates.monitor.isMaximized ? 0 : undefined,
                  width: windowStates.monitor.isMaximized ? '100%' : 400,
                  height: windowStates.monitor.isMaximized ? 'calc(100% - 28px)' : 500,
                  zIndex: windowStates.monitor.isMaximized ? 9000 : windowStates.monitor.zIndex
                }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                style={{ 
                  position: 'absolute',
                  top: windowStates.monitor.isMaximized ? 0 : 60,
                  right: windowStates.monitor.isMaximized ? 0 : 40,
                }}
                onPointerDown={() => bringToFront('monitor')}
              >
                <Window 
                  title="System Monitor" 
                  icon={<Activity size={14} />} 
                  className="h-full"
                  onClose={() => closeWindow('monitor')}
                  onMinimize={() => minimizeWindow('monitor')}
                  onMaximize={() => maximizeWindow('monitor')}
                  isMaximized={windowStates.monitor.isMaximized}
                  dragControls={monitorControls}
                >
                  <SystemMonitor />
                </Window>
              </motion.div>
            )}

            {/* Semantic FS Window */}
            {windowStates.fs.isOpen && !windowStates.fs.isMinimized && (
              <motion.div 
                drag={!windowStates.fs.isMaximized}
                dragControls={fsControls}
                dragListener={false}
                dragMomentum={false}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ 
                  opacity: 1, 
                  scale: 1, 
                  y: 0,
                  bottom: windowStates.fs.isMaximized ? 0 : undefined,
                  left: windowStates.fs.isMaximized ? 0 : undefined,
                  width: windowStates.fs.isMaximized ? '100%' : 350,
                  height: windowStates.fs.isMaximized ? 'calc(100% - 28px)' : 450,
                  zIndex: windowStates.fs.isMaximized ? 9000 : windowStates.fs.zIndex
                }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                style={{ 
                  position: 'absolute',
                  bottom: windowStates.fs.isMaximized ? 0 : 120,
                  left: windowStates.fs.isMaximized ? 0 : 80,
                }}
                onPointerDown={() => bringToFront('fs')}
              >
                <Window 
                  title="Semantic FS" 
                  icon={<Database size={14} />} 
                  className="h-full"
                  onClose={() => closeWindow('fs')}
                  onMinimize={() => minimizeWindow('fs')}
                  onMaximize={() => maximizeWindow('fs')}
                  isMaximized={windowStates.fs.isMaximized}
                  dragControls={fsControls}
                >
                  <SemanticFS />
                </Window>
              </motion.div>
            )}

            {/* WASM Sandbox Window */}
            {windowStates.wasm.isOpen && !windowStates.wasm.isMinimized && (
              <motion.div 
                drag={!windowStates.wasm.isMaximized}
                dragControls={wasmControls}
                dragListener={false}
                dragMomentum={false}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ 
                  opacity: 1, 
                  scale: 1, 
                  y: 0,
                  bottom: windowStates.wasm.isMaximized ? 0 : undefined,
                  right: windowStates.wasm.isMaximized ? 0 : undefined,
                  width: windowStates.wasm.isMaximized ? '100%' : 300,
                  height: windowStates.wasm.isMaximized ? 'calc(100% - 28px)' : 350,
                  zIndex: windowStates.wasm.isMaximized ? 9000 : windowStates.wasm.zIndex
                }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                style={{ 
                  position: 'absolute',
                  bottom: windowStates.wasm.isMaximized ? 0 : 160,
                  right: windowStates.wasm.isMaximized ? 0 : 80,
                }}
                onPointerDown={() => bringToFront('wasm')}
              >
                <Window 
                  title="WASM Sandboxes" 
                  icon={<Box size={14} />} 
                  className="h-full"
                  onClose={() => closeWindow('wasm')}
                  onMinimize={() => minimizeWindow('wasm')}
                  onMaximize={() => maximizeWindow('wasm')}
                  isMaximized={windowStates.wasm.isMaximized}
                  dragControls={wasmControls}
                >
                  <WasmSandbox />
                </Window>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Bottom Dock */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-[10000]">
          <div className="glass rounded-2xl p-2 flex items-center gap-2 border-white/20">
            <DockItem 
              icon={<TerminalIcon size={24} />} 
              active={windowStates.terminal.isOpen && !windowStates.terminal.isMinimized} 
              onClick={() => toggleWindow('terminal')} 
              color="bg-black"
            />
            <DockItem 
              icon={<Activity size={24} />} 
              active={windowStates.monitor.isOpen && !windowStates.monitor.isMinimized} 
              onClick={() => toggleWindow('monitor')} 
              color="bg-accent-blue"
            />
            <DockItem 
              icon={<Database size={24} />} 
              active={windowStates.fs.isOpen && !windowStates.fs.isMinimized} 
              onClick={() => toggleWindow('fs')} 
              color="bg-accent-green"
            />
            <DockItem 
              icon={<Box size={24} />} 
              active={windowStates.wasm.isOpen && !windowStates.wasm.isMinimized} 
              onClick={() => toggleWindow('wasm')} 
              color="bg-accent-yellow"
            />
            <div className="w-px h-8 bg-white/10 mx-1" />
            <DockItem 
              icon={<Command size={24} />} 
              active={false} 
              onClick={() => {}} 
              color="bg-white/10"
            />
          </div>
        </div>
      </div>
    </KernelProvider>
  );
}

function DockItem({ icon, active, onClick, color }: { icon: React.ReactNode, active: boolean, onClick: () => void, color: string }) {
  return (
    <div 
      onClick={onClick}
      className={cn(
        "dock-item w-12 h-12 rounded-xl flex items-center justify-center cursor-pointer relative group",
        color
      )}
    >
      <div className="text-white group-hover:scale-110 transition-transform">
        {icon}
      </div>
      {active && (
        <div className="absolute -bottom-1.5 w-1 h-1 bg-white rounded-full" />
      )}
      
      {/* Tooltip */}
      <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-black/80 backdrop-blur-md rounded text-[10px] text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap border border-white/10">
        {active ? 'Hide' : 'Show'}
      </div>
    </div>
  );
}
