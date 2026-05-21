import { useEffect, useState } from 'react';
import api from '../services/api';
import Loader from '../components/ui/Loader';

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [occupancy, setOccupancy] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await api.get('/admin/dashboard');
        setStats(response.data.stats);
        setOccupancy(response.data.occupancy);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return <Loader message="Loading dashboard data..." />;
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <h3 className="text-sm uppercase tracking-wide text-slate-500">Total Students</h3>
          <p className="mt-3 text-3xl font-semibold text-slate-900">{stats?.student_count ?? 0}</p>
        </div>
        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <h3 className="text-sm uppercase tracking-wide text-slate-500">Total Drivers</h3>
          <p className="mt-3 text-3xl font-semibold text-slate-900">{stats?.driver_count ?? 0}</p>
        </div>
        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <h3 className="text-sm uppercase tracking-wide text-slate-500">Pending Payments</h3>
          <p className="mt-3 text-3xl font-semibold text-slate-900">{stats?.pending_payments ?? 0}</p>
        </div>
      </div>

      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <h3 className="text-base font-semibold text-slate-900">Bus Occupancy</h3>
        <div className="mt-4 space-y-3">
          {occupancy.map((row) => (
            <div key={row.bus_number} className="rounded-2xl border border-slate-200 p-4">
              <div className="flex items-center justify-between gap-3">
                <span className="font-semibold text-slate-800">Bus {row.bus_number}</span>
                <span className="text-sm text-slate-600">{row.assigned_students} students</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
