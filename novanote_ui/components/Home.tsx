import React from 'react';
import { motion } from 'framer-motion';
import { Note, Task, Meeting, User } from '../types';
import { FileText, Clock, CheckSquare, Plus, Calendar, ArrowRight, Sun, Moon } from 'lucide-react';

interface HomeProps {
  user: User;
  recentNotes: Note[];
  upcomingMeetings: Meeting[];
  myTasks: Task[];
  onNavigate: (view: string, id?: string) => void;
  onCreateNote: () => void;
}

export const Home: React.FC<HomeProps> = ({ 
  user, 
  recentNotes, 
  upcomingMeetings, 
  myTasks, 
  onNavigate,
  onCreateNote
}) => {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  const Icon = hour < 18 ? Sun : Moon;

  return (
    <div className="h-full overflow-y-auto bg-[#141415] text-zinc-200">
      <div className="max-w-5xl mx-auto px-8 py-12">
        
        {/* Header Section */}
        <header className="mb-12">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 mb-2 text-zinc-400"
          >
             <Icon className="w-5 h-5 text-white" />
             <span className="text-sm font-medium uppercase tracking-wide">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl font-semibold text-zinc-100"
          >
            {greeting}, {user.name.split(' ')[0]}
          </motion.h1>
        </header>

        {/* Quick Actions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
           <QuickActionCard 
              icon={<Plus className="w-6 h-6 text-white" />}
              title="New Note"
              description="Draft ideas or docs"
              onClick={onCreateNote}
              delay={0.2}
           />
           <QuickActionCard 
              icon={<CheckSquare className="w-6 h-6 text-white" />}
              title="My Tasks"
              description={`${myTasks.filter(t => t.status !== 'done').length} pending tasks`}
              onClick={() => onNavigate('tasks')}
              delay={0.3}
           />
           <QuickActionCard 
              icon={<Calendar className="w-6 h-6 text-white" />}
              title="Meetings"
              description={`${upcomingMeetings.length} upcoming today`}
              onClick={() => onNavigate('meetings')}
              delay={0.4}
           />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
           
           {/* Left Col: Recents */}
           <div className="lg:col-span-2 space-y-8">
              <section>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-medium text-zinc-100">Catch up</h2>
                  <button onClick={() => onNavigate('documents')} className="text-xs text-zinc-500 hover:text-zinc-300">View all</button>
                </div>
                <div className="grid grid-cols-1 gap-3">
                   {recentNotes.length > 0 ? recentNotes.map((note, i) => (
                      <motion.div 
                        key={note.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 + (i * 0.05) }}
                        onClick={() => onNavigate('note', note.id)}
                        className="group flex items-center gap-4 p-4 bg-zinc-900/50 hover:bg-zinc-900 border border-zinc-800 hover:border-zinc-700 rounded-xl cursor-pointer transition-all"
                      >
                         <div className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center shrink-0">
                            <FileText className="w-5 h-5 text-zinc-500 group-hover:text-white transition-colors" />
                         </div>
                         <div className="flex-1 min-w-0">
                            <h3 className="font-medium text-zinc-200 truncate">{note.title || 'Untitled'}</h3>
                            <p className="text-xs text-zinc-500 truncate mt-0.5">Edited {new Date(note.updatedAt).toLocaleDateString()}</p>
                         </div>
                         <ArrowRight className="w-4 h-4 text-zinc-600 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                      </motion.div>
                   )) : (
                     <div className="p-8 text-center border border-dashed border-zinc-800 rounded-xl text-zinc-600">No recent activity</div>
                   )}
                </div>
              </section>

              <section>
                 <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-medium text-zinc-100">My Tasks</h2>
                    <button onClick={() => onNavigate('tasks')} className="text-xs text-zinc-500 hover:text-zinc-300">Open Board</button>
                 </div>
                 <div className="space-y-2">
                    {myTasks.slice(0, 3).map(task => (
                       <div key={task.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-zinc-900/50 group transition-colors">
                          <div className={`w-4 h-4 rounded border ${task.status === 'done' ? 'bg-zinc-500 border-zinc-500' : 'border-zinc-600 group-hover:border-zinc-400'} flex items-center justify-center cursor-pointer`}>
                            {task.status === 'done' && <CheckSquare className="w-3 h-3 text-white" />}
                          </div>
                          <span className={`text-sm ${task.status === 'done' ? 'text-zinc-600 line-through' : 'text-zinc-300'}`}>{task.title}</span>
                          <span className={`ml-auto text-[10px] px-2 py-0.5 rounded-full ${
                             task.priority === 'high' ? 'bg-zinc-800 text-zinc-300 border border-zinc-700' : 'bg-zinc-800 text-zinc-500'
                          }`}>
                             {task.priority}
                          </span>
                       </div>
                    ))}
                 </div>
              </section>
           </div>

           {/* Right Col: Agenda */}
           <div className="space-y-6">
              <section>
                 <h2 className="text-lg font-medium text-zinc-100 mb-4">Agenda</h2>
                 <div className="bg-zinc-900/30 border border-zinc-800 rounded-2xl p-5 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl -translate-y-10 translate-x-10 pointer-events-none"></div>
                    
                    {upcomingMeetings.length > 0 ? (
                       <div className="space-y-6 relative z-10">
                          {upcomingMeetings.map((meeting, i) => (
                             <div key={meeting.id} className="relative pl-4 border-l-2 border-zinc-700">
                                <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-white ring-4 ring-[#141415]"></div>
                                <h4 className="text-sm font-medium text-zinc-200">{meeting.title}</h4>
                                <div className="flex items-center gap-2 text-xs text-zinc-500 mt-1">
                                   <Clock className="w-3 h-3" />
                                   <span>{meeting.start.getHours()}:00 - {meeting.end.getHours()}:00</span>
                                </div>
                                <div className="flex -space-x-1.5 mt-3">
                                   {meeting.attendees.slice(0, 3).map(att => (
                                      <img key={att.id} src={att.avatar} className="w-5 h-5 rounded-full border border-zinc-900" title={att.name} />
                                   ))}
                                </div>
                             </div>
                          ))}
                       </div>
                    ) : (
                       <div className="text-sm text-zinc-500 text-center py-4">No meetings left today</div>
                    )}
                 </div>
              </section>
           </div>
        </div>

      </div>
    </div>
  );
};

const QuickActionCard = ({ icon, title, description, onClick, delay }: any) => (
   <motion.button
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      onClick={onClick}
      className="flex flex-col items-start p-5 bg-zinc-900/50 hover:bg-zinc-900 border border-zinc-800 hover:border-zinc-700 rounded-xl transition-all text-left group"
   >
      <div className="mb-3 p-2 bg-zinc-800/80 rounded-lg group-hover:scale-110 transition-transform">
         {icon}
      </div>
      <h3 className="font-semibold text-zinc-200">{title}</h3>
      <p className="text-xs text-zinc-500 mt-1">{description}</p>
   </motion.button>
)