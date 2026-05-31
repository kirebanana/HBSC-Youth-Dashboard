import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, ArrowRight } from 'lucide-react';
import type { UserDemographics } from '../types';

interface Props {
  onComplete: (d: UserDemographics) => void;
}

const ages = [11, 12, 13, 14, 15, 16, 17, 18];
const genders = ['Машко', 'Женско'] as const;

export default function IntroScreen({ onComplete }: Props) {
  const [age, setAge] = useState<number | null>(null);
  const [gender, setGender] = useState<'Машко' | 'Женско' | null>(null);
  const valid = age !== null && gender !== null;

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="w-full max-w-lg"
      >
        <div className="text-center mb-10">
          <div className="flex justify-center mb-4">
            <div className="p-3 rounded-xl bg-slate-100">
              <Users className="w-6 h-6 text-slate-700" strokeWidth={1.5} />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight mb-2">
            Здравствено Следење
          </h1>
          <p className="text-base text-slate-500">
            Дознај како твоите навики се споредуваат со врсниците во Македонија.
          </p>
        </div>

        <div className="space-y-8">
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">Возраст</p>
            <div className="flex flex-wrap gap-2">
              {ages.map((a, i) => (
                <motion.button
                  key={a}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.025 + 0.1 }}
                  onClick={() => setAge(a)}
                  className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                    age === a
                      ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {a}
                </motion.button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">Пол</p>
            <div className="grid grid-cols-2 gap-3">
              {genders.map((g, i) => (
                <motion.button
                  key={g}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 + 0.25 }}
                  onClick={() => setGender(g)}
                  className={`px-4 py-3 rounded-xl text-sm font-semibold border transition-all ${
                    gender === g
                      ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {g}
                </motion.button>
              ))}
            </div>
          </div>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            disabled={!valid}
            onClick={() => valid && onComplete({ age: age!, gender: gender! })}
            className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
              valid
                ? 'bg-slate-900 text-white hover:bg-slate-800 shadow-sm'
                : 'bg-slate-100 text-slate-400 cursor-not-allowed'
            }`}
          >
            Продолжи
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
