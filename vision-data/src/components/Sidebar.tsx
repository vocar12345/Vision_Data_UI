import { LayoutDashboard, Brain, Users, BarChart3, History, Settings, Download, HelpCircle, Terminal } from 'lucide-react';
import { motion } from 'motion/react';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', active: true },
  { icon: Brain, label: 'Behavior' },
  { icon: Users, label: 'Demographics' },
  { icon: BarChart3, label: 'Reports' },
  { icon: History, label: 'Sessions' },
  { icon: Settings, label: 'Settings' },
];

export default function Sidebar() {
  return (
    <nav id="sidebar" className="bg-surface-container w-[280px] h-screen fixed left-0 top-0 border-r border-outline-variant/20 flex flex-col py-8 px-4 z-50">
      <div className="mb-12 px-4">
        <h1 className="font-sans text-2xl font-bold text-primary mb-1">Vision Data</h1>
        <p className="font-mono text-xs text-on-surface-variant uppercase tracking-wider">Precision Analytics</p>
      </div>

      <ul className="flex flex-col gap-2 flex-grow">
        {navItems.map((item, index) => (
          <li key={index}>
            <a
              href="#"
              className={`flex items-center gap-3 px-4 py-2 rounded transition-all duration-200 ${
                item.active
                  ? 'text-primary font-bold border-r-2 border-primary bg-surface-bright/10'
                  : 'text-on-surface-variant font-medium hover:bg-surface-bright/10 hover:text-on-surface'
              }`}
            >
              <item.icon size={20} />
              <span className="font-mono text-sm tracking-tight">{item.label}</span>
            </a>
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-col gap-6">
        <button className="w-full py-2 px-4 bg-primary text-on-primary font-mono text-sm rounded flex justify-center items-center gap-2 hover:opacity-90 transition-opacity">
          <Download size={18} />
          Export Data
        </button>

        <ul className="flex flex-col gap-2 border-t border-outline-variant/20 pt-6">
          <li>
            <a href="#" className="flex items-center gap-3 px-4 py-2 rounded text-on-surface-variant font-medium hover:bg-surface-bright/10 hover:text-on-surface transition-all duration-200">
              <HelpCircle size={20} />
              <span className="font-mono text-sm">Support</span>
            </a>
          </li>
          <li>
            <a href="#" className="flex items-center gap-3 px-4 py-2 rounded text-on-surface-variant font-medium hover:bg-surface-bright/10 hover:text-on-surface transition-all duration-200">
              <Terminal size={20} />
              <span className="font-mono text-sm">Logs</span>
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
