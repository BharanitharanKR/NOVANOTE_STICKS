import React, { useState } from 'react';
import { Search, Folder, FileText, MoreHorizontal, ArrowUpAz, Calendar, User as UserIcon, Filter } from 'lucide-react';
import { INITIAL_NOTES, TEAM_MEMBERS } from '../constants';

export const Documents: React.FC = () => {
  const [search, setSearch] = useState('');

  const docs = INITIAL_NOTES.filter(n => n.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="h-full bg-[#141415] text-zinc-200 flex flex-col">
      <div className="px-8 py-6 border-b border-zinc-800 bg-[#141415] z-10 sticky top-0">
         <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-zinc-100">Documents</h1>
            <div className="flex gap-3">
               <button className="px-3 py-1.5 text-xs font-medium bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-lg flex items-center gap-2 transition-colors text-zinc-400 hover:text-zinc-200">
                  <Filter size={14} /> Filter
               </button>
               <button className="px-3 py-1.5 text-xs font-medium bg-white hover:bg-zinc-200 text-black rounded-lg transition-colors">
                  + New Doc
               </button>
            </div>
         </div>
         
         <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input 
              className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl py-2 pl-10 pr-4 text-sm text-zinc-200 focus:outline-none focus:border-zinc-700 focus:bg-zinc-900 transition-colors placeholder-zinc-600"
              placeholder="Search documents by title..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
         </div>
      </div>

      <div className="flex-1 overflow-auto p-8">
         <div className="border border-zinc-800 rounded-xl bg-zinc-900/20 overflow-hidden">
            <div className="grid grid-cols-12 gap-4 p-4 border-b border-zinc-800 text-xs font-medium text-zinc-500 uppercase tracking-wider bg-zinc-900/50">
               <div className="col-span-6 flex items-center gap-2 cursor-pointer hover:text-zinc-300"><ArrowUpAz size={12} /> Name</div>
               <div className="col-span-3 flex items-center gap-2 cursor-pointer hover:text-zinc-300"><UserIcon size={12} /> Author</div>
               <div className="col-span-2 flex items-center gap-2 cursor-pointer hover:text-zinc-300"><Calendar size={12} /> Last Modified</div>
               <div className="col-span-1"></div>
            </div>
            
            <div className="divide-y divide-zinc-800/50">
               {/* Folders Mock */}
               {['Engineering', 'Design Assets', 'Legal'].map(folder => (
                  <div key={folder} className="grid grid-cols-12 gap-4 p-3 hover:bg-zinc-800/30 transition-colors items-center group cursor-pointer text-sm">
                     <div className="col-span-6 flex items-center gap-3">
                        <Folder className="w-5 h-5 text-zinc-400/80 fill-zinc-400/10" />
                        <span className="font-medium text-zinc-200">{folder}</span>
                     </div>
                     <div className="col-span-3 text-zinc-500 text-xs">-</div>
                     <div className="col-span-2 text-zinc-500 text-xs">Oct 20, 2023</div>
                     <div className="col-span-1 text-right">
                        <button className="p-1 hover:bg-zinc-700 rounded text-zinc-500 opacity-0 group-hover:opacity-100 transition-opacity"><MoreHorizontal size={14} /></button>
                     </div>
                  </div>
               ))}

               {docs.map(doc => (
                  <div key={doc.id} className="grid grid-cols-12 gap-4 p-3 hover:bg-zinc-800/30 transition-colors items-center group cursor-pointer text-sm">
                     <div className="col-span-6 flex items-center gap-3">
                        <FileText className="w-5 h-5 text-zinc-500" />
                        <span className="text-zinc-300 group-hover:text-white transition-colors">{doc.title || 'Untitled'}</span>
                     </div>
                     <div className="col-span-3 flex items-center gap-2">
                        <img src={TEAM_MEMBERS[0].avatar} className="w-5 h-5 rounded-full" />
                        <span className="text-zinc-400 text-xs">Alex Rivera</span>
                     </div>
                     <div className="col-span-2 text-zinc-500 text-xs">
                        {new Date(doc.updatedAt).toLocaleDateString()}
                     </div>
                     <div className="col-span-1 text-right">
                        <button className="p-1 hover:bg-zinc-700 rounded text-zinc-500 opacity-0 group-hover:opacity-100 transition-opacity"><MoreHorizontal size={14} /></button>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </div>
    </div>
  );
};