
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const data = [
  { name: 'Senin', absensi: 98, telat: 2 },
  { name: 'Selasa', absensi: 95, telat: 5 },
  { name: 'Rabu', absensi: 92, telat: 8 },
  { name: 'Kamis', absensi: 97, telat: 3 },
  { name: 'Jumat', absensi: 90, telat: 10 },
];

const DashboardView: React.FC = () => {
  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-2xl font-bold text-slate-800">Selamat Pagi, Admin!</h2>
        <p className="text-slate-500">Berikut adalah ringkasan aktivitas sekolah hari ini.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Total Siswa', value: '1,240', color: 'bg-blue-500', icon: '👨‍🎓' },
          { label: 'Total Guru', value: '85', color: 'bg-indigo-500', icon: '👩‍🏫' },
          { label: 'Kehadiran Hari Ini', value: '94.2%', color: 'bg-emerald-500', icon: '✅' },
          { label: 'Laporan BK', value: '3', color: 'bg-rose-500', icon: '🚨' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between">
            <div>
              <p className="text-slate-500 text-sm mb-1">{stat.label}</p>
              <p className="text-2xl font-bold text-slate-800">{stat.value}</p>
            </div>
            <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center text-white text-2xl`}>
              {stat.icon}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold mb-6">Tren Kehadiran Mingguan</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip cursor={{fill: '#f8fafc'}} />
                <Bar dataKey="absensi" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold mb-6">Aktivitas Terbaru</h3>
          <div className="space-y-4">
            {[
              { text: 'Absensi Guru Dr. Hendra Wijaya selesai', time: '07:15', type: 'info' },
              { text: 'Siswa Siti Aminah (XII-IPA-1) terlambat', time: '07:45', type: 'warning' },
              { text: 'Nilai Ujian Matematika Bab 3 telah diunggah', time: '09:00', type: 'success' },
              { text: 'Laporan BK baru: Siswa kedapatan merokok', time: '10:15', type: 'danger' },
            ].map((activity, i) => (
              <div key={i} className="flex items-center gap-4 py-2 border-b border-slate-50 last:border-0">
                <span className="text-sm font-medium text-slate-400 w-12">{activity.time}</span>
                <p className="text-sm text-slate-700">{activity.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;
