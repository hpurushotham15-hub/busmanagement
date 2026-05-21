import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Sidebar from './components/layout/Sidebar';
import Navbar from './components/layout/Navbar';
import ProtectedRoute from './components/layout/ProtectedRoute';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import Drivers from './pages/Drivers';
import Buses from './pages/Buses';
import RoutesPage from './pages/Routes';
import Payments from './pages/Payments';
import Reports from './pages/Reports';

function App() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <div className="md:flex">
        {user && <Sidebar />}
        <div className="flex-1">
          {user && <Navbar />}
          <main className="p-4 md:p-6">
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
              <Route path="/students" element={<ProtectedRoute><Students /></ProtectedRoute>} />
              <Route path="/drivers" element={<ProtectedRoute><Drivers /></ProtectedRoute>} />
              <Route path="/buses" element={<ProtectedRoute><Buses /></ProtectedRoute>} />
              <Route path="/routes" element={<ProtectedRoute><RoutesPage /></ProtectedRoute>} />
              <Route path="/payments" element={<ProtectedRoute><Payments /></ProtectedRoute>} />
              <Route path="/reports" element={<ProtectedRoute><Reports /></ProtectedRoute>} />
              <Route path="*" element={<Navigate to={user ? '/' : '/login'} />} />
            </Routes>
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;
