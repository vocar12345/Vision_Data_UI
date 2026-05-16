import { motion } from 'motion/react';

const emotions = [
  { label: 'Sad', percentage: 12, colorClass: 'bg-primary-container' },
  { label: 'Angry', percentage: 8, colorClass: 'bg-error' },
  { label: 'Surprise', percentage: 15, colorClass: 'bg-tertiary' },
  { label: 'Fear', percentage: 5, colorClass: 'bg-outline' },
  { label: 'Happy', percentage: 42, colorClass: 'bg-secondary' },
  { label: 'Disgust', percentage: 3, colorClass: 'bg-outline-variant' },
  { label: 'Neutral', percentage: 35, colorClass: 'bg-primary' },
];

export default function EmotionalAnalysis() {
  return (
    <div className="bg-surface-container rounded-lg border border-outline-variant/10 p-4">
      <div className="flex justify-between items-center mb-6">
        <h2 className="font-sans text-xl font-semibold text-on-surface">Emotional Analysis</h2>
        <span className="font-mono text-xs text-on-surface-variant">Confidence Scores (%)</span>
      </div>
      <div className="space-y-4">
        {emotions.map((emotion, index) => (
          <div key={index} className="flex items-center gap-6">
            <span className="w-20 font-mono text-xs text-on-surface-variant">{emotion.label}</span>
            <div className="flex-grow h-6 bg-surface-bright rounded overflow-hidden relative">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${emotion.percentage}%` }}
                transition={{ duration: 1, ease: 'easeOut', delay: index * 0.1 }}
                className={`h-full ${emotion.colorClass}`}
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 font-mono text-xs text-on-surface">
                {emotion.percentage}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
