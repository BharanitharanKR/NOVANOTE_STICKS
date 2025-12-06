import React, { useState } from 'react';
import { Hash, Search, Phone, Video, Info, Paperclip, Smile, Send } from 'lucide-react';
import { TEAM_MEMBERS } from '../constants';

const CHANNELS = ['general', 'design', 'engineering', 'random'];
const DMS = TEAM_MEMBERS;

export const Chats: React.FC = () => {
  const [activeChannel, setActiveChannel] = useState('design');

  return (
    <div className="h-full bg-[#141415] text-zinc-200 flex overflow-hidden">
      {/* Chat Sidebar */}
      <div className="w-64 bg-zinc-900 border-r border-zinc-800 flex flex-col">
         <div className="p-4 border-b border-zinc-800">
            <h2 className="font-bold text-zinc-100 mb-4 px-2">Messages</h2>
            <div className="relative">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-500" />
               <input 
                  className="w-full bg-zinc-950/50 border border-zinc-800 rounded-lg py-1.5 pl-9 pr-3 text-xs text-zinc-300 focus:outline-none focus:border-zinc-700 placeholder-zinc-600"
                  placeholder="Find a conversation..."
               />
            </div>
         </div>
         
         <div className="flex-1 overflow-y-auto p-2 space-y-6">
            <div>
               <h3 className="px-3 mb-2 text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Channels</h3>
               <div className="space-y-0.5">
                  {CHANNELS.map(c => (
                     <button 
                        key={c}
                        onClick={() => setActiveChannel(c)}
                        className={`w-full flex items-center gap-2 px-3 py-1.5 rounded-md text-sm transition-colors ${
                           activeChannel === c ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
                        }`}
                     >
                        <Hash size={14} className="opacity-50" /> {c}
                     </button>
                  ))}
               </div>
            </div>

            <div>
               <h3 className="px-3 mb-2 text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Direct Messages</h3>
               <div className="space-y-0.5">
                  {DMS.map(u => (
                     <button 
                        key={u.id}
                        className="w-full flex items-center gap-2 px-3 py-1.5 rounded-md text-sm text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50 transition-colors"
                     >
                        <div className="relative">
                           <img src={u.avatar} className="w-5 h-5 rounded-full" />
                           <div className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-zinc-900 border border-zinc-800">
                              <div className="w-full h-full rounded-full bg-emerald-500"></div>
                           </div>
                        </div>
                        {u.name}
                     </button>
                  ))}
               </div>
            </div>
         </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-[#141415]">
         <div className="h-16 border-b border-zinc-800 flex items-center justify-between px-6 bg-[#141415]/95 backdrop-blur">
            <div className="flex items-center gap-2">
               <Hash className="text-zinc-500" />
               <h3 className="font-bold text-zinc-100">{activeChannel}</h3>
               <span className="text-xs text-zinc-500 ml-2 border-l border-zinc-700 pl-3">Team collaboration for all design things</span>
            </div>
            <div className="flex items-center gap-4 text-zinc-400">
               <button className="hover:text-zinc-200"><Phone size={18} /></button>
               <button className="hover:text-zinc-200"><Video size={18} /></button>
               <button className="hover:text-zinc-200"><Info size={18} /></button>
            </div>
         </div>

         <div className="flex-1 overflow-y-auto p-6 space-y-6">
            <div className="flex gap-4">
               <img src={TEAM_MEMBERS[0].avatar} className="w-9 h-9 rounded-lg mt-1" />
               <div>
                  <div className="flex items-baseline gap-2">
                     <span className="font-bold text-zinc-200">{TEAM_MEMBERS[0].name}</span>
                     <span className="text-[10px] text-zinc-500">10:42 AM</span>
                  </div>
                  <p className="text-zinc-300 text-sm mt-1 leading-relaxed">
                     Hey team, I just uploaded the latest mockups to the shared drive. Let me know what you think about the new contrast ratio on dark mode.
                  </p>
               </div>
            </div>

            <div className="flex gap-4">
               <img src={TEAM_MEMBERS[1].avatar} className="w-9 h-9 rounded-lg mt-1" />
               <div>
                  <div className="flex items-baseline gap-2">
                     <span className="font-bold text-zinc-200">{TEAM_MEMBERS[1].name}</span>
                     <span className="text-[10px] text-zinc-500">10:45 AM</span>
                  </div>
                  <p className="text-zinc-300 text-sm mt-1 leading-relaxed">
                     Looks great! I'll review the CSS variables to ensure we can implement it cleanly.
                  </p>
                  <div className="mt-2 inline-flex items-center gap-2 px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg">
                     <div className="w-8 h-8 bg-zinc-800 text-white rounded flex items-center justify-center font-bold text-xs">FIG</div>
                     <div className="text-xs">
                        <p className="text-zinc-300 font-medium">Design_System_v2.fig</p>
                        <p className="text-zinc-500">12 MB</p>
                     </div>
                  </div>
               </div>
            </div>
         </div>

         <div className="p-4 bg-zinc-900 border-t border-zinc-800">
            <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-2 flex items-end gap-2 focus-within:ring-1 focus-within:ring-zinc-700 transition-all">
               <button className="p-2 text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800 rounded-lg"><Paperclip size={18} /></button>
               <textarea 
                  className="flex-1 bg-transparent border-none focus:ring-0 text-sm text-zinc-200 placeholder-zinc-600 resize-none py-2 max-h-32"
                  placeholder={`Message #${activeChannel}...`}
                  rows={1}
               />
               <button className="p-2 text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800 rounded-lg"><Smile size={18} /></button>
               <button className="p-2 bg-white hover:bg-zinc-200 text-black rounded-lg"><Send size={16} /></button>
            </div>
         </div>
      </div>
    </div>
  );
};