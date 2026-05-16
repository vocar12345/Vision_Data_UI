import { motion } from 'motion/react';
import { User, Glasses, Scissors, Sparkles } from 'lucide-react';

const facialData = [
  { label: 'Baldness', count: '14,203', percentage: 12, icon: User, color: 'bg-primary' },
  { label: 'Glasses', count: '42,891', percentage: 34, icon: Glasses, color: 'bg-secondary' },
  { label: 'Facial Hair', count: '31,502', percentage: 25, icon: Scissors, color: 'bg-tertiary' },
  { label: 'Heavy Makeup', count: '18,944', percentage: 15, icon: Sparkles, color: 'bg-error' },
];

export default function FacialAnalytics() {
  return (
    <div className="bg-surface-container rounded-lg border border-outline-variant/10 p-4 mt-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="font-sans text-xl font-semibold text-on-surface">Facial Attributes Breakdown</h2>
        <span className="font-mono text-xs text-on-surface-variant">Real-time Recognition Counts</span>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {facialData.map((item, index) => (
          <div key={index} className="space-y-3">
            <div className="flex justify-between items-end">
              <div className="flex items-center gap-2">
                <item.icon size={16} className="text-on-surface-variant" />
                <span className="font-mono text-xs text-on-surface-variant uppercase tracking-wider">{item.label}</span>
              </div>
              <span className="font-sans text-lg font-bold text-on-surface">{item.count}</span>
            </div>
            
            <div className="relative h-2 bg-surface-bright rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${item.percentage}%` }}
                transition={{ duration: 1.2, ease: "easeOut", delay: index * 0.1 }}
                className={`h-full ${item.color}`}
              />
            </div>
            
            <div className="flex justify-end">
              <span className="font-mono text-[10px] text-on-surface-variant opacity-60">{item.percentage}% of total detections</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
