import { useEffect, useMemo, useState } from 'react';
import api from '../services/api';

function RoutesPage() {
  const [routes, setRoutes] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRoutes = async () => {
      try {
        const response = await api.get('/admin/routes');
        setRoutes(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchRoutes();
  }, []);

  const filteredRoutes = useMemo(() => {
    return routes.filter((route) => route.route_name.toLowerCase().includes(query.toLowerCase()));
  }, [routes, query]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Routes</h1>
          <p className="text-sm text-slate-500">Manage bus routes and timings.</p>
        </div>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search routes"
          className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm focus:border-slate-800 md:w-80"
        />
      </div>

      {loading ? (
        <div className="rounded-3xl bg-white p-6 text-slate-600">Loading routes...</div>
      ) : (
        <div className="overflow-x-auto rounded-3xl bg-white p-4 shadow-sm">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-4 py-3 text-left font-medium">Route Name</th>
                <th className="px-4 py-3 text-left font-medium">Start Point</th>
                <th className="px-4 py-3 text-left font-medium">End Point</th>
                <th className="px-4 py-3 text-left font-medium">Time</th>
                <th className="px-4 py-3 text-left font-medium">Fare</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRoutes.map((route) => (
                <tr key={route.id} className="hover:bg-slate-50">
                  <td className="px-4 py-4">{route.route_name}</td>
                  <td className="px-4 py-4">{route.start_point}</td>
                  <td className="px-4 py-4">{route.end_point}</td>
                  <td className="px-4 py-4">{route.estimated_time}</td>
                  <td className="px-4 py-4">{route.fare}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredRoutes.length === 0 && <p className="mt-4 text-sm text-slate-500">No routes found.</p>}
        </div>
      )}
    </div>
  );
}

export default RoutesPage;
