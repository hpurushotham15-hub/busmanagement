import { useEffect, useMemo, useState } from 'react';
import api from '../services/api';

function Students() {
  const [students, setStudents] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    class: '',
    contact: '',
    assigned_bus_id: '',
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await api.get('/admin/students');
        setStudents(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchStudents();
  }, []);

  const reloadStudents = async () => {
    setLoading(true);
    try {
      const response = await api.get('/admin/students');
      setStudents(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');

    if (!form.name || !form.email || !form.password) {
      setError('Name, email and password are required.');
      return;
    }

    try {
      await api.post('/admin/students', {
        ...form,
        assigned_bus_id: form.assigned_bus_id || null,
      });
      setMessage('Student successfully added.');
      setForm({ name: '', email: '', password: '', class: '', contact: '', assigned_bus_id: '' });
      setShowForm(false);
      await reloadStudents();
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to add student.');
    }
  };

  const filteredStudents = useMemo(() => {
    return students.filter((student) => student.name.toLowerCase().includes(query.toLowerCase()));
  }, [students, query]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Students</h1>
          <p className="text-sm text-slate-500">View and manage student assignments.</p>
        </div>
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <button
            type="button"
            onClick={() => setShowForm((prev) => !prev)}
            className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-700"
          >
            {showForm ? 'Hide Add Student' : 'Add Student'}
          </button>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search students"
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm focus:border-slate-800 md:w-80"
          />
        </div>
      </div>

      {showForm && (
        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <h2 className="text-lg font-medium text-slate-900">Add New Student</h2>
          <p className="mt-1 text-sm text-slate-500">Fill in the student details and click Save.</p>
          <form className="mt-4 grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
            <label className="block">
              <span className="text-sm text-slate-700">Name</span>
              <input
                type="text"
                value={form.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-slate-900"
              />
            </label>
            <label className="block">
              <span className="text-sm text-slate-700">Email</span>
              <input
                type="email"
                value={form.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-slate-900"
              />
            </label>
            <label className="block">
              <span className="text-sm text-slate-700">Password</span>
              <input
                type="password"
                value={form.password}
                onChange={(e) => handleInputChange('password', e.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-slate-900"
              />
            </label>
            <label className="block">
              <span className="text-sm text-slate-700">Class</span>
              <input
                type="text"
                value={form.class}
                onChange={(e) => handleInputChange('class', e.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-slate-900"
              />
            </label>
            <label className="block">
              <span className="text-sm text-slate-700">Contact</span>
              <input
                type="text"
                value={form.contact}
                onChange={(e) => handleInputChange('contact', e.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-slate-900"
              />
            </label>
            <label className="block md:col-span-2">
              <span className="text-sm text-slate-700">Assigned Bus ID</span>
              <input
                type="text"
                value={form.assigned_bus_id}
                onChange={(e) => handleInputChange('assigned_bus_id', e.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-slate-900"
              />
            </label>
            {error && <div className="md:col-span-2 rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div>}
            {message && <div className="md:col-span-2 rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{message}</div>}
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
                Save Student
              </button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <div className="rounded-3xl bg-white p-6 text-slate-600">Loading students...</div>
      ) : (
        <div className="overflow-x-auto rounded-3xl bg-white p-4 shadow-sm">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-4 py-3 text-left font-medium">Name</th>
                <th className="px-4 py-3 text-left font-medium">Email</th>
                <th className="px-4 py-3 text-left font-medium">Class</th>
                <th className="px-4 py-3 text-left font-medium">Bus</th>
                <th className="px-4 py-3 text-left font-medium">Contact</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredStudents.map((student) => (
                <tr key={student.id} className="hover:bg-slate-50">
                  <td className="px-4 py-4">{student.name}</td>
                  <td className="px-4 py-4">{student.email}</td>
                  <td className="px-4 py-4">{student.class}</td>
                  <td className="px-4 py-4">{student.assigned_bus_id || 'Not assigned'}</td>
                  <td className="px-4 py-4">{student.contact}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredStudents.length === 0 && <p className="mt-4 text-sm text-slate-500">No students found.</p>}
        </div>
      )}
    </div>
  );
}

export default Students;
