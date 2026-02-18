
import React, { useState } from 'react';
import { MOCK_STUDENTS, MOCK_TEACHERS } from '../constants';

const UsersView: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'students' | 'teachers'>('students');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Data Master</h2>
          <p className="text-slate-500">Kelola data seluruh civitas akademika.</p>
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
          + Tambah Data Baru
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="flex border-b">
          <button
            onClick={() => setActiveSubTab('students')}
            className={`px-6 py-4 font-medium transition-colors ${activeSubTab === 'students' ? 'border-b-2 border-indigo-600 text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Siswa
          </button>
          <button
            onClick={() => setActiveSubTab('teachers')}
            className={`px-6 py-4 font-medium transition-colors ${activeSubTab === 'teachers' ? 'border-b-2 border-indigo-600 text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Guru
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 text-sm uppercase">
              <tr>
                <th className="px-6 py-4 font-semibold tracking-wider">Nama</th>
                <th className="px-6 py-4 font-semibold tracking-wider">{activeSubTab === 'students' ? 'NISN' : 'NIP'}</th>
                <th className="px-6 py-4 font-semibold tracking-wider">{activeSubTab === 'students' ? 'Kelas' : 'Mata Pelajaran'}</th>
                <th className="px-6 py-4 font-semibold tracking-wider">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {(activeSubTab === 'students' ? MOCK_STUDENTS : MOCK_TEACHERS).map((user) => (
                <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 flex items-center gap-3">
                    <img src={user.avatar} className="w-10 h-10 rounded-full border border-slate-200" alt="" />
                    <span className="font-medium text-slate-800">{user.name}</span>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{'nisn' in user ? user.nisn : (user as any).nip}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${activeSubTab === 'students' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}`}>
                      {'class' in user ? user.class : (user as any).subject}
                    </span>
                  </td>
                  <td className="px-6 py-4 flex gap-2">
                    <button className="text-indigo-600 hover:underline text-sm font-medium">Edit</button>
                    <button className="text-rose-600 hover:underline text-sm font-medium">Hapus</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default UsersView;
