import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { ViewState } from './types';
import LandingPage from './views/LandingPage';
import AuthView from './views/AuthView';
import OrganizerDashboard from './views/OrganizerDashboard';
import VisitorApp from './views/VisitorApp';

const Main: React.FC = () => {
  const { view } = useApp();

  switch (view) {
    case ViewState.LANDING:
      return <LandingPage />;
    case ViewState.LOGIN:
    case ViewState.REGISTER:
      return <AuthView />;
    case ViewState.DASHBOARD:
      return <OrganizerDashboard />;
    case ViewState.VISITOR:
      return <VisitorApp />;
    default:
      return <LandingPage />;
  }
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <Main />
    </AppProvider>
  );
};

export default App;
