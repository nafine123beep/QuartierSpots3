import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ViewState } from '../types';
import { ArrowLeft } from 'lucide-react';

const AuthView: React.FC = () => {
  const { view, setView, setIsOrganizer } = useApp();
  const [formData, setFormData] = useState({ email: '', password: '', name: '' });

  const isRegister = view === ViewState.REGISTER;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate Auth
    alert("Login erfolgreich! (Veranstalter-Modus)");
    setIsOrganizer(true);
    setView(ViewState.DASHBOARD);
  };

  return (
    <div className="w-full h-full bg-gray-50 flex flex-col overflow-y-auto">
      <div className="p-5 flex items-center gap-3">
        <button 
          onClick={() => setView(ViewState.LANDING)}
          className="text-[#003366] hover:bg-gray-200 p-2 rounded-full transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
        <span className="font-semibold text-gray-700">Startseite</span>
      </div>

      <div className="w-full max-w-md mx-auto p-5 mt-4">
        <h2 className="text-2xl font-bold text-[#003366] mb-2">
          {isRegister ? 'Als Veranstalter:in registrieren' : 'Login für Veranstalter:innen'}
        </h2>
        {isRegister && (
          <p className="text-gray-500 mb-6">Erstelle einen Account, um ein Event anzulegen.</p>
        )}

        {isRegister && (
          <button 
            type="button"
            onClick={handleSubmit}
            className="w-full bg-white border border-gray-300 text-gray-700 font-semibold py-3 px-4 rounded-lg shadow-sm hover:shadow-md transition-shadow flex items-center justify-center gap-3 mb-6"
          >
            <span className="font-serif font-bold text-red-600 text-xl">G</span> Weiter mit Google
          </button>
        )}

        {isRegister && (
          <div className="relative text-center text-gray-400 text-sm mb-6 before:absolute before:top-1/2 before:left-0 before:w-[40%] before:h-px before:bg-gray-300 after:absolute after:top-1/2 after:right-0 after:w-[40%] after:h-px after:bg-gray-300">
            ODER
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegister && (
            <div>
              <label className="block text-sm font-bold text-gray-600 mb-1">Name</label>
              <input
                type="text"
                required
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#003366]"
                placeholder="Max Mustermann"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>
          )}
          <div>
            <label className="block text-sm font-bold text-gray-600 mb-1">E-Mail</label>
            <input
              type="email"
              required
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#003366]"
              placeholder="name@beispiel.de"
              value={formData.email}
              onChange={e => setFormData({...formData, email: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-600 mb-1">Passwort</label>
            <input
              type="password"
              required
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#003366]"
              value={formData.password}
              onChange={e => setFormData({...formData, password: e.target.value})}
            />
          </div>
          
          <button
            type="submit"
            className="w-full bg-[#003366] text-white font-bold py-3.5 rounded-lg hover:bg-[#002a55] transition-colors mt-2"
          >
            {isRegister ? 'Account erstellen' : 'Einloggen'}
          </button>
        </form>

        <div className="mt-6 text-center text-sm">
          {isRegister ? (
            <p>Bereits registriert? <button onClick={() => setView(ViewState.LOGIN)} className="text-[#003366] font-semibold hover:underline">Hier einloggen</button></p>
          ) : (
            <p>Noch kein Account? <button onClick={() => setView(ViewState.REGISTER)} className="text-[#003366] font-semibold hover:underline">Jetzt registrieren</button></p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthView;
