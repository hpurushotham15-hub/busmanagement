import { useEffect, useMemo, useState } from 'react';
import api from '../services/api';

function Payments() {
  const [payments, setPayments] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        const response = await api.get('/admin/payments');
        setPayments(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchPayments();
  }, []);

  const filteredPayments = useMemo(() => {
    return payments.filter((payment) => payment.student_name?.toLowerCase().includes(query.toLowerCase()));
  }, [payments, query]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Payments</h1>
          <p className="text-sm text-slate-500">Review fee status and payments.</p>
        </div>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search payments by student"
          className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm focus:border-slate-800 md:w-80"
        />
      </div>

      {loading ? (
        <div className="rounded-3xl bg-white p-6 text-slate-600">Loading payments...</div>
      ) : (
        <div className="overflow-x-auto rounded-3xl bg-white p-4 shadow-sm">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-4 py-3 text-left font-medium">Student</th>
                <th className="px-4 py-3 text-left font-medium">Bus</th>
                <th className="px-4 py-3 text-left font-medium">Amount</th>
                <th className="px-4 py-3 text-left font-medium">Status</th>
                <th className="px-4 py-3 text-left font-medium">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredPayments.map((payment) => (
                <tr key={payment.id} className="hover:bg-slate-50">
                  <td className="px-4 py-4">{payment.student_name}</td>
                  <td className="px-4 py-4">{payment.bus_number}</td>
                  <td className="px-4 py-4">{payment.amount}</td>
                  <td className="px-4 py-4">{payment.status}</td>
                  <td className="px-4 py-4">{new Date(payment.payment_date).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredPayments.length === 0 && <p className="mt-4 text-sm text-slate-500">No payment records found.</p>}
        </div>
      )}
    </div>
  );
}

export default Payments;
