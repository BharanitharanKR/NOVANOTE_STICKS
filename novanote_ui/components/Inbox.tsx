import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, MessageSquare, AtSign, CheckCircle2, Clock, Check } from 'lucide-react';
import { TEAM_MEMBERS } from '../constants';

interface Notification {
  id: string;
  type: 'mention' | 'reply' | 'task' | 'system';
  user?: typeof TEAM_MEMBERS[0];
  content: string;
  context: string;
  time: string;
  read: boolean;
}

const MOCK_NOTIFICATIONS: Notification[] = [
  { id: '1', type: 'mention', user: TEAM_MEMBERS[0], content: 'mentioned you in', context: 'Q4 Marketing Strategy', time: '10m ago', read: false },
  { id: '2', type: 'task', user: TEAM_MEMBERS[1], content: 'assigned you a task', context: 'Review Landing Page Copy', time: '1h ago', read: false },
  { id: '3', type: 'reply', user: TEAM_MEMBERS[2], content: 'replied to your comment in', context: 'Product Vision 2025', time: '2h ago', read: true },
  { id: '4', type: 'system', content: 'You were added to the group', context: 'Engineering Team', time: '1d ago', read: true },
];

export const Inbox: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'unread' | 'mentions'>('all');
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);

  const filteredNotifications = notifications.filter(n => {
    if (filter === 'unread') return !n.read;
    if (filter === 'mentions') return n.type === 'mention';
    return true;
  });

  const markAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  return (
    <div className="h-full bg-[#141415] text-zinc-200 flex flex-col">
      <div className="px-8 py-6 border-b border-zinc-800 flex justify-between items-end bg-[#141415]/95 backdrop-blur z-10 sticky top-0">
        <div>
          <h1 className="text-2xl font-bold text-zinc-100 flex items-center gap-2">
            Inbox
            {notifications.some(n => !n.read) && <div className="w-2 h-2 rounded-full bg-white"></div>}
          </h1>
          <p className="text-sm text-zinc-500 mt-1">Stay updated with your team's activity.</p>
        </div>
        <div className="flex gap-1 bg-zinc-900 p-1 rounded-lg border border-zinc-800">
          {(['all', 'unread', 'mentions'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 text-xs font-medium rounded-md capitalize transition-all ${
                filter === f ? 'bg-zinc-800 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-3xl mx-auto space-y-2">
          {filteredNotifications.length > 0 && (
             <div className="flex justify-end mb-4">
                <button onClick={markAllRead} className="text-xs text-zinc-500 hover:text-white flex items-center gap-1 transition-colors">
                  <Check size={14} /> Mark all as read
                </button>
             </div>
          )}

          {filteredNotifications.map((notif, i) => (
            <motion.div
              key={notif.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`group relative flex gap-4 p-4 rounded-xl border transition-all ${
                notif.read 
                  ? 'bg-transparent border-transparent hover:bg-zinc-900/50' 
                  : 'bg-zinc-900/30 border-zinc-800 hover:border-zinc-700 shadow-sm'
              }`}
            >
              <div className="mt-1">
                {notif.type === 'system' ? (
                  <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center border border-zinc-700">
                    <Bell size={16} className="text-zinc-400" />
                  </div>
                ) : (
                  <div className="relative">
                    <img src={notif.user?.avatar} alt="User" className="w-10 h-10 rounded-full border border-zinc-700" />
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-zinc-900 rounded-full flex items-center justify-center border border-zinc-800">
                      {notif.type === 'mention' && <AtSign size={10} className="text-white" />}
                      {notif.type === 'task' && <CheckCircle2 size={10} className="text-white" />}
                      {notif.type === 'reply' && <MessageSquare size={10} className="text-white" />}
                    </div>
                  </div>
                )}
              </div>
              
              <div className="flex-1">
                 <div className="flex justify-between items-start">
                    <p className="text-sm text-zinc-300">
                       <span className="font-semibold text-zinc-100">{notif.user?.name || 'System'}</span> {notif.content} <span className="font-medium text-zinc-400">{notif.context}</span>
                    </p>
                    <span className="text-xs text-zinc-600 whitespace-nowrap ml-4 flex items-center gap-1">
                      <Clock size={12} /> {notif.time}
                    </span>
                 </div>
                 <div className="mt-2 flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    {!notif.read && (
                      <button 
                        onClick={() => markAsRead(notif.id)}
                        className="text-xs font-medium text-zinc-500 hover:text-white bg-zinc-900 px-2 py-1 rounded border border-zinc-800 hover:border-zinc-600 transition-colors"
                      >
                        Mark as read
                      </button>
                    )}
                    <button className="text-xs font-medium text-zinc-500 hover:text-zinc-300 bg-zinc-900 px-2 py-1 rounded border border-zinc-800 hover:border-zinc-700 transition-colors">
                      View details
                    </button>
                 </div>
              </div>

              {!notif.read && (
                <div className="absolute top-1/2 -translate-y-1/2 right-4 w-2 h-2 bg-white rounded-full shadow-lg shadow-white/20 group-hover:opacity-0 transition-opacity" />
              )}
            </motion.div>
          ))}

          {filteredNotifications.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-zinc-500">
               <div className="w-16 h-16 bg-zinc-900 rounded-2xl flex items-center justify-center mb-4 border border-zinc-800">
                 <Bell size={24} className="opacity-20" />
               </div>
               <p>You're all caught up!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};