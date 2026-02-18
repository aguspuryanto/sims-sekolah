
import React, { useState } from 'react';
import { MOCK_BK_ENTRIES, MOCK_STUDENTS, MOCK_GRADES } from '../constants';
import { analyzeStudentPerformance } from '../services/geminiService';

const CounselingView: React.FC = () => {
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [analysis, setAnalysis] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!selectedStudentId) return;
    setLoading(true);
    const student = MOCK_STUDENTS.find(s => s.id === selectedStudentId);
    const grades = MOCK_GRADES.find(g => g.studentId === selectedStudentId);
    const logs = MOCK_BK_ENTRIES.filter(e => e.studentId === selectedStudentId);
    
    const result = await analyzeStudentPerformance(student?.name || '', grades, logs);
    setAnalysis(result || "No data available");
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Jurnal BK</h2>
          <p className="text-slate-500">Bimbingan Konseling & Rekam Jejak Perilaku.</p>
        </div>
        <button className="bg-rose-600 hover:bg-rose-700 text-white px-4 py-2 rounded-lg font-medium">
          + Catat Kejadian Baru
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <h3 className="font-semibold mb-4 text-slate-800">Riwayat Kejadian</h3>
            <div className="space-y-4">
              {MOCK_BK_ENTRIES.map(entry => {
                const student = MOCK_STUDENTS.find(s => s.id === entry.studentId);
                return (
                  <div key={entry.id} className="flex gap-4 p-4 border rounded-xl hover:bg-slate-50 transition-colors">
                    <div className={`w-2 rounded-full ${entry.category === 'POSITIVE' ? 'bg-emerald-500' : 'bg-rose-500'}`}></div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-bold text-slate-800">{entry.incident}</h4>
                        <span className="text-xs text-slate-400 font-medium">{entry.date}</span>
                      </div>
                      <p className="text-sm text-indigo-600 font-semibold mb-2">{student?.name} - {student?.class}</p>
                      <p className="text-sm text-slate-600 leading-relaxed">{entry.description}</p>
                      <div className="mt-3 flex items-center gap-2">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${entry.category === 'POSITIVE' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                          {entry.points > 0 ? `+${entry.points}` : entry.points} Points
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-indigo-50 p-6 rounded-xl border border-indigo-100">
            <h3 className="font-bold text-indigo-900 mb-4 flex items-center gap-2">
              <span>✨</span> AI Insight Konseling
            </h3>
            <p className="text-sm text-indigo-700 mb-6">Pilih siswa untuk mendapatkan analisis performa menyeluruh berdasarkan nilai dan perilaku.</p>
            
            <select 
              value={selectedStudentId}
              onChange={(e) => setSelectedStudentId(e.target.value)}
              className="w-full bg-white border border-indigo-200 rounded-lg p-2 mb-4 outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">-- Pilih Siswa --</option>
              {MOCK_STUDENTS.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>

            <button 
              onClick={handleAnalyze}
              disabled={loading || !selectedStudentId}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 rounded-lg transition-all disabled:opacity-50"
            >
              {loading ? 'Menganalisis...' : 'Generate AI Report'}
            </button>

            {analysis && (
              <div className="mt-6 p-4 bg-white rounded-lg border border-indigo-100 shadow-inner">
                <p className="text-xs text-slate-500 italic mb-2">Laporan AI EduManage:</p>
                <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">{analysis}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CounselingView;
