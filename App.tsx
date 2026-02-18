
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import DashboardView from './views/DashboardView';
import UsersView from './views/UsersView';
import AttendanceView from './views/AttendanceView';
import CounselingView from './views/CounselingView';
import ExamsView from './views/ExamsView';
import GradesView from './views/GradesView';
import LoginView from './views/LoginView';
import RegisterView from './views/RegisterView';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authView, setAuthView] = useState<'login' | 'register'>('login');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [schoolName, setSchoolName] = useState('EduManage Central High');

  const handleLogin = () => setIsAuthenticated(true);
  const handleLogout = () => {
    setIsAuthenticated(false);
    setActiveTab('dashboard');
  };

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

  if (!isAuthenticated) {
    return authView === 'login' ? (
      <LoginView onLogin={handleLogin} onSwitchRegister={() => setAuthView('register')} />
    ) : (
      <RegisterView 
        onRegister={(name) => {
          setSchoolName(name);
          handleLogin();
        }} 
        onSwitchLogin={() => setAuthView('login')} 
      />
    );
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout} schoolName={schoolName} />
      <main className="flex-1 ml-64 p-8 transition-all">
        <div className="max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
