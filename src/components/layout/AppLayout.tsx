import { NavLink } from 'react-router-dom';
import { Home, Compass, PlusCircle, Stamp, Map } from 'lucide-react';
import type { ReactNode } from 'react';
import { StorageWarning } from '../common/StorageWarning';

const navItems = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/explore', label: 'Explore', icon: Compass },
  { to: '/diaries/new', label: 'Add', icon: PlusCircle },
  { to: '/stamps', label: 'Stamps', icon: Stamp },
  { to: '/map', label: 'Map', icon: Map },
];

export function BottomNav() {
  return (
    <nav className="bottom-nav" aria-label="주요 내비게이션">
      {navItems.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) => `bottom-nav-item${isActive ? ' active' : ''}`}
          aria-label={label}
        >
          <Icon size={22} />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}

export function TopNav() {
  return (
    <nav className="top-nav" aria-label="주요 내비게이션">
      <NavLink to="/" className="top-nav-brand">
        Travel Stamp Diary
      </NavLink>
      <div className="top-nav-links">
        {navItems.map(({ to, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) => `top-nav-link${isActive ? ' active' : ''}`}
          >
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

export function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="app-layout">
      <StorageWarning />
      <TopNav />
      <main className="app-main">{children}</main>
      <BottomNav />
    </div>
  );
}
