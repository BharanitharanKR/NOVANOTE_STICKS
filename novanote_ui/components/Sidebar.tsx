import React, { useState } from 'react';
import { 
  Search, 
  Sparkles, 
  Calendar, 
  CheckSquare, 
  ChevronDown, 
  Lock, 
  Hash,
  Plus,
  Home,
  Inbox,
  File,
  MessageCircle,
  PenTool,
  Sticker,
  Users,
  Settings,
  MoreHorizontal,
  X,
  Trash2,
  UserPlus
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Note, Group, GroupMember } from '../types';
import { TEAM_MEMBERS } from '../constants';

interface SidebarProps {
  user: User;
  notes: Note[];
  groups: Group[];
  currentView: string;
  currentNoteId?: string;
  onNavigate: (view: string, id?: string) => void;
  onOpenAI: () => void;
  onCreateNote: (isPrivate: boolean, groupId?: string) => void;
  onUpdateGroupMembers: (groupId: string, members: GroupMember[]) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  user, 
  notes, 
  groups,
  currentView, 
  currentNoteId, 
  onNavigate,
  onOpenAI,
  onCreateNote,
  onUpdateGroupMembers
}) => {
  const [privateOpen, setPrivateOpen] = useState(true);
  const [groupOpen, setGroupOpen] = useState(true);
  const [expandedGroups, setExpandedGroups] = useState<string[]>(['design-team']);
  
  // Group Settings Modal State
  const [editingGroupId, setEditingGroupId] = useState<string | null>(null);

  const toggleGroup = (id: string) => {
    setExpandedGroups(prev => 
      prev.includes(id) ? prev.filter(g => g !== id) : [...prev, id]
    );
  };

  const privateNotes = notes.filter(n => n.isPrivate);
  const groupNotes = notes.filter(n => !n.isPrivate);

  const activeGroup = groups.find(g => g.id === editingGroupId);

  const handleRemoveMember = (userId: string) => {
    if (!activeGroup) return;
    const newMembers = activeGroup.members.filter(m => m.userId !== userId);
    onUpdateGroupMembers(activeGroup.id, newMembers);
  };

  const handleAddMember = (userId: string) => {
    if (!activeGroup) return;
    if (activeGroup.members.find(m => m.userId === userId)) return;
    const newMembers = [...activeGroup.members, { userId, role: 'editor' as const }];
    onUpdateGroupMembers(activeGroup.id, newMembers);
  };

  return (
    <>
      <div className="w-[260px] h-screen bg-[#141415] border-r border-zinc-800 flex flex-col text-sm select-none flex-shrink-0 z-20">
        {/* 1. USER PANEL */}
        <div className="px-4 py-3 flex items-center justify-between hover:bg-zinc-800/50 transition-colors cursor-pointer mb-2 mt-1">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img src={user.avatar} alt="User" className="w-8 h-8 rounded-lg object-cover border border-zinc-700/50" />
              <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-[#141415] ${user.status === 'online' ? 'bg-emerald-500' : 'bg-gray-500'}`} />
            </div>
            <div className="flex flex-col overflow-hidden">
              <span className="font-medium text-zinc-200 truncate text-[13px]">{user.name}</span>
              <span className="text-[11px] text-zinc-500 truncate">Pro Workspace</span>
            </div>
          </div>
          <div className="p-1 rounded hover:bg-zinc-800 text-zinc-500 hover:text-zinc-300 transition-colors">
             <ChevronDown className="w-3.5 h-3.5" />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-3 space-y-6 custom-scrollbar pb-10">
          {/* 2. SEARCH + AI */}
          <div className="space-y-2">
            <div className="flex gap-2">
                <button 
                  className="flex-1 flex items-center gap-2 px-3 py-1.5 text-zinc-400 hover:text-zinc-100 bg-zinc-900/50 hover:bg-zinc-800/50 rounded-lg transition-all border border-zinc-800/50 hover:border-zinc-700 text-xs shadow-sm"
                  onClick={() => {/* Trigger global search */}}
                >
                  <Search className="w-3.5 h-3.5 opacity-70" />
                  <span>Search...</span>
                  <span className="ml-auto opacity-50 text-[10px] border border-zinc-700 px-1 rounded">⌘K</span>
                </button>
                <button 
                  onClick={onOpenAI}
                  className="flex items-center justify-center w-8 h-8 text-white bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 rounded-lg transition-all shadow-sm"
                  title="Ask Nova AI"
                >
                  <Sparkles className="w-4 h-4" />
                </button>
            </div>
          </div>

          {/* 3. PRIMARY NAV */}
          <div className="space-y-0.5">
            <NavItem icon={<Home className="w-4 h-4" />} label="Home" isActive={currentView === 'home'} onClick={() => onNavigate('home')} />
            <NavItem icon={<Inbox className="w-4 h-4" />} label="Inbox" isActive={currentView === 'inbox'} onClick={() => onNavigate('inbox')} badge={3} />
            <NavItem icon={<Calendar className="w-4 h-4" />} label="Meetings" isActive={currentView === 'meetings'} onClick={() => onNavigate('meetings')} />
            <NavItem icon={<CheckSquare className="w-4 h-4" />} label="Tasks" isActive={currentView === 'tasks'} onClick={() => onNavigate('tasks')} />
            <NavItem icon={<File className="w-4 h-4" />} label="Documents" isActive={currentView === 'documents'} onClick={() => onNavigate('documents')} />
            <NavItem icon={<MessageCircle className="w-4 h-4" />} label="Chats" isActive={currentView === 'chats'} onClick={() => onNavigate('chats')} />
          </div>

          {/* 4. ACTION BUTTONS */}
          <div className="space-y-2 pt-2 pb-2">
            <button 
                className="w-full flex items-center justify-center gap-2 py-2 bg-white hover:bg-zinc-200 text-black rounded-lg text-xs font-semibold shadow-md shadow-zinc-900/20 transition-all active:scale-[0.98]"
                onClick={() => onCreateNote(false, 'design-team')}
            >
                <Users className="w-3.5 h-3.5" /> Start Collaborating
            </button>
            <button 
                className="w-full flex items-center justify-center gap-2 py-2 bg-zinc-800/50 hover:bg-zinc-800 text-zinc-300 border border-zinc-700/50 hover:border-zinc-700 rounded-lg text-xs font-medium transition-all active:scale-[0.98]"
                onClick={() => onCreateNote(true)}
            >
                <Plus className="w-3.5 h-3.5" /> Create Note
            </button>
          </div>

          {/* 5. WORKSPACE / CHANNELS */}
          <div>
            <div className="px-2 mb-2 text-[10px] font-bold text-zinc-500 uppercase tracking-widest flex justify-between items-center group">
               <span>Workspace</span>
               <Settings className="w-3 h-3 opacity-0 group-hover:opacity-100 cursor-pointer hover:text-zinc-300 transition-opacity" />
            </div>
            
            <div className="space-y-4">
              {/* PRIVATE */}
              <div>
                <div 
                  className="flex items-center justify-between px-2 py-1 text-xs font-medium text-zinc-400 group cursor-pointer hover:text-zinc-200 transition-colors" 
                  onClick={() => setPrivateOpen(!privateOpen)}
                >
                  <div className="flex items-center gap-1.5">
                    <motion.div animate={{ rotate: privateOpen ? 0 : -90 }} transition={{ duration: 0.1 }}>
                      <ChevronDown className="w-3 h-3 opacity-70" />
                    </motion.div>
                    <span>Private</span>
                  </div>
                  <Plus 
                    className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 hover:text-white transition-opacity p-0.5 hover:bg-zinc-700 rounded" 
                    onClick={(e) => { e.stopPropagation(); onCreateNote(true); }}
                  />
                </div>
                
                <AnimatePresence initial={false}>
                  {privateOpen && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }} 
                      animate={{ height: 'auto', opacity: 1 }} 
                      exit={{ height: 0, opacity: 0 }}
                      className="mt-1 space-y-0.5 overflow-hidden"
                    >
                      {privateNotes.map(note => (
                        <NavItem 
                          key={note.id}
                          icon={<Lock className="w-3 h-3 text-zinc-500" />}
                          label={note.title || 'Untitled'}
                          isActive={currentView === 'note' && currentNoteId === note.id}
                          onClick={() => onNavigate('note', note.id)}
                          depth={1}
                        />
                      ))}
                      {privateNotes.length === 0 && (
                        <div className="px-6 py-1.5 text-xs text-zinc-600 italic">No private notes</div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* SHARED CHANNELS */}
              <div>
                <div 
                  className="flex items-center justify-between px-2 py-1 text-xs font-medium text-zinc-400 group cursor-pointer hover:text-zinc-200 transition-colors" 
                  onClick={() => setGroupOpen(!groupOpen)}
                >
                  <div className="flex items-center gap-1.5">
                    <motion.div animate={{ rotate: groupOpen ? 0 : -90 }} transition={{ duration: 0.1 }}>
                      <ChevronDown className="w-3 h-3 opacity-70" />
                    </motion.div>
                    <span>Channels</span>
                  </div>
                </div>

                <AnimatePresence initial={false}>
                  {groupOpen && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }} 
                      animate={{ height: 'auto', opacity: 1 }} 
                      exit={{ height: 0, opacity: 0 }}
                      className="mt-1 space-y-1 overflow-hidden"
                    >
                      {groups.map(group => {
                        const isExpanded = expandedGroups.includes(group.id);
                        const notesInGroup = groupNotes.filter(n => n.folderId === group.id);
                        
                        return (
                          <div key={group.id}>
                            <div 
                              className="group flex items-center justify-between px-3 py-1.5 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50 rounded-md cursor-pointer transition-colors"
                              onClick={() => toggleGroup(group.id)}
                            >
                              <div className="flex items-center gap-2">
                                <span className="text-opacity-50 text-zinc-500 text-[10px]">{isExpanded ? '▼' : '▶'}</span>
                                <Hash className="w-3.5 h-3.5" />
                                <span className="text-[13px] font-medium">{group.name}</span>
                              </div>
                              <button 
                                onClick={(e) => { e.stopPropagation(); setEditingGroupId(group.id); }}
                                className="opacity-0 group-hover:opacity-100 p-1 hover:bg-zinc-700 rounded text-zinc-500 hover:text-zinc-300 transition-all"
                              >
                                <Settings className="w-3 h-3" />
                              </button>
                            </div>

                            <AnimatePresence>
                              {isExpanded && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  className="space-y-0.5 overflow-hidden"
                                >
                                  {notesInGroup.map(note => (
                                    <NavItem
                                      key={note.id}
                                      icon={<File className="w-3 h-3 text-zinc-500" />}
                                      label={note.title || 'Untitled'}
                                      isActive={currentView === 'note' && currentNoteId === note.id}
                                      onClick={() => onNavigate('note', note.id)}
                                      depth={2}
                                    />
                                  ))}
                                  {notesInGroup.length === 0 && (
                                    <div className="px-9 py-1 text-[11px] text-zinc-600">No notes yet</div>
                                  )}
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* 6. APPS */}
          <div>
            <div className="px-2 mb-2 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Apps</div>
            <div className="space-y-0.5">
              <NavItem icon={<PenTool className="w-4 h-4" />} label="NovaDraw" isActive={currentView === 'apps'} onClick={() => onNavigate('apps')} />
              <NavItem icon={<Sticker className="w-4 h-4" />} label="NovaStick" isActive={currentView === 'apps'} onClick={() => onNavigate('apps')} />
            </div>
          </div>
        </div>
      </div>

      {/* GROUP SETTINGS MODAL */}
      <AnimatePresence>
        {editingGroupId && activeGroup && (
          <>
            <motion.div 
               initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
               className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
               onClick={() => setEditingGroupId(null)}
            />
            <motion.div 
               initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
               className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] bg-zinc-900 border border-zinc-800 rounded-xl shadow-2xl z-50 overflow-hidden"
            >
               <div className="px-6 py-4 border-b border-zinc-800 flex justify-between items-center">
                  <div>
                    <h2 className="text-lg font-semibold text-zinc-100">{activeGroup.name} Settings</h2>
                    <p className="text-xs text-zinc-500">Manage members and permissions</p>
                  </div>
                  <button onClick={() => setEditingGroupId(null)} className="text-zinc-500 hover:text-zinc-200"><X size={18} /></button>
               </div>
               
               <div className="p-6">
                  <h3 className="text-xs font-bold text-zinc-500 uppercase mb-4 tracking-wider">Members</h3>
                  <div className="space-y-3 mb-8">
                     {activeGroup.members.map(member => {
                        const userDetail = TEAM_MEMBERS.find(u => u.id === member.userId) || (member.userId === user.id ? user : null);
                        if (!userDetail) return null;
                        
                        return (
                           <div key={member.userId} className="flex items-center justify-between p-2 rounded-lg hover:bg-zinc-800/50 group">
                              <div className="flex items-center gap-3">
                                 <img src={userDetail.avatar} className="w-8 h-8 rounded-full" />
                                 <div>
                                    <div className="text-sm font-medium text-zinc-200 flex items-center gap-2">
                                       {userDetail.name}
                                       {member.role === 'owner' && <span className="text-[10px] bg-zinc-800 text-zinc-400 px-1.5 py-0.5 rounded">Owner</span>}
                                    </div>
                                    <div className="text-xs text-zinc-500">{userDetail.email}</div>
                                 </div>
                              </div>
                              {member.role !== 'owner' && (
                                <button 
                                  onClick={() => handleRemoveMember(member.userId)}
                                  className="text-zinc-500 hover:text-red-400 p-2 opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                   <Trash2 size={14} />
                                </button>
                              )}
                           </div>
                        );
                     })}
                  </div>

                  <h3 className="text-xs font-bold text-zinc-500 uppercase mb-4 tracking-wider">Add People</h3>
                  <div className="grid grid-cols-2 gap-2">
                     {TEAM_MEMBERS.filter(tm => !activeGroup.members.find(m => m.userId === tm.id)).map(tm => (
                        <button 
                           key={tm.id}
                           onClick={() => handleAddMember(tm.id)}
                           className="flex items-center gap-2 p-2 border border-zinc-800 rounded-lg hover:bg-zinc-800 hover:border-zinc-700 transition-all text-left"
                        >
                           <img src={tm.avatar} className="w-6 h-6 rounded-full" />
                           <span className="text-sm text-zinc-300 truncate">{tm.name}</span>
                           <UserPlus size={14} className="ml-auto text-zinc-500" />
                        </button>
                     ))}
                     {TEAM_MEMBERS.filter(tm => !activeGroup.members.find(m => m.userId === tm.id)).length === 0 && (
                        <div className="col-span-2 text-center text-xs text-zinc-500 py-2">All team members added</div>
                     )}
                  </div>
               </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
  depth?: number;
  badge?: number;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, isActive, onClick, depth = 0, badge }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-md transition-all group relative text-[13px] ${
      isActive 
        ? 'text-white bg-zinc-800 font-medium' 
        : 'text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200'
    }`}
    style={{ paddingLeft: `${12 + depth * 16}px` }}
  >
    <span className={`${isActive ? 'text-white' : 'text-zinc-500 group-hover:text-zinc-400'}`}>{icon}</span>
    <span className="truncate flex-1 text-left">{label}</span>
    {badge && (
      <span className="px-1.5 py-0.5 text-[10px] font-bold bg-white text-black rounded-full leading-none">
        {badge}
      </span>
    )}
  </button>
);