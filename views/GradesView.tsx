
import React from 'react';
import { MOCK_STUDENTS, MOCK_GRADES } from '../constants';

const GradesView: React.FC = () => {
  // Nilai Akhir = (2 x Rata2 Tugas) + UTS + UAS / 4
  const calculateFinalGrade = (assignments: number[], mid: number, final: number) => {
    const avgAssignments = assignments.reduce((a, b) => a + b, 0) / assignments.length;
    return Math.round(((2 * avgAssignments) + mid + final) / 4);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Pengolahan Nilai</h2>
          <p className="text-slate-500">Kalkulasi nilai otomatis berdasarkan bobot kebijakan sekolah.</p>
        </div>
        <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2">
          📥 Export Excel (.xlsx)
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 bg-slate-50/50 flex justify-between items-center border-b border-slate-100">
           <div className="flex gap-4">
              <span className="text-sm font-semibold text-slate-500">Mata Pelajaran: <span className="text-slate-800">Matematika</span></span>
              <span className="text-sm font-semibold text-slate-500">Kelas: <span className="text-slate-800">XII-IPA-1</span></span>
           </div>
           <div className="text-xs bg-indigo-100 text-indigo-700 font-bold px-3 py-1 rounded-full">
             Rumus: (2*Tugas + UTS + UAS) / 4
           </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-white border-b border-slate-100 text-slate-400 text-[11px] uppercase tracking-widest font-bold">
              <tr>
                <th className="px-6 py-4">Siswa</th>
                <th className="px-6 py-4">Avg Tugas</th>
                <th className="px-6 py-4">UTS</th>
                <th className="px-6 py-4">UAS</th>
                <th className="px-6 py-4">Nilai Akhir</th>
                <th className="px-6 py-4">Predikat</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOCK_GRADES.map(grade => {
                const student = MOCK_STUDENTS.find(s => s.id === grade.studentId);
                const finalGrade = calculateFinalGrade(grade.assignments, grade.midExam, grade.finalExam);
                const avgTasks = Math.round(grade.assignments.reduce((a, b) => a + b, 0) / grade.assignments.length);
                
                let predikat = 'D';
                if (finalGrade >= 90) predikat = 'A';
                else if (finalGrade >= 80) predikat = 'B';
                else if (finalGrade >= 70) predikat = 'C';

                return (
                  <tr key={grade.studentId} className="hover:bg-slate-50/50">
                    <td className="px-6 py-4">
                      <p className="font-bold text-slate-800">{student?.name}</p>
                      <p className="text-xs text-slate-400">{student?.nisn}</p>
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-600">{avgTasks}</td>
                    <td className="px-6 py-4 font-medium text-slate-600">{grade.midExam}</td>
                    <td className="px-6 py-4 font-medium text-slate-600">{grade.finalExam}</td>
                    <td className="px-6 py-4">
                      <span className="text-lg font-black text-indigo-600">{finalGrade}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold ${
                        predikat === 'A' ? 'bg-emerald-100 text-emerald-700' :
                        predikat === 'B' ? 'bg-blue-100 text-blue-700' :
                        'bg-amber-100 text-amber-700'
                      }`}>
                        {predikat}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {finalGrade >= 75 ? (
                        <span className="text-emerald-500 font-bold flex items-center gap-1">
                          <span className="text-lg">✓</span> Lulus
                        </span>
                      ) : (
                        <span className="text-rose-500 font-bold flex items-center gap-1">
                          <span className="text-lg">✗</span> Remedial
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      
      <div className="bg-amber-50 p-4 rounded-xl border border-amber-100 flex items-start gap-4">
        <div className="text-2xl text-amber-500">💡</div>
        <div>
          <h4 className="font-bold text-amber-900">Catatan Bobot Nilai</h4>
          <p className="text-sm text-amber-800">Pengaturan bobot dapat diubah di menu Pengaturan Sekolah. Pastikan data absen juga sinkron karena beberapa sekolah menerapkan batas minimum kehadiran (misal: 75%) untuk meluluskan nilai siswa.</p>
        </div>
      </div>
    </div>
  );
};

export default GradesView;
