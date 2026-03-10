import { Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import OrientoLanding from './pages/OrientoLanding';

const App = () => (
  <Routes>
    <Route path="/" element={<Suspense fallback={null}><OrientoLanding /></Suspense>} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

export default App;
