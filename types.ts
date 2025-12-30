
export enum UserRole {
  GUEST = 'GUEST',
  CUSTOMER = 'CUSTOMER',
  ADMIN = 'ADMIN'
}

export enum AppView {
  LANDING = 'LANDING',
  AUTH = 'AUTH',
  CHAT = 'CHAT',
  ESCALATION = 'ESCALATION',
  THERAPIST_TRANSFER = 'THERAPIST_TRANSFER',
  PRACTITIONER_DASHBOARD = 'PRACTITIONER_DASHBOARD',
  PRACTITIONER_CHAT = 'PRACTITIONER_CHAT',
  BOOKING = 'BOOKING',
  HOW_IT_WORKS = 'HOW_IT_WORKS'
}

export interface Message {
  id: string;
  role: 'user' | 'model' | 'therapist';
  text: string;
  timestamp: Date;
}

export interface UserProfile {
  name: string;
  role: UserRole;
  isAnonymous: boolean;
}

export interface SubjectSession {
  id: string;
  subjectName: string;
  status: 'active' | 'waiting' | 'escalated';
  lastMessage: string;
  time: string;
  isAnonymous: boolean;
}
