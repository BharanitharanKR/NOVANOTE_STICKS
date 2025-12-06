import React from 'react';
import { Search, ExternalLink, Check } from 'lucide-react';

const APPS = [
  { id: 'slack', name: 'Slack', category: 'Communication', description: 'Send notifications to channels when notes are updated.', connected: true, color: 'bg-[#4A154B]' },
  { id: 'github', name: 'GitHub', category: 'Development', description: 'Link pull requests and issues directly to your tasks.', connected: false, color: 'bg-[#24292e]' },
  { id: 'figma', name: 'Figma', category: 'Design', description: 'Embed live design files into your documents.', connected: true, color: 'bg-[#F24E1E]' },
  { id: 'linear', name: 'Linear', category: 'Project Management', description: 'Sync tasks bi-directionally with Linear.', connected: false, color: 'bg-[#5E6AD2]' },
  { id: 'google', name: 'Google Drive', category: 'Storage', description: 'Attach files from Drive directly.', connected: false, color: 'bg-[#0F9D58]' },
  { id: 'notion', name: 'Notion Import', category: 'Utility', description: 'One-click import from your existing Notion workspace.', connected: false, color: 'bg-zinc-800' },
];

export const Apps: React.FC = () => {
  return (
    <div className="h-full bg-[#141415] text-zinc-200 flex flex-col">
       <div className="px-8 py-8 border-b border-zinc-800">
          <h1 className="text-3xl font-bold text-zinc-100 mb-2">App Integrations</h1>
          <p className="text-zinc-500 max-w-2xl">Supercharge your workspace by connecting your favorite tools.</p>
          
          <div className="mt-8 relative max-w-md">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
             <input 
               className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:border-zinc-600 transition-colors"
               placeholder="Search for an app..."
             />
          </div>
       </div>

       <div className="flex-1 overflow-y-auto p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             {APPS.map(app => (
                <div key={app.id} className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 hover:bg-zinc-900 hover:border-zinc-700 transition-all group flex flex-col h-full">
                   <div className="flex items-start justify-between mb-4">
                      <div className={`w-12 h-12 rounded-xl ${app.color} flex items-center justify-center shadow-lg`}>
                         <span className="text-lg font-bold text-white">{app.name[0]}</span>
                      </div>
                      {app.connected ? (
                         <span className="px-2 py-1 bg-emerald-500/10 text-emerald-400 text-[10px] font-bold uppercase tracking-wider rounded border border-emerald-500/20 flex items-center gap-1">
                            <Check size={10} /> Connected
                         </span>
                      ) : (
                         <button className="text-xs font-medium text-zinc-400 hover:text-white border border-zinc-700 hover:bg-zinc-800 px-3 py-1.5 rounded-lg transition-colors">
                            Connect
                         </button>
                      )}
                   </div>
                   
                   <h3 className="font-bold text-zinc-100 mb-1">{app.name}</h3>
                   <span className="text-xs text-zinc-500 font-medium bg-zinc-800 px-2 py-0.5 rounded-full self-start mb-3">{app.category}</span>
                   <p className="text-sm text-zinc-400 leading-relaxed mb-4 flex-1">{app.description}</p>
                   
                   <button className="text-xs text-white font-medium hover:text-zinc-200 flex items-center gap-1 mt-auto opacity-0 group-hover:opacity-100 transition-opacity">
                      Learn more <ExternalLink size={12} />
                   </button>
                </div>
             ))}
          </div>
       </div>
    </div>
  );
};