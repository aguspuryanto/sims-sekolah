
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import DashboardView from './views/DashboardView';
import UsersView from './views/UsersView';
import AttendanceView from './views/AttendanceView';
import CounselingView from './views/CounselingView';
import ExamsView from './views/ExamsView';
import GradesView from './views/GradesView';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <DashboardView />;
      case 'users': return <UsersView />;
      case 'attendance': return <AttendanceView />;
      case 'counseling': return <CounselingView />;
      case 'exams': return <ExamsView />;
      case 'grades': return <GradesView />;
      default: return <DashboardView />;
    }
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 ml-64 p-8 transition-all">
        <div className="max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
