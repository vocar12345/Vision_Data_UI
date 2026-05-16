export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest fixed bottom-0 right-0 left-[280px] border-t border-outline-variant/10 flex justify-between items-center py-2 px-6 z-40 h-10">
      <div className="font-mono text-sm font-bold text-on-surface">© 2024 Vision Data Systems</div>
      <div className="flex gap-6">
        <a href="#" className="font-mono text-xs text-on-surface-variant hover:text-primary opacity-80 hover:opacity-100 transition-opacity">System Status: Operational</a>
        <a href="#" className="font-mono text-xs text-on-surface-variant hover:text-primary opacity-80 hover:opacity-100 transition-opacity">v2.4.1-stable</a>
        <a href="#" className="font-mono text-xs text-on-surface-variant hover:text-primary opacity-80 hover:opacity-100 transition-opacity">Documentation</a>
      </div>
    </footer>
  );
}
