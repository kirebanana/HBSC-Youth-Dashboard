import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Smartphone, Activity, Brain } from 'lucide-react';
import type { QuizAnswers } from '../types';

interface Props {
  onComplete: (answers: QuizAnswers) => void;
}

const questions = [
  {
    key: 'screenTime' as const,
    icon: Smartphone,
    title: 'Колку часа дневно поминуваш пред екран?',
    subtitle: 'телефон, таблет, компјутер',
    options: ['0-1ч', '1-2ч', '3-4ч', '5-6ч', '7-8ч', '9-10ч', '10+'],
    values: [0, 1, 3, 5, 7, 9, 10],
  },
  {
    key: 'physicalActivity' as const,
    icon: Activity,
    title: 'Колку денови во неделата си физички активен?',
    subtitle: 'спорт, трчање, возење велосипед',
    options: ['0', '1', '2', '3', '4', '5', '6', '7'],
    values: [0, 1, 2, 3, 4, 5, 6, 7],
  },
  {
    key: 'stress' as const,
    icon: Brain,
    title: 'Колку често се чувствуваш под стрес?',
    subtitle: 'притисок од училиште, испити, обврски',
    options: ['Ретко', 'Понекогаш', 'Често'],
    values: [0, 1, 2],
  },
];

export default function QuizScreen({ onComplete }: Props) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number | string>>({});
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const current = questions[step];
  const isLast = step === questions.length - 1;
  const CurrentIcon = current.icon;

  const handleSelect = (idx: number) => setSelectedIdx(idx);

  const handleNext = () => {
    if (selectedIdx === null) return;
    const q = questions[step];
    const val = q.values[selectedIdx];
    const finalVal = q.key === 'stress' ? q.options[selectedIdx] : val;
    const newAnswers = { ...answers, [q.key]: finalVal };
    setAnswers(newAnswers);
    setSelectedIdx(null);

    if (isLast) {
      onComplete({
        screenTime: typeof newAnswers.screenTime === 'number' ? newAnswers.screenTime : 0,
        physicalActivity: typeof newAnswers.physicalActivity === 'number' ? newAnswers.physicalActivity : 0,
        stress: newAnswers.stress as QuizAnswers['stress'],
      });
    } else {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1);
      setSelectedIdx(null);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-lg">
        <div className="mb-10">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span className="font-medium">{step + 1} од {questions.length}</span>
            <span className="font-medium">{Math.round(((step + 1) / questions.length) * 100)}%</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-1">
            <motion.div
              className="h-1 rounded-full bg-slate-800"
              initial={{ width: 0 }}
              animate={{ width: `${((step + 1) / questions.length) * 100}%` }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-slate-100">
                  <CurrentIcon className="w-5 h-5 text-slate-600" strokeWidth={1.5} />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-slate-900 tracking-tight">{current.title}</h2>
                  <p className="text-sm text-slate-500">{current.subtitle}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {current.options.map((opt, i) => {
                  const isSelected = selectedIdx === i;
                  return (
                    <button
                      key={i}
                      onClick={() => handleSelect(i)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
                        isSelected
                          ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                          : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex gap-3">
              {step > 0 && (
                <button
                  onClick={handleBack}
                  className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 bg-white text-slate-600 text-sm font-medium hover:border-slate-300 transition-all"
                >
                  <ArrowLeft className="w-4 h-4" strokeWidth={1.5} /> Назад
                </button>
              )}
              <button
                onClick={handleNext}
                disabled={selectedIdx === null}
                className={`flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                  selectedIdx !== null
                    ? 'bg-slate-900 text-white hover:bg-slate-800 shadow-sm'
                    : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                }`}
              >
                {isLast ? 'Заврши' : 'Следно'}
                {!isLast && <ArrowRight className="w-4 h-4" strokeWidth={1.5} />}
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
