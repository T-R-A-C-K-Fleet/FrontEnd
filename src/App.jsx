import { useCallback, useEffect, useState } from 'react';
import { useFleetEdits } from './useFleetEdits.js';
import Landing from './pages/Landing.jsx';
import Auth from './pages/Auth.jsx';
import Overview from './pages/Overview.jsx';
import Metrics from './pages/Metrics.jsx';
import { useReplay } from './useReplay.js';
import MapPage from './pages/MapPage.jsx';
import Assign from './pages/Assign.jsx';
import Cargo from './pages/Cargo.jsx';
import Admin from './pages/Admin.jsx';
import { canAccessPage, getSession } from './auth.js';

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
  const replay = useReplay(['overview', 'metrics'].includes(page));
  const session = getSession();
  const fleetPage = ['overview', 'metrics', 'map', 'assign', 'cargo', 'admin'].includes(page);
  const protectedPage = fleetPage;
  const { trucks, error, save } = useFleetEdits(protectedPage && Boolean(session) && canAccessPage(session?.role, page));
  const [selectedTruck, setSelectedTruck] = useState('TRK-105');
  const [inviteNotice, setInviteNotice] = useState('');

  const go = useCallback(name => {
    window.location.hash = '/' + name;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const linkDevice = useCallback(async (truckId, device) => {
    if (device && trucks.some(t => t.id !== truckId && t.device === device)) return false;
    return save(truckId, 'device', device);
  }, [trucks, save]);

  const assignTruck = useCallback((truckId, driver) => save(truckId, 'driver', driver), [save]);

  useEffect(() => {
    if (anchor) document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth' });
  }, [page, anchor]);

  const shared = { trucks, selectedTruck, setSelectedTruck, linkDevice };
  const renderPage = () => {
    if (protectedPage && !session) return <Auth go={go} />;
    if (protectedPage && !canAccessPage(session.role, page)) {
      return <main style={{ padding: '3rem', textAlign: 'center' }}><h1>Access denied</h1><p>Your role does not have permission to open this page.</p></main>;
    }
    switch (page) {
      case 'signup': return <Auth signup go={go} />;
      case 'signin': return <Auth go={go} />;
      case 'overview': return <Overview trucks={trucks} replay={replay} />;
      case 'metrics': return <Metrics trucks={trucks} replay={replay} />;
      case 'map': return <MapPage trucks={trucks} />;
      case 'assign': return <Assign {...shared} assignTruck={assignTruck} />;
      case 'cargo': return <Cargo trucks={trucks} />;
      case 'admin': return <Admin {...shared} inviteNotice={inviteNotice} setInviteNotice={setInviteNotice} />;
      default: return <Landing />;
    }
  };
  return <>{renderPage()}{fleetPage && error && <div className="fleet-error" role="alert">{error}</div>}</>;
}
