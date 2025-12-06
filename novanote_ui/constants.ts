
import { Note, User, Task, Meeting, Group } from './types';

export const CURRENT_USER: User = {
  id: 'u1',
  name: 'Alex Rivera',
  email: 'alex@novanote.app',
  avatar: 'https://picsum.photos/id/64/100/100',
  status: 'online',
  color: '#8b5cf6'
};

export const TEAM_MEMBERS: User[] = [
  { id: 'u2', name: 'Sarah Chen', email: 'sarah@design.co', avatar: 'https://picsum.photos/id/65/100/100', color: '#ec4899' },
  { id: 'u3', name: 'Mike Ross', email: 'mike@dev.co', avatar: 'https://picsum.photos/id/91/100/100', color: '#10b981' },
  { id: 'u4', name: 'David Kim', email: 'david@product.co', avatar: 'https://picsum.photos/id/103/100/100', color: '#f59e0b' },
];

export const MOCK_TASKS: Task[] = [
  { id: 't1', title: 'Redesign Landing Page', status: 'in-progress', priority: 'high', assignee: CURRENT_USER, tags: ['Design', 'Web'] },
  { id: 't2', title: 'API Integration', status: 'backlog', priority: 'medium', assignee: TEAM_MEMBERS[1], tags: ['Dev'] },
  { id: 't3', title: 'Q3 Financial Report', status: 'done', priority: 'high', tags: ['Finance'] },
  { id: 't4', title: 'User Testing Scripts', status: 'review', priority: 'medium', assignee: TEAM_MEMBERS[0], tags: ['Research'] },
];

export const MOCK_MEETINGS: Meeting[] = [
  { id: 'm1', title: 'Weekly Sync', start: new Date(new Date().setHours(10, 0)), end: new Date(new Date().setHours(11, 0)), attendees: [CURRENT_USER, ...TEAM_MEMBERS] },
  { id: 'm2', title: 'Design Review', start: new Date(new Date().setHours(14, 0)), end: new Date(new Date().setHours(15, 30)), attendees: [CURRENT_USER, TEAM_MEMBERS[0]] },
];

export const INITIAL_NOTES: Note[] = [
  {
    id: 'n1',
    title: 'Product Vision 2025',
    isPrivate: false,
    folderId: 'design-team',
    updatedAt: new Date(),
    authorId: 'u1',
    content: [
      { id: 'b1', type: 'h1', content: 'Product Vision 2025' },
      { id: 'b2', type: 'text', content: 'Our goal is to unify the workspace experience into a single, fluid interface.' },
      { id: 'b3', type: 'bullet', content: 'Seamless transitions between tasks and notes.' },
      { id: 'b4', type: 'bullet', content: 'AI-first approach to documentation.' },
    ]
  },
  {
    id: 'n2',
    title: 'Personal Goals',
    isPrivate: true,
    updatedAt: new Date(),
    authorId: 'u1',
    content: [
      { id: 'b1', type: 'h1', content: 'My Goals' },
      { id: 'b2', type: 'text', content: '1. Learn Rust' },
      { id: 'b3', type: 'text', content: '2. Run a marathon' },
    ]
  },
  {
    id: 'n3',
    title: 'Q4 Marketing Strategy',
    isPrivate: false,
    folderId: 'marketing',
    updatedAt: new Date(Date.now() - 86400000), // Yesterday
    authorId: 'u1',
    content: [
      { id: 'b1', type: 'h1', content: 'Q4 Marketing Strategy' },
      { id: 'b2', type: 'text', content: 'Focus on community growth and developer advocacy.' },
    ]
  }
];

export const GROUPS: Group[] = [
  { 
    id: 'design-team', 
    name: 'Design Team',
    members: [
      { userId: 'u1', role: 'owner' },
      { userId: 'u2', role: 'editor' }
    ]
  },
  { 
    id: 'engineering', 
    name: 'Engineering',
    members: [
      { userId: 'u1', role: 'owner' },
      { userId: 'u3', role: 'editor' }
    ]
  },
  { 
    id: 'marketing', 
    name: 'Marketing',
    members: [
      { userId: 'u1', role: 'owner' },
      { userId: 'u4', role: 'viewer' }
    ]
  },
];
