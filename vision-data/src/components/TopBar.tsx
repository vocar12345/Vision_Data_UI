import { Search, Bell, UserCircle } from 'lucide-react';

export default function TopBar() {
  return (
    <header className="bg-surface/80 backdrop-blur-xl fixed top-0 right-0 left-[280px] z-40 border-b border-outline-variant/10 flex justify-between items-center h-16 px-6 w-[calc(100%-280px)]">
      <div className="flex items-center gap-8">
        <span className="font-sans text-2xl font-black tracking-tighter text-primary">Vision Data</span>
        <nav className="hidden lg:flex items-center gap-6">
          <a href="#" className="font-mono text-xs text-primary border-b-2 border-primary pb-1">Overview</a>
          <a href="#" className="font-mono text-xs text-on-surface-variant hover:text-primary transition-colors">Live View</a>
          <a href="#" className="font-mono text-xs text-on-surface-variant hover:text-primary transition-colors">Historical</a>
        </nav>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" size={16} />
          <input
            type="text"
            placeholder="Search analytics..."
            className="bg-surface-container border border-outline-variant/20 rounded pl-10 pr-4 py-2 text-on-surface font-mono text-xs focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary w-64"
          />
        </div>
        <button className="text-on-surface-variant hover:text-primary transition-colors">
          <Bell size={20} />
        </button>
        <button className="text-on-surface-variant hover:text-primary transition-colors">
          <UserCircle size={24} />
        </button>
      </div>
    </header>
  );
}
