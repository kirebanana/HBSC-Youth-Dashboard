import React from 'react';
import { motion } from 'framer-motion';
import { Smartphone, Activity, Brain, RotateCcw } from 'lucide-react';
import type { UserDemographics, ComparisonResult } from '../types';

function getClosestCohort(userAge: number): number {
  if (userAge <= 12) return 11;
  if (userAge <= 14) return 13;
  return 15;
}

interface Props {
  demographics: UserDemographics;
  results: ComparisonResult[];
  onRestart: () => void;
}

const iconMap: Record<string, React.ElementType> = {
  Smartphone, Activity, Brain,
};

export default function RevealScreen({ demographics, results, onRestart }: Props) {
  const cohort = getClosestCohort(demographics.age);
  return (
    <div className="min-h-screen p-6">
      <div className="max-w-xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="text-center mb-10 mt-10"
        >
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight mb-1">
            Како се вклопуваш?
          </h1>
          <p className="text-sm text-slate-500">
            Споредено со твојата генерација (~{cohort} год.) &middot; {demographics.gender}
          </p>
        </motion.div>

        <div className="space-y-5 mb-10">
          {results.map((r, i) => {
            const Icon = iconMap[r.iconName];
            return (
              <motion.div
                key={r.metricKey}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 + 0.2, duration: 0.4, ease: 'easeOut' }}
                className="bg-white rounded-xl border border-slate-200 shadow-soft p-6"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className={`p-2 rounded-lg shrink-0 ${
                    r.contextType === 'notice' ? 'bg-amber-50' : 'bg-slate-100'
                  }`}>
                    {Icon && <Icon className={`w-5 h-5 ${r.contextType === 'notice' ? 'text-amber-600' : 'text-slate-600'}`} strokeWidth={1.5} />}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-semibold text-slate-900 tracking-tight">{r.metricLabel}</h3>
                    <p className="text-sm text-slate-500 mt-0.5">
                      Твој одговор: <span className="font-medium text-slate-700">{r.userValueDisplay}</span>
                    </p>
                  </div>
                  <div className="ml-auto shrink-0">
                    <span className="inline-block px-3 py-1 rounded-full bg-slate-100 text-xs font-medium text-slate-600">
                      {r.peerStatDisplay}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {r.message}
                </p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex justify-center pb-10"
        >
          <button
            onClick={onRestart}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-200 bg-white text-slate-600 text-sm font-medium hover:border-slate-300 hover:text-slate-700 transition-all shadow-sm"
          >
            <RotateCcw className="w-4 h-4" strokeWidth={1.5} />
            Пробај повторно
          </button>
        </motion.div>
      </div>
    </div>
  );
}
