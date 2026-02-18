
import React from 'react';

interface LoginViewProps {
  onLogin: () => void;
  onSwitchRegister: () => void;
}

const LoginView: React.FC<LoginViewProps> = ({ onLogin, onSwitchRegister }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 border border-slate-100">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center font-bold text-3xl text-white mx-auto mb-4 shadow-lg shadow-indigo-200">E</div>
          <h1 className="text-2xl font-bold text-slate-800">Selamat Datang Kembali</h1>
          <p className="text-slate-500 mt-2">Masuk ke panel manajemen sekolah Anda</p>
        </div>

        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Email Sekolah</label>
            <input 
              type="email" 
              required
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              placeholder="admin@sekolah.sch.id"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Kata Sandi</label>
            <input 
              type="password" 
              required
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              placeholder="••••••••"
            />
          </div>
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 cursor-pointer text-slate-600">
              <input type="checkbox" className="rounded text-indigo-600" /> Ingat saya
            </label>
            <a href="#" className="text-indigo-600 font-semibold hover:underline">Lupa sandi?</a>
          </div>
          <button 
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-indigo-100 mt-4"
          >
            Masuk Sekarang
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-100 text-center">
          <p className="text-slate-600">Belum punya akun?</p>
          <button 
            onClick={onSwitchRegister}
            className="text-indigo-600 font-bold hover:underline mt-1"
          >
            Daftarkan Sekolah Anda
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginView;
