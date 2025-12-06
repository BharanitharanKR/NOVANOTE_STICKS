
export type View = 'home' | 'inbox' | 'dashboard' | 'meetings' | 'tasks' | 'note' | 'documents' | 'chats' | 'apps';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  status?: 'online' | 'busy' | 'offline';
  color: string; // Cursor color
}

export interface GroupMember {
  userId: string;
  role: 'owner' | 'editor' | 'viewer';
}

export interface Group {
  id: string;
  name: string;
  members: GroupMember[];
}

export interface Note {
  id: string;
  title: string;
  content: Block[];
  updatedAt: Date;
  authorId: string;
  isPrivate: boolean; // Determines if it is in Private or Group
  folderId?: string; // Group ID if not private
  sharedWith?: string[]; // User IDs (legacy, prefer using Group members)
}

export interface Block {
  id: string;
  type: 'h1' | 'h2' | 'text' | 'bullet' | 'image';
  content: string;
}

export interface Task {
  id: string;
  title: string;
  status: 'backlog' | 'in-progress' | 'review' | 'done';
  priority: 'low' | 'medium' | 'high';
  assignee?: User;
  dueDate?: Date;
  tags: string[];
}

export interface Meeting {
  id: string;
  title: string;
  start: Date;
  end: Date;
  attendees: User[];
  link?: string;
}

export type AIChatMessage = {
  role: 'user' | 'model';
  text: string;
};
