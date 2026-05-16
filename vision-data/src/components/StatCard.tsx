import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';
import { motion } from 'motion/react';

interface StatCardProps {
  label: string;
  value: string;
  trend: string;
  isPositive?: boolean;
  icon: LucideIcon;
  colorClass: string;
  gradientFrom: string;
}

export default function StatCard({ label, value, trend, isPositive, icon: Icon, colorClass, gradientFrom }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-surface-container rounded-lg border border-outline-variant/10 p-4 relative overflow-hidden"
    >
      <div className="flex justify-between items-start mb-4">
        <span className="font-mono text-xs text-on-surface-variant uppercase tracking-widest">{label}</span>
        <Icon size={20} className={colorClass} />
      </div>
      <div className="font-sans text-3xl font-semibold text-on-surface mb-1">{value}</div>
      <div className={`flex items-center gap-1 font-mono text-xs ${isPositive === undefined ? 'text-on-surface-variant' : (isPositive ? 'text-secondary' : 'text-error')}`}>
        {isPositive !== undefined && (isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />)}
        <span>{trend}</span>
      </div>
      <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${gradientFrom} to-transparent`}></div>
    </motion.div>
  );
}
