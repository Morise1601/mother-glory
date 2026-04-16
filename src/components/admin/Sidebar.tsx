'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const menuItems = [
  { name: 'Dashboard', icon: '📊', path: '/admin/dashboard' },
  { name: 'Content Management', icon: '📝', path: '/admin/content' },
  { name: 'Inquiries', icon: '✉️', path: '/admin/inquiries', badge: 1 },
  { name: 'Users', icon: '👥', path: '/admin/users' },
  { name: 'Settings', icon: '⚙️', path: '/admin/settings' },
];

const Sidebar = () => {
  const pathname = usePathname();

  return (
    <aside className="fixed top-0 left-0 h-screen w-72 bg-primary flex flex-col z-40 shadow-2xl">
      {/* Logo */}
      <div className="px-6 pt-8 pb-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-accent/20 rounded-xl flex items-center justify-center text-xl">🎓</div>
          <div>
            <h3 className="text-white font-heading font-bold text-lg leading-tight">Mother Glory</h3>
            <span className="text-white/40 text-xs font-bold tracking-widest uppercase">Admin Panel</span>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-4 py-6 flex flex-col gap-1 overflow-y-auto">
        <p className="text-white/30 text-xs font-bold tracking-widest uppercase px-3 mb-3">Navigation</p>
        {menuItems.map((item) => {
          const isActive = pathname === item.path;
          return (
            <Link
              key={item.name}
              href={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all duration-200 group relative
                ${isActive
                  ? 'bg-white/15 text-white shadow-sm'
                  : 'text-white/60 hover:text-white hover:bg-white/10'
                }`}
            >
              {isActive && <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-accent rounded-r-full" />}
              <span className="text-lg">{item.icon}</span>
              <span className="flex-1">{item.name}</span>
              {item.badge && (
                <span className="w-5 h-5 bg-accent text-primary text-xs font-black rounded-full flex items-center justify-center">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* New Post Button */}
      <div className="px-4 pb-4">
        <button className="w-full bg-accent text-primary font-bold text-sm py-3 rounded-xl hover:bg-accent/90 hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2">
          <span className="text-primary font-black text-lg">+</span> New Post
        </button>
      </div>

      {/* Bottom / Profile */}
      <div className="border-t border-white/10 px-4 py-4 flex flex-col gap-3">
        <button className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/50 hover:text-white hover:bg-white/10 transition-all text-sm font-medium w-full">
          <span className="text-lg">🚪</span> Logout
        </button>
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5">
          <div className="w-9 h-9 rounded-full bg-accent text-primary font-black flex items-center justify-center text-sm shrink-0">
            JT
          </div>
          <div className="min-w-0">
            <p className="text-white font-bold text-sm truncate">Julian Thorne</p>
            <p className="text-white/40 text-xs">Senior Admin</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
