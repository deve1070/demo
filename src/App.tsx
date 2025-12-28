import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useStore } from './store/useStore';
import Welcome from './components/Welcome';
import Dashboard from './pages/Dashboard';
import Phonics from './pages/Phonics';
import Schedule from './pages/Schedule';
import Profile from './pages/Profile';

function App() {
  const { loadProfiles, currentProfile } = useStore();
  
  useEffect(() => {
    loadProfiles();
  }, [loadProfiles]);
  
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route
          path="/dashboard"
          element={currentProfile ? <Dashboard /> : <Navigate to="/" />}
        />
        <Route
          path="/phonics"
          element={currentProfile ? <Phonics /> : <Navigate to="/" />}
        />
        <Route
          path="/schedule"
          element={currentProfile ? <Schedule /> : <Navigate to="/" />}
        />
        <Route
          path="/profile"
          element={currentProfile ? <Profile /> : <Navigate to="/" />}
        />
      </Routes>
    </Router>
  );
}

export default App;
