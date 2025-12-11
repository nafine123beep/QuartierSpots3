import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ViewState, VisitorTab, Spot } from '../types';
import MapView from '../components/MapView';
import { MAP_CENTER, COLORS } from '../constants';
import { Home, List as ListIcon, Map as MapIcon, PlusCircle, Trash2, Mail, Menu, X } from 'lucide-react';

const VisitorApp: React.FC = () => {
  const { 
    setView, 
    spots, 
    eventData, 
    addSpot, 
    setPrefilledDeleteAddress, 
    prefilledDeleteAddress,
    deleteSpotByDetails 
  } = useApp();
  
  const [activeTab, setActiveTab] = useState<VisitorTab>(VisitorTab.LIST);
  const [mapDrawerOpen, setMapDrawerOpen] = useState(false);
  const [selectedSpot, setSelectedSpot] = useState<Spot | null>(null);

  // Forms State
  const [addForm, setAddForm] = useState({ address: '', name: '', contact: '', desc: '', consent: false });
  const [delForm, setDelForm] = useState({ address: prefilledDeleteAddress || '', name: '', contact: '' });

  // Navigation Helper
  const goBack = () => setView(ViewState.LANDING);
  
  const handleDeleteRequest = (address: string) => {
    setPrefilledDeleteAddress(address);
    setDelForm({ ...delForm, address: address });
    setActiveTab(VisitorTab.DELETE);
  };

  const handleSpotClick = (spot: Spot) => {
    setSelectedSpot(spot);
    setActiveTab(VisitorTab.MAP);
    // On mobile, if map drawer is open, we might want to close it or keep it
    if (window.innerWidth < 768) setMapDrawerOpen(true);
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock Geocoding
    const centerLat = 49.418;
    const centerLng = 11.058;
    const lat = centerLat + (Math.random() - 0.5) * 0.01;
    const lng = centerLng + (Math.random() - 0.5) * 0.01;

    addSpot({
      address: addForm.address,
      description: addForm.desc,
      name: addForm.name,
      contact: addForm.contact,
      consent: addForm.consent,
      lat,
      lng
    });

    alert("Spot erfolgreich angelegt!");
    setAddForm({ address: '', name: '', contact: '', desc: '', consent: false });
    setActiveTab(VisitorTab.LIST);
  };

  const handleDeleteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = deleteSpotByDetails(delForm.address, delForm.name, delForm.contact);
    if (success) {
      alert("Spot erfolgreich gelöscht.");
      setDelForm({ address: '', name: '', contact: '' });
      setPrefilledDeleteAddress('');
      setActiveTab(VisitorTab.LIST);
    } else {
      alert("Fehler: Es wurde kein Spot mit diesen exakten Daten gefunden.");
    }
  };

  return (
    <div className="flex flex-col h-full bg-gray-100 relative">
      {/* Header */}
      <header className="bg-[#003366] text-white h-[60px] flex justify-between items-center px-5 shadow-md flex-shrink-0 z-20">
        <h1 className="font-bold text-lg truncate pr-2">
          {eventData ? eventData.title : '2. Hof-Flohmarkt Werderau'}
        </h1>
        <button onClick={goBack} className="text-[#FFCC00] font-bold flex items-center gap-1 hover:brightness-110">
          <Home size={18} /> Start
        </button>
      </header>

      {/* Tabs */}
      <nav className="bg-white border-b border-gray-200 h-[50px] flex flex-shrink-0 z-10">
        <button 
          onClick={() => setActiveTab(VisitorTab.LIST)}
          className={`flex-1 font-bold text-sm flex items-center justify-center gap-2 border-b-4 transition-colors ${activeTab === VisitorTab.LIST ? 'border-[#FFCC00] text-[#003366] bg-gray-50' : 'border-transparent text-gray-500'}`}
        >
          <ListIcon size={18} /> Liste
        </button>
        <button 
          onClick={() => setActiveTab(VisitorTab.MAP)}
          className={`flex-1 font-bold text-sm flex items-center justify-center gap-2 border-b-4 transition-colors ${activeTab === VisitorTab.MAP ? 'border-[#FFCC00] text-[#003366] bg-gray-50' : 'border-transparent text-gray-500'}`}
        >
          <MapIcon size={18} /> Karte
        </button>
        <button 
          onClick={() => setActiveTab(VisitorTab.ADD)}
          className={`flex-1 font-bold text-sm flex items-center justify-center gap-2 border-b-4 transition-colors ${activeTab === VisitorTab.ADD ? 'border-[#FFCC00] text-[#003366] bg-gray-50' : 'border-transparent text-gray-500'}`}
        >
          <PlusCircle size={18} /> Hinzufügen
        </button>
      </nav>

      {/* Content Area */}
      <main className="flex-1 overflow-hidden relative bg-gray-100">
        
        {/* Floating Contact FAB */}
        <a 
          href="mailto:info@werderau.de" 
          title="Veranstalter kontaktieren"
          className="absolute bottom-5 right-5 w-14 h-14 bg-[#FFCC00] text-[#003366] rounded-full flex items-center justify-center shadow-lg z-50 hover:scale-110 transition-transform"
        >
          <Mail size={28} />
        </a>

        {/* View: List */}
        {activeTab === VisitorTab.LIST && (
          <div className="h-full overflow-y-auto p-5 pb-24">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-[#003366] text-xl font-bold mb-4">Alle Spots</h2>
              {spots.length === 0 ? (
                <div className="text-gray-500 text-center py-10">Lade Daten... oder keine Spots vorhanden.</div>
              ) : (
                spots.map((spot, i) => (
                  <div 
                    key={spot.id}
                    onClick={() => handleSpotClick(spot)}
                    className="bg-white rounded-lg p-5 mb-4 shadow-sm border-l-[6px] border-[#003366] relative cursor-pointer active:scale-[0.99] transition-transform hover:shadow-md group"
                  >
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleDeleteRequest(spot.address); }}
                      className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-red-50 text-red-500 border border-red-100 hover:bg-red-500 hover:text-white transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                      title="Diesen Spot löschen"
                    >
                      <Trash2 size={14} />
                    </button>
                    <h3 className="text-[#003366] text-lg font-bold mb-1">{spot.address}</h3>
                    <p className="text-gray-600">{spot.description}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* View: Map */}
        <div className={`h-full w-full relative ${activeTab === VisitorTab.MAP ? 'block' : 'hidden'}`}>
          <MapView 
            spots={spots} 
            center={MAP_CENTER} 
            onDeleteRequest={handleDeleteRequest} 
            onMarkerClick={(spot) => { setSelectedSpot(spot); setMapDrawerOpen(true); }}
            selectedSpot={selectedSpot}
          />
          
          <button 
            onClick={() => setMapDrawerOpen(!mapDrawerOpen)}
            className="absolute bottom-5 left-5 z-[1000] bg-[#003366] text-white px-5 py-3 rounded-full font-bold shadow-lg flex items-center gap-2 hover:bg-[#002a55]"
          >
            <Menu size={18} /> Liste
          </button>

          {/* Drawer */}
          <div className={`absolute top-0 left-0 h-full w-[300px] md:w-[350px] bg-white z-[1001] shadow-2xl transition-transform duration-300 transform flex flex-col ${mapDrawerOpen ? 'translate-x-0' : '-translate-x-full'}`}>
            <div className="flex justify-between items-center p-4 bg-gray-100 border-b">
              <span className="font-bold text-gray-700">Spots in der Nähe</span>
              <button onClick={() => setMapDrawerOpen(false)} className="text-gray-500 hover:text-black">
                <X size={24} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-2">
              {spots.map((spot) => (
                <div 
                  key={spot.id}
                  onClick={() => {
                    setSelectedSpot(spot);
                    if(window.innerWidth < 768) setMapDrawerOpen(false);
                  }}
                  className="bg-white border border-gray-100 p-3 mb-2 rounded shadow-sm hover:bg-gray-50 cursor-pointer"
                >
                  <h4 className="text-[#003366] font-bold text-sm mb-1">{spot.address}</h4>
                  <p className="text-gray-600 text-xs">{spot.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* View: Add Form */}
        {activeTab === VisitorTab.ADD && (
          <div className="h-full overflow-y-auto p-5 pb-24">
            <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-bold text-gray-800 mb-6">Deinen Spot eintragen</h3>
              <form onSubmit={handleAddSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Adresse</label>
                  <input 
                    required 
                    type="text" 
                    placeholder="Straße, Hausnummer, Stadt"
                    className="w-full border border-gray-300 rounded p-3 focus:ring-2 focus:ring-[#003366] focus:outline-none"
                    value={addForm.address}
                    onChange={e => setAddForm({...addForm, address: e.target.value})}
                  />
                </div>
                
                <div className="flex items-start gap-3 bg-blue-50 p-3 rounded">
                  <input 
                    required 
                    type="checkbox" 
                    id="consent"
                    className="mt-1 w-5 h-5 text-[#003366]"
                    checked={addForm.consent}
                    onChange={e => setAddForm({...addForm, consent: e.target.checked})}
                  />
                  <label htmlFor="consent" className="text-sm text-gray-700 leading-snug">
                    Ich bin damit einverstanden, dass meine Adresse öffentlich auf der Karte angezeigt wird.
                  </label>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Dein Name (Optional)</label>
                  <input 
                    type="text" 
                    placeholder="Name"
                    className="w-full border border-gray-300 rounded p-3 focus:ring-2 focus:ring-[#003366] focus:outline-none"
                    value={addForm.name}
                    onChange={e => setAddForm({...addForm, name: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Kontakt (Optional)</label>
                  <input 
                    type="text" 
                    placeholder="Email oder Telefonnummer"
                    className="w-full border border-gray-300 rounded p-3 focus:ring-2 focus:ring-[#003366] focus:outline-none"
                    value={addForm.contact}
                    onChange={e => setAddForm({...addForm, contact: e.target.value})}
                  />
                </div>
                
                <p className="text-xs text-gray-500 bg-gray-50 p-2 rounded">
                  Hinweis: Name und E-Mail-Adresse werden nicht öffentlich angezeigt. Daten dienen lediglich der Kontaktaufnahme seitens der Veranstalter:innen.
                </p>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Was verkaufst du?</label>
                  <textarea 
                    required
                    rows={3}
                    placeholder="z.B. Kindersachen, Bücher..."
                    className="w-full border border-gray-300 rounded p-3 focus:ring-2 focus:ring-[#003366] focus:outline-none"
                    value={addForm.desc}
                    onChange={e => setAddForm({...addForm, desc: e.target.value})}
                  ></textarea>
                </div>

                <button type="submit" className="w-full bg-[#003366] text-white font-bold py-3.5 rounded-lg hover:bg-[#002a55] transition-colors mt-2">
                  Absenden
                </button>
              </form>
            </div>
          </div>
        )}

        {/* View: Delete Form */}
        {activeTab === VisitorTab.DELETE && (
          <div className="h-full overflow-y-auto p-5 pb-24">
            <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-sm border border-red-200">
              <h3 className="text-xl font-bold text-red-600 mb-2">Spot löschen</h3>
              <p className="text-gray-600 mb-6">Bitte gib deine Daten ein, um deinen Spot zu verifizieren und zu löschen.</p>
              
              <form onSubmit={handleDeleteSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Adresse (exakt wie beim Eintrag)</label>
                  <input 
                    required 
                    type="text" 
                    className="w-full border border-gray-300 rounded p-3 focus:ring-2 focus:ring-red-500 focus:outline-none"
                    value={delForm.address}
                    onChange={e => setDelForm({...delForm, address: e.target.value})}
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Dein Name (wie beim Eintrag)</label>
                  <input 
                    type="text" 
                    className="w-full border border-gray-300 rounded p-3 focus:ring-2 focus:ring-red-500 focus:outline-none"
                    value={delForm.name}
                    onChange={e => setDelForm({...delForm, name: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Kontakt (wie beim Eintrag)</label>
                  <input 
                    type="text" 
                    className="w-full border border-gray-300 rounded p-3 focus:ring-2 focus:ring-red-500 focus:outline-none"
                    value={delForm.contact}
                    onChange={e => setDelForm({...delForm, contact: e.target.value})}
                  />
                </div>

                <button type="submit" className="w-full bg-red-600 text-white font-bold py-3.5 rounded-lg hover:bg-red-700 transition-colors mt-4">
                  Endgültig löschen
                </button>
                <button 
                  type="button" 
                  onClick={() => setActiveTab(VisitorTab.LIST)}
                  className="w-full bg-gray-200 text-gray-800 font-bold py-3.5 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Abbrechen
                </button>
              </form>
            </div>
          </div>
        )}

      </main>
    </div>
  );
};

export default VisitorApp;
