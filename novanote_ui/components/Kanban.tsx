import React from 'react';
import { motion } from 'framer-motion';
import { Task, User } from '../types';
import { Plus, MoreHorizontal, Calendar, AlertCircle } from 'lucide-react';

interface KanbanProps {
  tasks: Task[];
  users: User[];
}

export const Kanban: React.FC<KanbanProps> = ({ tasks, users }) => {
  const columns = [
    { id: 'backlog', label: 'Backlog', color: 'bg-zinc-800' },
    { id: 'in-progress', label: 'In Progress', color: 'bg-zinc-800 text-zinc-200' },
    { id: 'review', label: 'Review', color: 'bg-zinc-800 text-zinc-200' },
    { id: 'done', label: 'Done', color: 'bg-zinc-800 text-zinc-200' }
  ];

  return (
    <div className="h-full overflow-x-auto p-8 bg-zinc-950">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-zinc-100">Tasks</h1>
        <button className="flex items-center gap-2 px-4 py-2 bg-white hover:bg-zinc-200 text-black rounded-md text-sm font-medium transition-colors">
          <Plus size={16} /> New Task
        </button>
      </div>

      <div className="flex gap-6 h-[calc(100%-80px)] min-w-[1000px]">
        {columns.map(col => {
          const colTasks = tasks.filter(t => t.status === col.id);
          
          return (
            <div key={col.id} className="flex-1 flex flex-col min-w-[280px]">
              <div className="flex items-center justify-between mb-4 px-1">
                <div className="flex items-center gap-2">
                   <span className={`px-2 py-0.5 rounded text-xs font-semibold uppercase tracking-wider ${col.color === 'bg-zinc-800' ? 'text-zinc-400 bg-zinc-800' : col.color}`}>
                     {col.label}
                   </span>
                   <span className="text-zinc-600 text-xs font-medium">{colTasks.length}</span>
                </div>
                <div className="flex gap-1">
                    <button className="p-1 hover:bg-zinc-800 rounded text-zinc-500"><Plus size={14} /></button>
                    <button className="p-1 hover:bg-zinc-800 rounded text-zinc-500"><MoreHorizontal size={14} /></button>
                </div>
              </div>

              <div className="flex-1 bg-zinc-900/30 rounded-xl border border-dashed border-zinc-800/50 p-2 space-y-3 overflow-y-auto">
                 {colTasks.map(task => (
                   <motion.div
                      layoutId={task.id}
                      key={task.id}
                      className="group bg-zinc-900 border border-zinc-800 hover:border-zinc-600 p-3 rounded-lg shadow-sm cursor-grab active:cursor-grabbing transition-colors"
                      whileHover={{ y: -2 }}
                   >
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex gap-1 flex-wrap">
                          {task.tags.map(tag => (
                            <span key={tag} className="text-[10px] px-1.5 py-0.5 bg-zinc-800 text-zinc-400 rounded border border-zinc-700">{tag}</span>
                          ))}
                        </div>
                        {task.priority === 'high' && <AlertCircle size={14} className="text-zinc-400" />}
                      </div>
                      
                      <h3 className="text-sm font-medium text-zinc-200 mb-3">{task.title}</h3>
                      
                      <div className="flex items-center justify-between mt-auto">
                         <div className="flex items-center gap-1.5 text-xs text-zinc-500">
                           {task.dueDate && (
                             <>
                               <Calendar size={12} />
                               <span>Oct 24</span>
                             </>
                           )}
                         </div>
                         {task.assignee ? (
                           <img src={task.assignee.avatar} className="w-5 h-5 rounded-full border border-zinc-700" title={task.assignee.name} />
                         ) : (
                           <div className="w-5 h-5 rounded-full border border-dashed border-zinc-600 flex items-center justify-center text-[10px] text-zinc-600">?</div>
                         )}
                      </div>
                   </motion.div>
                 ))}
                 
                 {/* Ghost placeholder for empty columns */}
                 {colTasks.length === 0 && (
                   <div className="h-24 rounded-lg border-2 border-dashed border-zinc-800/50 flex items-center justify-center text-zinc-700 text-sm">
                     Drop items here
                   </div>
                 )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  );
};