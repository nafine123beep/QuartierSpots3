import React from 'react';
import { useApp } from '../context/AppContext';
import { ViewState } from '../types';
import MapView from '../components/MapView';
import { MAP_CENTER } from '../constants';
import { Map, List, Mail } from 'lucide-react';

const LandingPage: React.FC = () => {
  const { setView } = useApp();

  return (
    <div className="relative w-full h-full bg-[#003366]">
      {/* Background Map */}
      <div className="absolute inset-0 z-0">
        <MapView spots={[]} center={MAP_CENTER} zoom={15} interactive={false} />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 z-10 bg-[#003366]/85 flex flex-col justify-center items-center p-5">
        <div className="bg-white p-8 rounded-xl w-full max-w-md text-center shadow-2xl animate-fade-in-up">
          <header className="mb-6">
            <h1 className="text-[#003366] text-3xl font-bold mb-2">QuartierSpots</h1>
            <p className="text-gray-600">
              Die Plattform für Hof-Flohmärkte und Nachbarschafts-Events.
            </p>
          </header>

          <div className="flex flex-col gap-4">
            <div className="flex gap-2">
              <button
                onClick={() => setView(ViewState.VISITOR)}
                className="flex-1 bg-[#003366] text-white py-4 px-4 rounded-lg font-bold border-b-4 border-[#002244] hover:bg-[#002a55] active:border-b-0 active:translate-y-1 transition-all flex items-center justify-center gap-2"
              >
                <Map size={20} />
                Karte / Liste
              </button>
            </div>

            <button
              onClick={() => window.location.href = 'mailto:info@werderau.de'}
              className="w-full bg-transparent border-2 border-[#003366] text-[#003366] py-3 rounded-lg font-semibold hover:bg-[#003366] hover:text-white transition-colors flex items-center justify-center gap-2"
            >
              <Mail size={18} />
              Support kontaktieren
            </button>
          </div>
        </div>

        <footer className="mt-8 flex gap-6 text-sm text-gray-300">
          <button 
            onClick={() => setView(ViewState.LOGIN)}
            className="hover:text-white hover:underline underline-offset-4 decoration-dotted hover:decoration-solid"
          >
            Veranstalter-Login
          </button>
          <button 
            onClick={() => setView(ViewState.REGISTER)}
            className="hover:text-white hover:underline underline-offset-4 decoration-dotted hover:decoration-solid"
          >
            Event anlegen (Registrieren)
          </button>
        </footer>
      </div>
    </div>
  );
};

export default LandingPage;
