
import React, { useState } from 'react';
import { MOCK_STUDENTS } from '../constants';
import { AttendanceStatus } from '../types';

const AttendanceView: React.FC = () => {
  const [selectedClass, setSelectedClass] = useState('XII-IPA-1');
  const [attendance, setAttendance] = useState<Record<string, AttendanceStatus>>({});

  const handleMark = (id: string, status: AttendanceStatus) => {
    setAttendance(prev => ({ ...prev, [id]: status }));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Absensi Digital</h2>
          <p className="text-slate-500">Pencatatan kehadiran harian siswa.</p>
        </div>
        <div className="flex gap-4">
          <select 
            value={selectedClass} 
            onChange={(e) => setSelectedClass(e.target.value)}
            className="bg-white border border-slate-200 rounded-lg px-4 py-2 text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option>XII-IPA-1</option>
            <option>XII-IPA-2</option>
            <option>XI-IPS-1</option>
          </select>
          <button className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium">Simpan Hari Ini</button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <h3 className="font-semibold text-slate-800">Daftar Siswa - {selectedClass}</h3>
          <div className="flex gap-4 text-xs font-semibold text-slate-500">
            <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-emerald-500"></div> Hadir</span>
            <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-amber-500"></div> Telat</span>
            <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-rose-500"></div> Alpa</span>
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {MOCK_STUDENTS.filter(s => s.class === selectedClass).map(student => (
            <div key={student.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-4">
                <img src={student.avatar} className="w-12 h-12 rounded-lg object-cover" alt="" />
                <div>
                  <p className="font-bold text-slate-800">{student.name}</p>
                  <p className="text-sm text-slate-500">{student.nisn}</p>
                </div>
              </div>
              <div className="flex gap-2">
                {[
                  { id: AttendanceStatus.PRESENT, label: 'Hadir', color: 'bg-emerald-500' },
                  { id: AttendanceStatus.LATE, label: 'Telat', color: 'bg-amber-500' },
                  { id: AttendanceStatus.PERMIT, label: 'Izin', color: 'bg-indigo-500' },
                  { id: AttendanceStatus.ABSENT, label: 'Alpa', color: 'bg-rose-500' },
                ].map(status => (
                  <button
                    key={status.id}
                    onClick={() => handleMark(student.id, status.id)}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all border ${
                      attendance[student.id] === status.id 
                        ? `${status.color} text-white border-transparent shadow-md` 
                        : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {status.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AttendanceView;
