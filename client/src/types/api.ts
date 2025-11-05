export type RoleName = 'ADMIN' | 'SUPERVISOR' | 'OPERATOR' | 'ANALYST';

export interface Lead {
  id: string;
  fullName: string;
  email?: string;
  phone?: string;
  status: 'NEW' | 'IN_PROGRESS' | 'WON' | 'LOST';
  owner?: {
    id: string;
    fullName: string;
  } | null;
}

export interface Message {
  id: string;
  body: string;
  sentAt: string;
  direction: 'INBOUND' | 'OUTBOUND' | 'INTERNAL';
  userId?: string;
}

export interface Conversation {
  id: string;
  status: string;
  updatedAt: string;
  lead?: {
    id: string;
    fullName?: string;
    phone?: string;
  } | null;
  messages: Message[];
}

export interface Flow {
  id: string;
  name: string;
  description?: string;
  active: boolean;
  updatedAt: string;
  definition?: Record<string, unknown>;
}
