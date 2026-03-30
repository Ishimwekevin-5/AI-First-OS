import React from 'react';
import { useKernel } from '../context/KernelContext';
import { Search, File, Tag, Clock, Database } from 'lucide-react';
import { motion } from 'motion/react';

export const SemanticFS: React.FC = () => {
  const { files } = useKernel();
  const [search, setSearch] = React.useState('');

  const filteredFiles = files.filter(f => 
    f.name.toLowerCase().includes(search.toLowerCase()) || 
    f.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b border-white/5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Database size={16} className="text-accent-blue" />
            <span className="text-xs font-bold mono uppercase tracking-widest text-accent-blue">
              Semantic Vector FS
            </span>
          </div>
          <div className="text-[10px] mono text-white/40">NO FOLDERS | ONLY VECTORS</div>
        </div>
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
          <input 
            type="text" 
            placeholder="Search by semantic tag or name..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-md py-2 pl-9 pr-4 text-xs mono focus:outline-none focus:border-accent-blue/50 transition-all"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-2">
        {filteredFiles.map((file, i) => (
          <motion.div 
            key={file.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="group p-3 rounded-md hover:bg-white/5 border border-transparent hover:border-white/10 transition-all cursor-pointer"
          >
            <div className="flex items-start gap-3">
              <div className="p-2 rounded bg-accent-blue/10 text-accent-blue">
                <File size={16} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium mono truncate">{file.name}</span>
                  <span className="text-[10px] text-white/20 mono">{file.type}</span>
                </div>
                <div className="flex flex-wrap gap-1 mt-2">
                  {file.tags.map(tag => (
                    <span key={tag} className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-white/5 text-[10px] text-white/40 mono border border-white/5">
                      <Tag size={8} />
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-2 mt-2 text-[10px] text-white/20 mono">
                  <Clock size={10} />
                  <span>Accessed: {new Date(file.lastAccessed).toLocaleTimeString()}</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
