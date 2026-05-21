import { useEffect, useState } from 'react';
import api from '../services/api';

function Reports() {
  const [studentsByBus, setStudentsByBus] = useState([]);
  const [pendingFees, setPendingFees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const [busResponse, pendingResponse] = await Promise.all([
          api.get('/reports/students-by-bus'),
          api.get('/reports/pending-fees'),
        ]);
        setStudentsByBus(busResponse.data);
        setPendingFees(pendingResponse.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchReports();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Reports</h1>
        <p className="text-sm text-slate-500">View quick reports and analytics tables.</p>
      </div>

      {loading ? (
        <div className="rounded-3xl bg-white p-6 text-slate-600">Loading report data...</div>
      ) : (
        <div className="space-y-6">
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">Students assigned to each bus</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {studentsByBus.map((item) => (
                <div key={item.bus_number} className="rounded-3xl border border-slate-200 p-4">
                  <p className="text-sm text-slate-500">Bus Number</p>
                  <p className="text-xl font-semibold text-slate-900">{item.bus_number}</p>
                  <p className="mt-2 text-sm text-slate-600">{item.students_assigned} students assigned</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">Pending Fees</h2>
            <div className="mt-4 space-y-3">
              {pendingFees.map((item) => (
                <div key={`${item.student_name}-${item.payment_date}`} className="rounded-3xl border border-slate-200 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-semibold text-slate-900">{item.student_name}</span>
                    <span className="text-sm text-amber-600">{item.amount}</span>
                  </div>
                  <p className="text-sm text-slate-500">{item.email}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Reports;
