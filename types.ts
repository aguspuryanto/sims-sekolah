
export enum UserRole {
  ADMIN = 'ADMIN',
  TEACHER = 'TEACHER',
  STUDENT = 'STUDENT',
  COUNSELOR = 'COUNSELOR'
}

export enum AttendanceStatus {
  PRESENT = 'PRESENT',
  ABSENT = 'ABSENT',
  LATE = 'LATE',
  PERMIT = 'PERMIT'
}

export interface Student {
  id: string;
  name: string;
  nisn: string;
  class: string;
  avatar: string;
}

export interface Teacher {
  id: string;
  name: string;
  nip: string;
  subject: string;
  avatar: string;
}

export interface AttendanceRecord {
  id: string;
  userId: string;
  date: string;
  status: AttendanceStatus;
  role: UserRole;
}

export interface BKEntry {
  id: string;
  studentId: string;
  date: string;
  incident: string;
  category: 'POSITIVE' | 'NEGATIVE';
  points: number;
  description: string;
}

export interface Grade {
  studentId: string;
  subject: string;
  assignments: number[];
  midExam: number;
  finalExam: number;
}
