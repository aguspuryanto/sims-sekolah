
import React, { useState } from 'react';
import { generateExamQuestions } from '../services/geminiService';

const ExamsView: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [subject, setSubject] = useState('Matematika');
  const [questions, setQuestions] = useState<any[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!topic) return;
    setIsGenerating(true);
    const result = await generateExamQuestions(subject, topic);
    setQuestions(result);
    setIsGenerating(false);
  };

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Uji Kompetensi</h2>
          <p className="text-slate-500">Manajemen bank soal dan penjadwalan ujian.</p>
        </div>
        <div className="flex gap-4">
           <button className="border border-slate-200 bg-white text-slate-700 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-slate-50 transition-colors font-medium">
             📂 Manajemen Berkas
           </button>
           <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium">Buat Jadwal Baru</button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <h3 className="font-bold text-slate-800 mb-4">AI Question Generator</h3>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">Mata Pelajaran</label>
                <select 
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full p-3 bg-slate-50 rounded-xl border border-slate-100 outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option>Matematika</option>
                  <option>Fisika</option>
                  <option>Kimia</option>
                  <option>Biologi</option>
                  <option>Sejarah</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">Topik Pembahasan</label>
                <input 
                  type="text"
                  placeholder="Contoh: Turunan Fungsi Trigonometri"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full p-3 bg-slate-50 rounded-xl border border-slate-100 outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <button 
                onClick={handleGenerate}
                disabled={isGenerating || !topic}
                className="w-full bg-slate-800 hover:bg-black text-white py-3 rounded-xl font-bold transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isGenerating ? 'Menyusun Soal...' : '✨ Susun Soal Otomatis'}
              </button>
            </div>
          </div>

          <div className="bg-indigo-600 p-6 rounded-xl text-white shadow-lg">
            <h4 className="font-bold mb-2">Tips Guru:</h4>
            <p className="text-indigo-100 text-sm italic">"Gunakan AI untuk memvariasikan bank soal agar mencegah kecurangan siswa selama ujian daring."</p>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-4">
          {questions.length > 0 ? (
            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 space-y-8">
              <div className="flex justify-between items-center border-b pb-4">
                <h3 className="text-xl font-bold text-slate-800">Preview Soal: {topic}</h3>
                <button className="text-indigo-600 font-medium hover:underline">Download PDF</button>
              </div>
              {questions.map((q, idx) => (
                <div key={idx} className="space-y-3">
                  <p className="font-semibold text-slate-800">{idx + 1}. {q.question}</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {q.options.map((opt: string, i: number) => (
                      <div key={i} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg border border-slate-100 text-sm">
                        <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center border font-bold text-slate-400">{String.fromCharCode(65 + i)}</span>
                        {opt}
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-emerald-600 font-bold bg-emerald-50 inline-block px-2 py-1 rounded">Kunci Jawaban: {q.answer}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white p-12 rounded-xl shadow-sm border border-dashed border-slate-200 flex flex-col items-center justify-center text-center">
              <div className="text-5xl mb-4">📑</div>
              <p className="text-slate-500 font-medium">Belum ada soal yang disusun.<br/>Masukkan topik untuk mulai membuat bank soal.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExamsView;
