import React from 'react';
import { Meeting, User } from '../types';
import { Clock, Video, Calendar, MoreVertical, Plus, Users, ArrowRight } from 'lucide-react';

interface MeetingsProps {
  meetings: Meeting[];
  users: User[];
}

export const Meetings: React.FC<MeetingsProps> = ({ meetings, users }) => {
  return (
    <div className="h-full overflow-y-auto bg-zinc-950 p-8">
       <div className="max-w-5xl mx-auto">
         <header className="flex justify-between items-end mb-10 border-b border-zinc-800 pb-6">
            <div>
              <h1 className="text-3xl font-bold text-zinc-100 mb-2">Meetings</h1>
              <p className="text-zinc-500">Manage your schedule and upcoming team syncs.</p>
            </div>
            <button className="bg-white text-black px-4 py-2 rounded-full font-medium hover:bg-zinc-200 transition-colors flex items-center gap-2">
              <Plus size={18} /> Schedule Meeting
            </button>
         </header>

         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Upcoming List */}
            <div className="lg:col-span-2 space-y-6">
               <h2 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-4">Upcoming</h2>
               
               {meetings.map(meeting => (
                 <div key={meeting.id} className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 hover:border-zinc-700 transition-all shadow-sm group">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex gap-4">
                         <div className="w-12 h-12 bg-zinc-800 rounded-lg flex flex-col items-center justify-center text-zinc-400 border border-zinc-700">
                            <span className="text-xs font-semibold uppercase">{meeting.start.toLocaleString('default', { month: 'short' })}</span>
                            <span className="text-lg font-bold text-white">{meeting.start.getDate()}</span>
                         </div>
                         <div>
                            <h3 className="font-semibold text-zinc-100 text-lg">{meeting.title}</h3>
                            <div className="flex items-center gap-3 text-sm text-zinc-500 mt-1">
                               <span className="flex items-center gap-1"><Clock size={14} /> {meeting.start.getHours()}:00 - {meeting.end.getHours()}:00</span>
                               <span className="flex items-center gap-1"><Video size={14} /> Google Meet</span>
                            </div>
                         </div>
                      </div>
                      <button className="opacity-0 group-hover:opacity-100 p-2 hover:bg-zinc-800 rounded text-zinc-500 transition-all"><MoreVertical size={16} /></button>
                    </div>

                    <div className="flex items-center justify-between border-t border-zinc-800/50 pt-4">
                       <div className="flex -space-x-2">
                          {meeting.attendees.map(user => (
                             <img key={user.id} src={user.avatar} className="w-8 h-8 rounded-full border-2 border-zinc-900" title={user.name} />
                          ))}
                          <div className="w-8 h-8 rounded-full bg-zinc-800 border-2 border-zinc-900 flex items-center justify-center text-xs text-zinc-400 font-medium">+2</div>
                       </div>
                       <button className="text-sm text-white underline decoration-zinc-700 font-medium hover:text-zinc-200 flex items-center gap-1">
                         Join Details <ArrowRight size={14} />
                       </button>
                    </div>
                 </div>
               ))}
            </div>

            {/* Mini Calendar / Quick Stats */}
            <div className="space-y-6">
                <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
                   <h3 className="font-medium text-zinc-200 mb-4 flex items-center gap-2"><Calendar size={16} /> October 2023</h3>
                   <div className="grid grid-cols-7 gap-1 text-center text-sm mb-2">
                      {['S','M','T','W','T','F','S'].map(d => <span key={d} className="text-zinc-600 text-xs">{d}</span>)}
                   </div>
                   <div className="grid grid-cols-7 gap-1 text-center text-sm">
                      {Array.from({length: 31}).map((_, i) => {
                         const day = i + 1;
                         const isToday = day === 24;
                         const hasMeeting = [10, 15, 24, 28].includes(day);
                         return (
                            <div key={day} className={`h-8 w-8 flex flex-col items-center justify-center rounded-full relative cursor-pointer hover:bg-zinc-800 ${isToday ? 'bg-white text-black hover:bg-zinc-200' : 'text-zinc-400'}`}>
                               {day}
                               {hasMeeting && !isToday && <div className="absolute bottom-1 w-1 h-1 bg-zinc-400 rounded-full"></div>}
                            </div>
                         )
                      })}
                   </div>
                </div>

                <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
                   <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 bg-zinc-800 rounded-lg text-white"><Users size={18} /></div>
                      <div>
                        <p className="text-xs text-zinc-500 font-medium">Team Sync</p>
                        <p className="text-white font-bold">14 hrs this week</p>
                      </div>
                   </div>
                   <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-white w-[60%] h-full rounded-full"></div>
                   </div>
                </div>
            </div>
         </div>
       </div>
    </div>
  );
};