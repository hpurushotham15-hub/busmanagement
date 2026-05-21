import { useEffect, useMemo, useState } from 'react';
import api from '../services/api';

const initialForm = {
  bus_number: '',
  capacity: '',
  route_id: '',
  driver_id: '',
  registration_number: '',
  bus_model: '',
  manufacturer: '',
  manufactured_year: '',
  insurance_company: '',
  insurance_policy_number: '',
  insurance_expiry: '',
  status: 'active',
};

function Buses() {
  const [buses, setBuses] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(initialForm);
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const fetchBuses = async () => {
    try {
      const response = await api.get('/admin/buses');
      setBuses(response.data);
    } catch (fetchError) {
      console.error(fetchError);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBuses();
  }, []);

  const filteredBuses = useMemo(() => {
    return buses.filter((bus) => bus.bus_number.toLowerCase().includes(query.toLowerCase()));
  }, [buses, query]);

  const handleInputChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');

    if (!form.bus_number || !form.capacity) {
      setError('Bus number and capacity are required.');
      return;
    }

    try {
      await api.post('/admin/buses', {
        bus_number: form.bus_number,
        capacity: Number(form.capacity),
        route_id: form.route_id || null,
        driver_id: form.driver_id || null,
        registration_number: form.registration_number || null,
        bus_model: form.bus_model || null,
        manufacturer: form.manufacturer || null,
        manufactured_year: form.manufactured_year ? Number(form.manufactured_year) : null,
        insurance_company: form.insurance_company || null,
        insurance_policy_number: form.insurance_policy_number || null,
        insurance_expiry: form.insurance_expiry || null,
        status: form.status,
      });
      setMessage('Bus added successfully.');
      setForm(initialForm);
      setShowForm(false);
      fetchBuses();
    } catch (submitError) {
      setError(submitError.response?.data?.message || 'Unable to add bus.');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Buses</h1>
          <p className="text-sm text-slate-500">Track buses, capacity, routes and insurance details.</p>
        </div>
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <button
            type="button"
            onClick={() => setShowForm((value) => !value)}
            className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-700"
          >
            {showForm ? 'Hide Add Bus' : 'Add Bus'}
          </button>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search buses"
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm focus:border-slate-800 md:w-80"
          />
        </div>
      </div>

      {showForm && (
        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-medium text-slate-900">Add New Bus</h2>
              <p className="mt-1 text-sm text-slate-500">Enter the bus registration and insurance details.</p>
            </div>
          </div>

          <form className="mt-4 grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
            <label className="block">
              <span className="text-sm text-slate-700">Bus Number</span>
              <input
                type="text"
                value={form.bus_number}
                onChange={(event) => handleInputChange('bus_number', event.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-slate-900"
              />
            </label>
            <label className="block">
              <span className="text-sm text-slate-700">Capacity</span>
              <input
                type="number"
                value={form.capacity}
                onChange={(event) => handleInputChange('capacity', event.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-slate-900"
              />
            </label>
            <label className="block">
              <span className="text-sm text-slate-700">Route ID</span>
              <input
                type="text"
                value={form.route_id}
                onChange={(event) => handleInputChange('route_id', event.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-slate-900"
              />
            </label>
            <label className="block">
              <span className="text-sm text-slate-700">Driver ID</span>
              <input
                type="text"
                value={form.driver_id}
                onChange={(event) => handleInputChange('driver_id', event.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-slate-900"
              />
            </label>
            <label className="block">
              <span className="text-sm text-slate-700">Registration Number</span>
              <input
                type="text"
                value={form.registration_number}
                onChange={(event) => handleInputChange('registration_number', event.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-slate-900"
              />
            </label>
            <label className="block">
              <span className="text-sm text-slate-700">Bus Model</span>
              <input
                type="text"
                value={form.bus_model}
                onChange={(event) => handleInputChange('bus_model', event.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-slate-900"
              />
            </label>
            <label className="block">
              <span className="text-sm text-slate-700">Manufacturer</span>
              <input
                type="text"
                value={form.manufacturer}
                onChange={(event) => handleInputChange('manufacturer', event.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-slate-900"
              />
            </label>
            <label className="block">
              <span className="text-sm text-slate-700">Year</span>
              <input
                type="number"
                value={form.manufactured_year}
                onChange={(event) => handleInputChange('manufactured_year', event.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-slate-900"
              />
            </label>
            <label className="block">
              <span className="text-sm text-slate-700">Insurance Company</span>
              <input
                type="text"
                value={form.insurance_company}
                onChange={(event) => handleInputChange('insurance_company', event.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-slate-900"
              />
            </label>
            <label className="block">
              <span className="text-sm text-slate-700">Insurance Policy</span>
              <input
                type="text"
                value={form.insurance_policy_number}
                onChange={(event) => handleInputChange('insurance_policy_number', event.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-slate-900"
              />
            </label>
            <label className="block">
              <span className="text-sm text-slate-700">Insurance Expiry</span>
              <input
                type="date"
                value={form.insurance_expiry}
                onChange={(event) => handleInputChange('insurance_expiry', event.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-slate-900"
              />
            </label>
            <label className="block md:col-span-2">
              <span className="text-sm text-slate-700">Status</span>
              <select
                value={form.status}
                onChange={(event) => handleInputChange('status', event.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-slate-900"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="maintenance">Maintenance</option>
              </select>
            </label>

            {error && (
              <div className="md:col-span-2 rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div>
            )}
            {message && (
              <div className="md:col-span-2 rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{message}</div>
            )}
            <div className="md:col-span-2 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-medium text-white hover:bg-slate-700"
              >
                Save Bus
              </button>
            </div>
          </form>
        </div>
      )}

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
                <th className="px-4 py-3 text-left font-medium">Registration</th>
                <th className="px-4 py-3 text-left font-medium">Model</th>
                <th className="px-4 py-3 text-left font-medium">Insurance Expiry</th>
                <th className="px-4 py-3 text-left font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredBuses.map((bus) => (
                <tr key={bus.id} className="hover:bg-slate-50">
                  <td className="px-4 py-4">{bus.bus_number}</td>
                  <td className="px-4 py-4">{bus.capacity}</td>
                  <td className="px-4 py-4">{bus.route_name || bus.route_id || 'Unassigned'}</td>
                  <td className="px-4 py-4">{bus.driver_name || bus.driver_id || 'Unassigned'}</td>
                  <td className="px-4 py-4">{bus.registration_number || '—'}</td>
                  <td className="px-4 py-4">{bus.bus_model || '—'}</td>
                  <td className="px-4 py-4">{bus.insurance_expiry ? new Date(bus.insurance_expiry).toLocaleDateString() : '—'}</td>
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
