import { motion } from 'motion/react';

const ages = [
  { label: '18-24', percentage: 32 },
  { label: '25-34', percentage: 45 },
  { label: '35-44', percentage: 15 },
  { label: '45+', percentage: 8 },
];

const genders = [
  { label: 'Male', percentage: 48, color: 'bg-secondary' },
  { label: 'Female', percentage: 51, color: 'bg-tertiary' },
  { label: 'Non-binary', percentage: 1, color: 'bg-outline' },
];

const ethnicities = [
  { label: 'White', percentage: 62 },
  { label: 'Hispanic', percentage: 18 },
  { label: 'Black', percentage: 12 },
  { label: 'Asian', percentage: 6 },
  { label: 'Other', percentage: 2 },
];

export default function Demographics() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div className="bg-surface-container rounded-lg border border-outline-variant/10 p-4">
        <h2 className="font-sans text-xl font-semibold text-on-surface mb-6">Age Breakdown</h2>
        <div className="space-y-4">
          {ages.map((age, i) => (
            <div key={i}>
              <div className="flex justify-between font-mono text-xs text-on-surface mb-2">
                <span>{age.label}</span>
                <span>{age.percentage}%</span>
              </div>
              <div className="w-full h-2 bg-surface-bright rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${age.percentage}%` }}
                  className="h-full bg-primary"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-surface-container rounded-lg border border-outline-variant/10 p-4">
        <h2 className="font-sans text-xl font-semibold text-on-surface mb-6">Demographic Distribution</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-mono text-sm text-on-surface-variant mb-4">Gender Distribution</h3>
            <div className="space-y-3">
              {genders.map((g, i) => (
                <div key={i}>
                  <div className="flex items-center justify-between font-mono text-xs mb-1">
                    <span>{g.label}</span>
                    <span>{g.percentage}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-surface-bright rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${g.percentage}%` }} className={`h-full ${g.color}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-mono text-sm text-on-surface-variant mb-4">Race/Ethnicity</h3>
            <div className="space-y-3">
              {ethnicities.map((e, i) => (
                <div key={i}>
                  <div className="flex items-center justify-between font-mono text-xs mb-1">
                    <span>{e.label}</span>
                    <span>{e.percentage}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-surface-bright rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${e.percentage}%` }} className="h-full bg-primary" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
