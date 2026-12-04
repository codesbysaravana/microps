import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AetherLanding } from './aether/Landing';
import { PublicLayout } from './aether/Layout';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { Dashboard } from './pages/Dashboard';
import { Docs } from './pages/Docs';
import { Reviews } from './pages/Reviews';
import { Policy } from './pages/Policy';
import { Integrations } from './pages/Integrations';
import { ProtectedRoute } from './components/ProtectedRoute';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<PublicLayout><AetherLanding /></PublicLayout>} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/docs" element={<PublicLayout><Docs /></PublicLayout>} />
        <Route path="/reviews" element={<PublicLayout><Reviews /></PublicLayout>} />
        <Route path="/policy" element={<PublicLayout><Policy /></PublicLayout>} />
        <Route path="/integrations" element={<PublicLayout><Integrations /></PublicLayout>} />
        
        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
