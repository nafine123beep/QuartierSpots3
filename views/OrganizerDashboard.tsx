import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ViewState } from '../types';
import { LogOut, Copy, Mail, Trash2, CheckCircle, ExternalLink } from 'lucide-react';

const OrganizerDashboard: React.FC = () => {
  const { setView, setIsOrganizer, eventData, createEvent, spots, deleteSpot } = useApp();
  
  const [form, setForm] = useState({
    title: '',
    date: '',
    start: '',
    end: ''
  });

  const handleLogout = () => {
    setIsOrganizer(false);
    setView(ViewState.LANDING);
  };

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    const slug = form.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const link = `${window.location.origin}/#event/${slug}`;
    createEvent({
      title: form.title,
      date: form.date,
      startTime: form.start,
      endTime: form.end,
      link
    });
  };

  const copyLink = () => {
    if (eventData?.link) {
      navigator.clipboard.writeText(eventData.link);
      alert('Link kopiert!');
    }
  };

  const handleEmailAll = () => {
    const emails = [...new Set(spots.map(s => s.contact).filter(c => c && c.includes('@')))];
    if (emails.length === 0) {
      alert("Keine gültigen E-Mail-Adressen gefunden.");
      return;
    }
    window.location.href = `mailto:?bcc=${emails.join(',')}&subject=Info zum Flohmarkt`;
  };

  const handleDeleteSpot = (index: number, id: string) => {
    if (confirm("Diesen Spot wirklich unwiderruflich löschen?")) {
      deleteSpot(id);
    }
  };

  return (
    <div className="flex flex-col h-full bg-gray-100">
      {/* Header */}
      <header className="bg-[#003366] text-white p-4 flex justify-between items-center shadow-md">
        <h1 className="font-bold text-lg">Veranstaltungsbereich</h1>
        <button 
          onClick={handleLogout}
          className="flex items-center gap-2 px-3 py-1.5 border border-white/30 rounded text-sm hover:bg-white/10 transition-colors"
        >
          <LogOut size={14} /> Logout
        </button>
      </header>

      <main className="flex-1 overflow-y-auto p-4 md:p-6">
        <div className="max-w-4xl mx-auto space-y-6">
          
          {/* Create Event Form - Only show if no event exists */}
          {!eventData ? (
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h2 className="text-xl font-bold text-gray-800 mb-2">Neues Event anlegen</h2>
              <p className="text-gray-500 mb-6">Trage hier die Eckdaten für deine Veranstaltung ein.</p>
              
              <form onSubmit={handleCreateEvent} className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Titel</label>
                  <input 
                    required 
                    type="text" 
                    className="w-full border border-gray-300 rounded p-2.5 focus:outline-none focus:ring-2 focus:ring-[#003366]"
                    placeholder="z.B. Hof-Flohmarkt im Neuen Quartier"
                    value={form.title}
                    onChange={e => setForm({...form, title: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Datum</label>
                    <input 
                      required 
                      type="date" 
                      className="w-full border border-gray-300 rounded p-2.5 focus:outline-none focus:ring-2 focus:ring-[#003366]"
                      value={form.date}
                      onChange={e => setForm({...form, date: e.target.value})}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Beginn</label>
                    <input 
                      required 
                      type="time" 
                      className="w-full border border-gray-300 rounded p-2.5 focus:outline-none focus:ring-2 focus:ring-[#003366]"
                      value={form.start}
                      onChange={e => setForm({...form, start: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Ende</label>
                    <input 
                      required 
                      type="time" 
                      className="w-full border border-gray-300 rounded p-2.5 focus:outline-none focus:ring-2 focus:ring-[#003366]"
                      value={form.end}
                      onChange={e => setForm({...form, end: e.target.value})}
                    />
                  </div>
                </div>
                <button type="submit" className="w-full bg-[#003366] text-white font-bold py-3 rounded hover:bg-[#002a55] mt-4">
                  Event erstellen
                </button>
              </form>
            </div>
          ) : (
            /* Active Event Dashboard */
            <div className="space-y-6">
              <div className="bg-white border-l-4 border-green-500 p-6 rounded-lg shadow-sm">
                <h3 className="text-green-600 font-bold text-lg mb-4 flex items-center gap-2">
                  <CheckCircle size={20} /> Aktiv: {eventData.title}
                </h3>
                
                <p className="text-gray-700 mb-2 font-medium">Öffentlicher Link für Teilnehmer:</p>
                <div className="flex gap-2 mb-4">
                  <div className="flex-1 bg-gray-100 p-3 rounded border border-gray-300 font-mono text-sm break-all">
                    {eventData.link}
                  </div>
                  <button 
                    onClick={copyLink}
                    className="bg-gray-200 hover:bg-gray-300 p-3 rounded border border-gray-300 transition-colors"
                    title="Link kopieren"
                  >
                    <Copy size={20} className="text-gray-700" />
                  </button>
                </div>

                <button 
                  onClick={() => setView(ViewState.VISITOR)}
                  className="inline-flex items-center gap-2 bg-[#FFCC00] text-[#003366] font-bold py-2 px-4 rounded hover:brightness-105 transition-all"
                >
                  <ExternalLink size={18} /> Zur Teilnehmer-Ansicht (Demo)
                </button>
              </div>

              {/* Admin Table */}
              <div className="bg-white p-6 rounded-lg shadow-sm overflow-hidden">
                <div className="flex justify-between items-center border-b pb-4 mb-4">
                  <h3 className="font-bold text-lg text-gray-800">Verwaltung: Angemeldete Spots</h3>
                  <button 
                    onClick={handleEmailAll}
                    className="flex items-center gap-2 bg-gray-600 text-white text-sm py-2 px-3 rounded hover:bg-gray-700 transition-colors"
                  >
                    <Mail size={16} /> Alle kontaktieren
                  </button>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[600px] text-left border-collapse">
                    <thead>
                      <tr className="bg-gray-100 text-[#003366]">
                        <th className="p-3 border-b-2 border-gray-200">Adresse / Spot</th>
                        <th className="p-3 border-b-2 border-gray-200">Beschreibung</th>
                        <th className="p-3 border-b-2 border-gray-200">Interne Daten (Privat)</th>
                        <th className="p-3 border-b-2 border-gray-200 w-20">Aktion</th>
                      </tr>
                    </thead>
                    <tbody>
                      {spots.length === 0 ? (
                        <tr><td colSpan={4} className="p-4 text-center text-gray-500">Noch keine Spots eingetragen.</td></tr>
                      ) : (
                        spots.map((spot, idx) => (
                          <tr key={spot.id} className="border-b border-gray-100 hover:bg-gray-50">
                            <td className="p-3 align-top font-bold text-gray-700">{spot.address}</td>
                            <td className="p-3 align-top text-gray-600 text-sm">{spot.description}</td>
                            <td className="p-3 align-top">
                              <span className="inline-block bg-blue-50 text-blue-800 text-xs px-2 py-1 rounded mb-1 mr-1">
                                {spot.name || 'Kein Name'}
                              </span>
                              <span className="inline-block bg-blue-50 text-blue-800 text-xs px-2 py-1 rounded">
                                {spot.contact || 'Kein Kontakt'}
                              </span>
                            </td>
                            <td className="p-3 align-top">
                              <button 
                                onClick={() => handleDeleteSpot(idx, spot.id)}
                                className="w-8 h-8 flex items-center justify-center rounded bg-red-50 text-red-600 border border-red-100 hover:bg-red-600 hover:text-white transition-colors"
                                title="Löschen"
                              >
                                <Trash2 size={16} />
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default OrganizerDashboard;
