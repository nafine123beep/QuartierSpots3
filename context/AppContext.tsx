import React, { createContext, useContext, useState, ReactNode, PropsWithChildren } from 'react';
import { Spot, EventData, ViewState } from '../types';
import { INITIAL_SPOTS } from '../constants';

interface AppContextType {
  view: ViewState;
  setView: (view: ViewState) => void;
  spots: Spot[];
  addSpot: (spot: Omit<Spot, 'id'>) => void;
  deleteSpot: (id: string) => void;
  deleteSpotByDetails: (address: string, name: string, contact: string) => boolean;
  eventData: EventData | null;
  createEvent: (data: EventData) => void;
  isOrganizer: boolean;
  setIsOrganizer: (val: boolean) => void;
  prefilledDeleteAddress: string;
  setPrefilledDeleteAddress: (addr: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Explicitly type the component to ensure children prop is recognized correctly
export const AppProvider: React.FC<PropsWithChildren<{}>> = ({ children }) => {
  const [view, setView] = useState<ViewState>(ViewState.LANDING);
  const [spots, setSpots] = useState<Spot[]>(INITIAL_SPOTS);
  const [eventData, setEventData] = useState<EventData | null>(null);
  const [isOrganizer, setIsOrganizer] = useState(false);
  const [prefilledDeleteAddress, setPrefilledDeleteAddress] = useState('');

  const addSpot = (spotData: Omit<Spot, 'id'>) => {
    const newSpot = { ...spotData, id: Math.random().toString(36).substr(2, 9) };
    setSpots((prev) => [...prev, newSpot]);
  };

  const deleteSpot = (id: string) => {
    setSpots((prev) => prev.filter((s) => s.id !== id));
  };

  const deleteSpotByDetails = (address: string, name: string, contact: string): boolean => {
    const index = spots.findIndex(
      (s) =>
        s.address.trim().toLowerCase() === address.trim().toLowerCase() &&
        s.name.trim().toLowerCase() === name.trim().toLowerCase() &&
        s.contact.trim().toLowerCase() === contact.trim().toLowerCase()
    );

    if (index > -1) {
      const newSpots = [...spots];
      newSpots.splice(index, 1);
      setSpots(newSpots);
      return true;
    }
    return false;
  };

  const createEvent = (data: EventData) => {
    setEventData(data);
  };

  return (
    <AppContext.Provider
      value={{
        view,
        setView,
        spots,
        addSpot,
        deleteSpot,
        deleteSpotByDetails,
        eventData,
        createEvent,
        isOrganizer,
        setIsOrganizer,
        prefilledDeleteAddress,
        setPrefilledDeleteAddress,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};