import { useEffect, useMemo, useState } from 'react';
import api from '../services/api';

function Buses() {
  const [buses, setBuses] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBuses = async () => {
      try {
        const response = await api.get('/admin/buses');
        setBuses(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchBuses();
  }, []);

  const filteredBuses = useMemo(() => {
    return buses.filter((bus) => bus.bus_number.toLowerCase().includes(query.toLowerCase()));
  }, [buses, query]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Buses</h1>
          <p className="text-sm text-slate-500">Track buses, capacity and routes.</p>
        </div>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search buses"
          className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm focus:border-slate-800 md:w-80"
        />
      </div>

      {loading ? (
        <div className="rounded-3xl bg-white p-6 text-slate-600">Loading buses...</div>
      ) : (
        <div className="overflow-x-auto rounded-3xl bg-white p-4 shadow-sm">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-4 py-3 text-left font-medium">Bus Number</th>
                <th className="px-4 py-3 text-left font-medium">Capacity</th>
                <th className="px-4 py-3 text-left font-medium">Route</th>
                <th className="px-4 py-3 text-left font-medium">Driver</th>
                <th className="px-4 py-3 text-left font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredBuses.map((bus) => (
                <tr key={bus.id} className="hover:bg-slate-50">
                  <td className="px-4 py-4">{bus.bus_number}</td>
                  <td className="px-4 py-4">{bus.capacity}</td>
                  <td className="px-4 py-4">{bus.route_id || 'Unassigned'}</td>
                  <td className="px-4 py-4">{bus.driver_id || 'Unassigned'}</td>
                  <td className="px-4 py-4">{bus.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredBuses.length === 0 && <p className="mt-4 text-sm text-slate-500">No buses found.</p>}
        </div>
      )}
    </div>
  );
}

export default Buses;
