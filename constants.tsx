
import { Student, Teacher, AttendanceStatus, UserRole, BKEntry, Grade } from './types';

export const MOCK_STUDENTS: Student[] = [
  { id: 'S1', name: 'Ahmad Faisal', nisn: '0012345678', class: 'XII-IPA-1', avatar: 'https://picsum.photos/seed/s1/200' },
  { id: 'S2', name: 'Siti Aminah', nisn: '0087654321', class: 'XII-IPA-1', avatar: 'https://picsum.photos/seed/s2/200' },
  { id: 'S3', name: 'Budi Santoso', nisn: '0055443322', class: 'XII-IPA-2', avatar: 'https://picsum.photos/seed/s3/200' },
];

export const MOCK_TEACHERS: Teacher[] = [
  { id: 'T1', name: 'Dr. Hendra Wijaya', nip: '19850101', subject: 'Matematika', avatar: 'https://picsum.photos/seed/t1/200' },
  { id: 'T2', name: 'Ibu Ratna Sari', nip: '19880202', subject: 'Bahasa Indonesia', avatar: 'https://picsum.photos/seed/t2/200' },
];

export const MOCK_BK_ENTRIES: BKEntry[] = [
  { id: 'BK1', studentId: 'S1', date: '2023-10-24', incident: 'Terlambat Masuk', category: 'NEGATIVE', points: -5, description: 'Siswa datang terlambat 20 menit tanpa alasan jelas.' },
  { id: 'BK2', studentId: 'S2', date: '2023-10-25', incident: 'Menang Lomba Debat', category: 'POSITIVE', points: 20, description: 'Mendapatkan juara 1 tingkat provinsi.' },
];

export const MOCK_GRADES: Grade[] = [
  { studentId: 'S1', subject: 'Matematika', assignments: [85, 90, 80], midExam: 75, finalExam: 88 },
  { studentId: 'S2', subject: 'Matematika', assignments: [95, 92, 98], midExam: 90, finalExam: 95 },
];
