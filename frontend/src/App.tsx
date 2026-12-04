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
        <Route path="/docs" element={<Docs />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/policy" element={<Policy />} />
        <Route path="/integrations" element={<Integrations />} />
        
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
