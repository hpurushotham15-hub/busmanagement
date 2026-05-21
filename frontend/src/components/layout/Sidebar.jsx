import { NavLink } from 'react-router-dom';
import { FaBus, FaChartBar, FaMoneyBill, FaRoute, FaUsers, FaUserTie, FaHome } from 'react-icons/fa';

const links = [
  { to: '/', label: 'Dashboard', icon: <FaHome /> },
  { to: '/students', label: 'Students', icon: <FaUsers /> },
  { to: '/drivers', label: 'Drivers', icon: <FaUserTie /> },
  { to: '/buses', label: 'Buses', icon: <FaBus /> },
  { to: '/routes', label: 'Routes', icon: <FaRoute /> },
  { to: '/payments', label: 'Payments', icon: <FaMoneyBill /> },
  { to: '/reports', label: 'Reports', icon: <FaChartBar /> },
];

function Sidebar() {
  return (
    <aside className="w-full bg-slate-900 text-slate-100 md:w-72 md:min-h-screen">
      <div className="p-6 border-b border-slate-700">
        <h1 className="text-xl font-bold tracking-tight">College Bus System</h1>
        <p className="text-sm text-slate-400 mt-1">Admin panel</p>
      </div>
      <nav className="p-4 space-y-2">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
                isActive ? 'bg-slate-800 text-white' : 'text-slate-300 hover:bg-slate-700 hover:text-white'
              }`
            }
          >
            {link.icon}
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
