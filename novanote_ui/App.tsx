
import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Editor } from './components/Editor';
import { Kanban } from './components/Kanban';
import { Meetings } from './components/Meetings';
import { AIPanel } from './components/AIPanel';
import { Home } from './components/Home';
import { Inbox } from './components/Inbox';
import { Documents } from './components/Documents';
import { Chats } from './components/Chats';
import { Apps } from './components/Apps';
import { 
  CURRENT_USER, 
  INITIAL_NOTES, 
  MOCK_TASKS, 
  MOCK_MEETINGS, 
  TEAM_MEMBERS,
  GROUPS as INITIAL_GROUPS
} from './constants';
import { View, Note, Block, GroupMember } from './types';
import { AnimatePresence, motion } from 'framer-motion';

export default function App() {
  const [view, setView] = useState<View>('home'); // Default to home
  const [activeNoteId, setActiveNoteId] = useState<string>('n1');
  const [notes, setNotes] = useState<Note[]>(INITIAL_NOTES);
  const [isAIOpen, setAIOpen] = useState(false);
  const [groups, setGroups] = useState(INITIAL_GROUPS); 
  
  // Handlers
  const handleNavigate = (newView: string, id?: string) => {
    setView(newView as View);
    if (id) setActiveNoteId(id);
  };

  const handleCreateNote = (isPrivate: boolean = true, groupId?: string) => {
    const newNote: Note = {
      id: `n-${Date.now()}`,
      title: '',
      content: [{ id: `b-${Date.now()}`, type: 'h1', content: '' }],
      updatedAt: new Date(),
      authorId: CURRENT_USER.id,
      isPrivate,
      folderId: groupId
    };
    setNotes(prev => [newNote, ...prev]); // Add to top
    setActiveNoteId(newNote.id);
    setView('note');
  };

  const handleUpdateNote = (noteId: string, content: Block[]) => {
    setNotes(prev => prev.map(n => n.id === noteId ? { ...n, content, title: content.find(b => b.type === 'h1')?.content || 'Untitled', updatedAt: new Date() } : n));
  };

  const handleShareNote = (noteId: string, groupName: string, memberIds: string[]) => {
    // 1. Create a new group if it doesn't exist
    const newGroupId = groupName.toLowerCase().replace(/\s+/g, '-');
    let group = groups.find(g => g.id === newGroupId);
    
    if (!group) {
        group = { 
           id: newGroupId, 
           name: groupName,
           members: [
             { userId: CURRENT_USER.id, role: 'owner' },
             ...memberIds.map(id => ({ userId: id, role: 'editor' as const }))
           ]
        };
        setGroups(prev => [...prev, group]);
    }

    // 2. Update the note
    setNotes(prev => prev.map(n => {
      if (n.id === noteId) {
        return { 
            ...n, 
            isPrivate: false, 
            folderId: newGroupId,
            sharedWith: memberIds 
        };
      }
      return n;
    }));
  };

  const handleUpdateGroupMembers = (groupId: string, members: GroupMember[]) => {
    setGroups(prev => prev.map(g => g.id === groupId ? { ...g, members } : g));
  };

  const handleAIAction = (action: string, text?: string) => {
    setAIOpen(true);
  };

  const activeNote = notes.find(n => n.id === activeNoteId);

  const renderContent = () => {
    switch(view) {
        case 'home':
            return (
              <Home 
                user={CURRENT_USER}
                recentNotes={notes.slice(0, 5)}
                upcomingMeetings={MOCK_MEETINGS}
                myTasks={MOCK_TASKS}
                onNavigate={handleNavigate}
                onCreateNote={() => handleCreateNote(true)}
              />
            );
        case 'note':
            return activeNote ? (
              <Editor 
                note={activeNote} 
                groups={groups}
                currentUser={CURRENT_USER}
                onUpdate={handleUpdateNote}
                onShare={handleShareNote}
                onAIAction={handleAIAction}
              />
            ) : <EmptyState message="Select a note" />;
        case 'tasks':
            return <Kanban tasks={MOCK_TASKS} users={[CURRENT_USER, ...TEAM_MEMBERS]} />;
        case 'meetings':
            return <Meetings meetings={MOCK_MEETINGS} users={[CURRENT_USER, ...TEAM_MEMBERS]} />;
        case 'inbox':
            return <Inbox />;
        case 'documents':
            return <Documents />;
        case 'chats':
            return <Chats />;
        case 'apps':
            return <Apps />;
        default:
            return <EmptyState message="Welcome to NovaNote" />;
    }
  }

  return (
    <div className="flex h-screen bg-[#141415] text-zinc-100 font-sans overflow-hidden">
      <Sidebar 
        user={CURRENT_USER}
        notes={notes}
        groups={groups}
        currentView={view}
        currentNoteId={activeNoteId}
        onNavigate={handleNavigate}
        onOpenAI={() => setAIOpen(true)}
        onCreateNote={handleCreateNote}
        onUpdateGroupMembers={handleUpdateGroupMembers}
      />

      <main className="flex-1 relative h-full bg-[#141415]">
         <AnimatePresence mode="wait">
             <motion.div 
                key={view + (activeNoteId || '')} 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }} 
                transition={{ duration: 0.15 }}
                className="h-full"
             >
                {renderContent()}
             </motion.div>
         </AnimatePresence>
      </main>

      <AIPanel 
        isOpen={isAIOpen} 
        onClose={() => setAIOpen(false)} 
        contextContent={view === 'note' && activeNote ? activeNote.content.map(b => b.content).join('\n') : undefined}
      />
    </div>
  );
}

const EmptyState = ({ message }: { message: string }) => (
    <div className="flex flex-col items-center justify-center h-full text-zinc-600 space-y-4 bg-[#141415]">
        <div className="w-16 h-16 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
            <span className="text-2xl">✨</span>
        </div>
        <p className="font-medium">{message}</p>
    </div>
)
