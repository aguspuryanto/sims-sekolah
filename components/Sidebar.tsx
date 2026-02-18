
import React from 'react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'users', label: 'Data Master', icon: '👥' },
    { id: 'attendance', label: 'Absensi', icon: '📅' },
    { id: 'counseling', label: 'Jurnal BK', icon: '📝' },
    { id: 'exams', label: 'Uji Kompetensi', icon: '🎓' },
    { id: 'grades', label: 'Pengolahan Nilai', icon: '💯' },
  ];

  return (
    <div className="w-64 bg-slate-900 text-white min-h-screen p-4 flex flex-col fixed left-0 top-0 h-full overflow-y-auto">
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-xl">E</div>
        <h1 className="font-bold text-lg tracking-tight uppercase">EduManage <span className="text-indigo-400">Pro</span></h1>
      </div>
      
      <nav className="flex-1">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  activeTab === item.id 
                    ? 'bg-indigo-600 text-white' 
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-auto pt-6 border-t border-slate-800">
        <div className="flex items-center gap-3 px-2">
          <div className="w-10 h-10 rounded-full bg-slate-700"></div>
          <div>
            <p className="text-sm font-semibold">Admin Pusat</p>
            <p className="text-xs text-slate-500">Super Administrator</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
