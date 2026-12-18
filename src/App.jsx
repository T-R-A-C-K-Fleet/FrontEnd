import { useCallback, useEffect, useState } from 'react';
import { initialTrucks } from './data.js';
import Landing from './pages/Landing.jsx';
import Auth from './pages/Auth.jsx';
import Overview from './pages/Overview.jsx';
import Metrics from './pages/Metrics.jsx';
import MapPage from './pages/MapPage.jsx';
import Assign from './pages/Assign.jsx';
import Cargo from './pages/Cargo.jsx';
import Admin from './pages/Admin.jsx';

// Hash routing, same URLs as the original: #/home, #/signin, #/overview, ...
// A second hash (e.g. #/home#about) scrolls to that section on the page.
const parseHash = () => {
  const [page, anchor = ''] = window.location.hash.replace(/^#\/?/, '').split('#');
  return { page: (page || 'home').toLowerCase(), anchor };
};

function useHashRoute() {
  const [route, setRoute] = useState(parseHash);
  useEffect(() => {
    const onChange = () => setRoute(parseHash());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}

export default function App() {
  const { page, anchor } = useHashRoute();

  // State shared across pages (the original kept these as globals in app.js).
  const [trucks, setTrucks] = useState(initialTrucks);
  const [selectedTruck, setSelectedTruck] = useState('TRK-105');
  const [inviteNotice, setInviteNotice] = useState('');

  const go = useCallback((name) => {
    window.location.hash = `/${name}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const linkDevice = useCallback((truckId, device) => {
    setTrucks((list) => {
      if (list.some((t) => t.device === device)) return list;
      return list.map((t) => (t.id === truckId && t.device === '—' ? { ...t, status: 'Linked', device } : t));
    });
  }, []);

  const assignTruck = useCallback((truckId, driver) => {
    setTrucks((list) => list.map((truck) =>
      truck.id === truckId ? { ...truck, assignedDriver: driver } : truck
    ));
  }, []);

  useEffect(() => {
    if (anchor) document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth' });
  }, [page, anchor]);

  const shared = { trucks, selectedTruck, setSelectedTruck, linkDevice };

  switch (page) {
    case 'signup': return <Auth signup go={go} />;
    case 'signin': return <Auth go={go} />;
    case 'overview': return <Overview trucks={trucks} />;
    case 'metrics': return <Metrics trucks={trucks} />;
    case 'map': return <MapPage />;
    case 'assign': return <Assign {...shared} assignTruck={assignTruck} />;
    case 'cargo': return <Cargo trucks={trucks} />;
    case 'admin': return <Admin {...shared} inviteNotice={inviteNotice} setInviteNotice={setInviteNotice} />;
    default: return <Landing />;
  }
}
