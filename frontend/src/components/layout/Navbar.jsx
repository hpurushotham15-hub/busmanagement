import { useAuth } from '../../context/AuthContext';

function Navbar() {
  const { user, logout } = useAuth();

  return (
    <div className="flex items-center justify-between bg-white px-4 py-4 shadow-sm sm:px-6">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Welcome back, {user?.name || 'Admin'}</h2>
        <p className="text-sm text-slate-500">Manage buses, routes, students and payments.</p>
      </div>
      <button
        onClick={logout}
        className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"
      >
        Logout
      </button>
    </div>
  );
}

export default Navbar;
