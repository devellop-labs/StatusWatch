// src/components/Sidebar.tsx
import React from 'react';
import {
  Home,
  Users,
  Server,
  Settings,
  FileText,
  PieChart
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface MenuItemProps {
  to: string;
  icon: React.ReactNode;
  label: string;
  badge?: string; // texto opcional para badge, ex: "5", "20+"
  active?: boolean;
}

function MenuItem({ to, icon, label, badge, active }: MenuItemProps) {
  return (
    <Link
      to={to}
      className={`
        flex items-center justify-between 
        px-4 py-3 rounded-lg
        transition-colors duration-200
        ${active
          ? 'bg-indigo-600 text-white'
          : 'text-indigo-100 hover:bg-indigo-500/50 hover:text-white'
        }
      `}
    >
      <div className="flex items-center gap-3">
        <div className="h-5 w-5">{icon}</div>
        <span className="font-medium">{label}</span>
      </div>
      {badge && (
        <span className={`
          text-xs font-semibold 
          ${active ? 'bg-white text-indigo-600' : 'bg-indigo-700 text-indigo-100'}
          px-2 py-0.5 rounded-full
        `}>
          {badge}
        </span>
      )}
    </Link>
  );
}

interface TeamItemProps {
  name: string;
  initials: string;
}

function TeamItem({ name, initials }: TeamItemProps) {
  return (
    <div className="flex items-center gap-3 px-4 py-2 hover:bg-indigo-500/50 rounded-lg transition-colors duration-200 cursor-pointer">
      <div className="
        h-7 w-7 flex items-center justify-center 
        bg-indigo-500 text-white rounded-full
        font-semibold text-sm
      ">
        {initials}
      </div>
      <span className="text-indigo-100 font-medium">{name}</span>
    </div>
  );
}

export default function Sidebar() {
  const location = useLocation();

  return (
    <aside className="w-64 bg-slate-850 min-h-screen px-2 py-6 flex flex-col">
      {/* 1) Logo ou Título no topo */}
      {/* <div className="px-4 mb-8">
        <h2 className="text-white font-bold text-xl">Meus Sites</h2>
      </div> */}

      {/* 2) Itens principais */}
      <nav className="flex-1 space-y-2">
        <MenuItem
          to="/"
          icon={<Home className="h-5 w-5" />}
          label="Status"
          badge="5"
          active={location.pathname === '/'}
        />
        <MenuItem
          to="/servers"
          icon={<Server className="h-5 w-5" />}
          label="Servidores"
          active={location.pathname === '/servers'}
        />
        <MenuItem
          to="/logs"
          icon={<FileText className="h-5 w-5" />}
          label="Logs"
          badge="12"
          active={location.pathname === '/logs'}
        />
        <MenuItem
          to="/users"
          icon={<Users className="h-5 w-5" />}
          label="Usuários"
          badge="20+"
          active={location.pathname === '/users'}
        />
        <MenuItem
          to="/system"
          icon={<Settings className="h-5 w-5" />}
          label="Configurações"
          active={location.pathname === '/system'}
        />
        <MenuItem
          to="/reports"
          icon={<PieChart className="h-5 w-5" />}
          label="Reports"
          active={location.pathname === '/reports'}
        />
      </nav>

      {/* 3) Seção “Your teams” */}
      <div className="mt-8 px-4">
        <span className="text-indigo-200 text-sm font-semibold">Your teams</span>
      </div>
      <div className="mt-2 flex flex-col space-y-1">
        <TeamItem name="Heroicons" initials="H" />
        <TeamItem name="Tailwind Labs" initials="T" />
        <TeamItem name="Workcation" initials="W" />
      </div>
    </aside>
  );
}
