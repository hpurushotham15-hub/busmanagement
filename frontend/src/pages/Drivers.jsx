import { useEffect, useMemo, useState } from 'react';
import api from '../services/api';

function Drivers() {
  const [drivers, setDrivers] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDrivers = async () => {
      try {
        const response = await api.get('/admin/drivers');
        setDrivers(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchDrivers();
  }, []);

  const filteredDrivers = useMemo(() => {
    return drivers.filter((driver) => driver.name.toLowerCase().includes(query.toLowerCase()));
  }, [drivers, query]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Drivers</h1>
          <p className="text-sm text-slate-500">View drivers and route assignments.</p>
        </div>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search drivers"
          className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm focus:border-slate-800 md:w-80"
        />
      </div>

      {loading ? (
        <div className="rounded-3xl bg-white p-6 text-slate-600">Loading drivers...</div>
      ) : (
        <div className="overflow-x-auto rounded-3xl bg-white p-4 shadow-sm">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-4 py-3 text-left font-medium">Name</th>
                <th className="px-4 py-3 text-left font-medium">Email</th>
                <th className="px-4 py-3 text-left font-medium">Phone</th>
                <th className="px-4 py-3 text-left font-medium">License</th>
                <th className="px-4 py-3 text-left font-medium">Bus</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredDrivers.map((driver) => (
                <tr key={driver.id} className="hover:bg-slate-50">
                  <td className="px-4 py-4">{driver.name}</td>
                  <td className="px-4 py-4">{driver.email}</td>
                  <td className="px-4 py-4">{driver.phone}</td>
                  <td className="px-4 py-4">{driver.license_number}</td>
                  <td className="px-4 py-4">{driver.assigned_bus_id || 'Unassigned'}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredDrivers.length === 0 && <p className="mt-4 text-sm text-slate-500">No drivers found.</p>}
        </div>
      )}
    </div>
  );
}

export default Drivers;
