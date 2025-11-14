import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import CorporateSignIn from './components/auth/CorporateSignIn';
import Dashboard from './pages/Dashboard';
import MoodCheckin from './pages/checkin/MoodCheckin';
import PersonalInsights from './pages/insights/PersonalInsights';
import ContentLibrary from './pages/library/ContentLibrary';
import CrisisSupport from './pages/CrisisSupport';
import Settings from './pages/Settings';

const App = () => {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/signin" element={<CorporateSignIn />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/checkin" element={<MoodCheckin />} />
          <Route path="/insights" element={<PersonalInsights />} />
          <Route path="/library" element={<ContentLibrary />} />
          <Route path="/crisis" element={<CrisisSupport />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;