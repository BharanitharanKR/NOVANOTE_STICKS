import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Note, Block } from '../types';
import { TEAM_MEMBERS } from '../constants';
import { Share, MessageSquare, GripVertical, CheckCircle2, Users, ArrowLeft, X } from 'lucide-react';

interface EditorProps {
  note: Note;
  groups: { id: string; name: string }[];
  currentUser: User;
  onUpdate: (noteId: string, content: Block[]) => void;
  onShare: (noteId: string, groupName: string, members: string[]) => void;
  onAIAction: (action: string, text?: string) => void;
}

export const Editor: React.FC<EditorProps> = ({ note, groups, currentUser, onUpdate, onShare, onAIAction }) => {
  const [blocks, setBlocks] = useState<Block[]>(note.content);
  const [activeBlockId, setActiveBlockId] = useState<string | null>(null);
  const [cursors, setCursors] = useState<{user: User, blockId: string}[]>([]);
  
  // Collaboration Modal State
  const [showCollabModal, setShowCollabModal] = useState(false);
  const [newGroupName, setNewGroupName] = useState('');
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);

  useEffect(() => {
    setBlocks(note.content);
    if (!note.isPrivate) {
      const interval = setInterval(() => {
        const randomBlock = note.content[Math.floor(Math.random() * note.content.length)]?.id;
        const randomUser = TEAM_MEMBERS[Math.floor(Math.random() * TEAM_MEMBERS.length)];
        setCursors([{ user: randomUser, blockId: randomBlock }]);
      }, 3000);
      return () => clearInterval(interval);
    } else {
      setCursors([]);
    }
  }, [note]);

  const updateBlock = (id: string, newContent: string) => {
    const newBlocks = blocks.map(b => b.id === id ? { ...b, content: newContent } : b);
    setBlocks(newBlocks);
    onUpdate(note.id, newBlocks);
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const newBlock: Block = { id: `b-${Date.now()}`, type: 'text', content: '' };
      const newBlocks = [...blocks];
      newBlocks.splice(index + 1, 0, newBlock);
      setBlocks(newBlocks);
      onUpdate(note.id, newBlocks);
      setTimeout(() => {
        const nextInput = document.getElementById(`block-${newBlock.id}`);
        nextInput?.focus();
      }, 0);
    }
    if (e.key === 'Backspace' && blocks[index].content === '' && blocks.length > 1) {
      e.preventDefault();
      const newBlocks = blocks.filter((_, i) => i !== index);
      setBlocks(newBlocks);
      onUpdate(note.id, newBlocks);
      setTimeout(() => {
        const prevInput = document.getElementById(`block-${blocks[index - 1].id}`);
        prevInput?.focus();
      }, 0);
    }
  };

  const handleStartCollaborating = () => {
    onShare(note.id, newGroupName, selectedMembers);
    setShowCollabModal(false);
    setNewGroupName('');
    setSelectedMembers([]);
  };

  const toggleMemberSelection = (userId: string) => {
    setSelectedMembers(prev => 
      prev.includes(userId) ? prev.filter(id => id !== userId) : [...prev, userId]
    );
  };

  // Get active participants (mocked + real data)
  const collaborators = note.sharedWith 
    ? TEAM_MEMBERS.filter(m => note.sharedWith?.includes(m.id)) 
    : [];

  const renderBlock = (block: Block, index: number) => {
    const activeCursor = cursors.find(c => c.blockId === block.id);
    
    return (
      <div 
        key={block.id} 
        className="group relative flex items-start gap-2 -ml-8 pl-8 py-1"
      >
        <div className="absolute left-0 top-1.5 opacity-0 group-hover:opacity-100 transition-opacity cursor-grab active:cursor-grabbing text-zinc-600">
           <GripVertical size={16} />
        </div>

        <AnimatePresence>
          {activeCursor && (
            <motion.div 
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="absolute -top-4 left-8 z-10 flex items-center pointer-events-none"
            >
              <div 
                className="px-2 py-0.5 text-[10px] font-bold text-white rounded-full uppercase tracking-wider shadow-lg"
                style={{ backgroundColor: activeCursor.user.color }}
              >
                {activeCursor.user.name.split(' ')[0]}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex-1 relative">
           {activeCursor && (
             <div className="absolute left-0 top-0 bottom-0 w-0.5" style={{ backgroundColor: activeCursor.user.color }}></div>
           )}
           
           {block.type === 'h1' ? (
             <input
                id={`block-${block.id}`}
                className="w-full bg-transparent text-4xl font-bold text-zinc-100 focus:outline-none placeholder-zinc-700"
                value={block.content}
                onChange={(e) => updateBlock(block.id, e.target.value)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                placeholder="Page Title"
             />
           ) : block.type === 'bullet' ? (
             <div className="flex gap-2 w-full">
                <span className="text-zinc-500">•</span>
                <input
                  id={`block-${block.id}`}
                  className="flex-1 bg-transparent text-zinc-300 focus:outline-none placeholder-zinc-700"
                  value={block.content}
                  onChange={(e) => updateBlock(block.id, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                />
             </div>
           ) : (
             <input
                id={`block-${block.id}`}
                className="w-full bg-transparent text-zinc-300 focus:outline-none placeholder-zinc-700"
                value={block.content}
                onChange={(e) => updateBlock(block.id, e.target.value)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                placeholder="Type '/' for commands"
                onFocus={() => setActiveBlockId(block.id)}
             />
           )}
        </div>
      </div>
    );
  };

  return (
    <div className="flex h-full bg-[#09090b]">
      <div className="flex-1 overflow-y-auto px-16 py-8 relative scroll-smooth custom-scrollbar">
        {/* Top Header Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between mb-12 pb-4 bg-[#09090b]/80 backdrop-blur-sm border-b border-transparent hover:border-zinc-800 transition-colors">
            <div className="flex items-center gap-3 text-sm text-zinc-500">
               {/* Breadcrumbs */}
               <div className="flex items-center gap-2 px-2 py-1 rounded hover:bg-zinc-800/50 transition-colors cursor-pointer">
                  {note.isPrivate ? <span className="text-zinc-400">Private</span> : <span className="text-zinc-300 font-medium">{groups.find(g => g.id === note.folderId)?.name || note.folderId}</span>}
               </div>
               <span>/</span>
               <span className="text-zinc-200 truncate max-w-[200px] font-medium">{note.title || 'Untitled'}</span>
            </div>

            <div className="flex items-center gap-4">
               {/* Avatar Stack */}
               <div className="flex -space-x-2">
                  <img src={currentUser.avatar} className="w-7 h-7 rounded-full border-2 border-[#09090b] ring-1 ring-zinc-800 z-10" title="You" />
                  {!note.isPrivate && collaborators.map(u => (
                    <img key={u.id} src={u.avatar} className="w-7 h-7 rounded-full border-2 border-[#09090b] ring-1 ring-zinc-800" title={u.name} />
                  ))}
               </div>

               {/* Action Button */}
               {note.isPrivate ? (
                 <button 
                    onClick={() => setShowCollabModal(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-white text-black hover:bg-zinc-200 rounded-lg text-xs font-bold uppercase tracking-wide transition-colors shadow-lg shadow-white/5"
                  >
                    <Users size={14} /> Start Collaborating
                  </button>
               ) : (
                 <button className="flex items-center gap-2 px-3 py-1.5 text-zinc-400 hover:text-zinc-100 border border-zinc-800 rounded-lg text-xs font-medium transition-colors">
                    <Share size={14} /> Shared
                 </button>
               )}
               
               <button className="p-2 text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800 rounded-md transition-colors">
                  <MessageSquare size={18} />
               </button>
            </div>
        </div>

        {/* Editor Content */}
        <div className="max-w-3xl mx-auto space-y-2 pb-32">
          {blocks.map((block, i) => renderBlock(block, i))}
        </div>

        {/* Floating AI Actions */}
        <AnimatePresence>
          {activeBlockId && (
            <motion.div 
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               exit={{ opacity: 0 }}
               className="fixed bottom-8 right-8 bg-zinc-900 border border-zinc-700 rounded-lg shadow-2xl p-2 flex flex-col gap-1 z-30"
            >
               <button 
                className="flex items-center gap-2 px-3 py-2 text-sm text-zinc-300 hover:bg-zinc-800 rounded text-left"
                onClick={() => onAIAction('improve', blocks.find(b => b.id === activeBlockId)?.content)}
               >
                 <SparklesIcon /> Improve Writing
               </button>
               <button 
                className="flex items-center gap-2 px-3 py-2 text-sm text-zinc-300 hover:bg-zinc-800 rounded text-left"
                onClick={() => onAIAction('tasks')}
               >
                 <CheckCircle2 size={14} /> Extract Tasks
               </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Start Collaborating Modal */}
        <AnimatePresence>
          {showCollabModal && (
            <>
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
                onClick={() => setShowCollabModal(false)}
              />
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-xl shadow-2xl z-50 overflow-hidden"
              >
                <div className="p-5 border-b border-zinc-800 flex justify-between items-center">
                   <h3 className="font-semibold text-white">Start Collaborating</h3>
                   <button onClick={() => setShowCollabModal(false)} className="text-zinc-500 hover:text-white"><X size={18} /></button>
                </div>
                
                <div className="p-5 space-y-6">
                   <div className="space-y-2">
                      <label className="text-xs font-semibold text-zinc-400 uppercase">Channel / Group Name</label>
                      <input 
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all"
                        placeholder="e.g. Marketing Launch"
                        value={newGroupName}
                        onChange={(e) => setNewGroupName(e.target.value)}
                        autoFocus
                      />
                   </div>

                   <div className="space-y-2">
                      <label className="text-xs font-semibold text-zinc-400 uppercase">Add Members</label>
                      <div className="max-h-48 overflow-y-auto space-y-1 custom-scrollbar pr-2">
                        {TEAM_MEMBERS.map(member => (
                          <div 
                             key={member.id}
                             onClick={() => toggleMemberSelection(member.id)}
                             className={`flex items-center justify-between p-2 rounded-lg cursor-pointer transition-colors border ${selectedMembers.includes(member.id) ? 'bg-zinc-800 border-zinc-600' : 'bg-zinc-950 border-zinc-800 hover:border-zinc-700'}`}
                          >
                             <div className="flex items-center gap-3">
                                <img src={member.avatar} className="w-8 h-8 rounded-full" />
                                <div>
                                   <p className="text-sm text-zinc-200 font-medium">{member.name}</p>
                                   <p className="text-xs text-zinc-500">{member.email}</p>
                                </div>
                             </div>
                             {selectedMembers.includes(member.id) && <CheckCircle2 size={18} className="text-white" />}
                          </div>
                        ))}
                      </div>
                   </div>
                </div>

                <div className="p-5 border-t border-zinc-800 bg-zinc-900 flex justify-end gap-2">
                   <button 
                     onClick={() => setShowCollabModal(false)}
                     className="px-4 py-2 text-sm text-zinc-400 hover:text-white font-medium"
                   >
                     Cancel
                   </button>
                   <button 
                     disabled={!newGroupName}
                     onClick={handleStartCollaborating}
                     className="px-4 py-2 bg-white hover:bg-zinc-200 disabled:opacity-50 disabled:cursor-not-allowed text-black text-sm font-semibold rounded-lg shadow-lg shadow-zinc-900/20 transition-all"
                   >
                     Create & Share
                   </button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const SparklesIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
)