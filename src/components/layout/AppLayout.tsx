import { Outlet } from 'react-router-dom';
import { Bell, Search } from 'lucide-react';
import Sidebar from './Sidebar';

export default function AppLayout() {
  return (
    <div className="flex h-screen bg-app bg-noise overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 flex items-center justify-between px-8 bg-glass backdrop-blur-xl border-b border-border">
          <h2 className="font-display text-xl font-semibold">仪表盘</h2>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground-muted" />
              <input
                type="text"
                placeholder="搜索作品、授权..."
                className="w-72 pl-10 pr-4 py-2 rounded-xl bg-background-secondary border border-border text-sm text-foreground placeholder-foreground-muted focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all duration-200"
              />
            </div>
            <button className="relative w-10 h-10 rounded-xl bg-background-secondary border border-border flex items-center justify-center text-foreground-muted hover:text-primary hover:border-primary/40 transition-all duration-200">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-accent-danger"></span>
            </button>
            <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center text-white font-bold">
              音
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
