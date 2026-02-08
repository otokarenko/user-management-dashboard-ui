import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/users")
      .then(res => res.json())
      .then(data => setUsers(data.items));
  }, []);

  return (
    <div className="max-w-2xl mx-auto mt-10 p-8 bg-slate-950 rounded-3xl border border-slate-800 shadow-2xl">
      <h2 className="text-2xl font-semibold text-white mb-8 flex items-center gap-3">
        <div className="w-1.5 h-8 bg-indigo-500 rounded-full shadow-[0_0_15px_rgba(99,102,241,0.6)]"></div>
        User Management
      </h2>

      <ul className="space-y-4">
        {users.map((u) => (
          <li
            key={u.id}
            className={`${u.status === 'ACTIVE' ? 'border-cyan-500/50' : 'border-rose-500/50'} flex items-center p-5 bg-slate-900/50 border rounded-2xl 
                   hover:bg-slate-800/80 hover:border-indigo-500/50 transition-all duration-300 
                   group backdrop-blur-sm`}
          >
            {/* Email Section - flex-1 pushes role to the right */}
            <div className="flex items-center gap-4 flex-1">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 shadow-md 
                          text-indigo-400 flex items-center justify-center font-bold text-lg
                          group-hover:scale-110 transition-transform">
                {u.email[0].toUpperCase()}
              </div>

              <div className="flex flex-col">
                <span className="text-slate-200 font-medium tracking-wide group-hover:text-white transition-colors">
                  {u.email}
                </span>
              </div>
            </div>

            {/* Role Badge with increased gap thanks to flex-1 above */}
            <div className={`ml-4 px-4 py-1.5 rounded-lg text-xs font-black uppercase tracking-tighter border ${u.role === 'ADMIN'
              ? 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400'
              : 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400'
              }`}>
              {u.role}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App
