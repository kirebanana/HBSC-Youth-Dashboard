import type { UserDemographics, QuizAnswers, ComparisonResult } from '../types';
import { hbscData, metricLabels, metricIcons } from '../data/hbscData';

function getClosestCohort(userAge: number): 11 | 13 | 15 {
  if (userAge <= 12) return 11;
  if (userAge <= 14) return 13;
  return 15;
}

function genderSuffix(gender: 'Машко' | 'Женско'): string {
  return gender === 'Машко' ? '' : 'а';
}

function genderLabel(gender: 'Машко' | 'Женско'): string {
  return gender === 'Машко' ? 'момчињата' : 'девојчињата';
}

function screenTimeDisplay(hours: number): string {
  if (hours === 0) return '0 часа';
  if (hours === 10) return '10+ часа';
  const range = [
    '0-1 час', '1-2 часа', '3-4 часа', '5-6 часа',
    '7-8 часа', '9-10 часа', '10+ часа',
  ];
  const idx = [0, 1, 3, 5, 7, 9, 10].indexOf(hours);
  return idx >= 0 ? range[idx] : `${hours} часа`;
}

function activityDisplay(days: number): string {
  return `${days} ден${days === 1 ? '' : 'а'}`;
}

function stressDisplay(stress: 'Ретко' | 'Понекогаш' | 'Често'): string {
  switch (stress) {
    case 'Ретко': return 'ретко';
    case 'Понекогаш': return 'понекогаш';
    case 'Често': return 'често';
  }
}

export function useComparison(demographics: UserDemographics, answers: QuizAnswers): ComparisonResult[] {
  const cohort = getClosestCohort(demographics.age);
  const peer = hbscData[cohort][demographics.gender];
  const { age, gender } = demographics;
  const suf = genderSuffix(gender);
  const gl = genderLabel(gender);
  const results: ComparisonResult[] = [];

  {
    let contextType: 'normal' | 'notice';
    let message: string;
    if (answers.screenTime >= 4) {
      contextType = 'notice';
      message = `${peer.екран_време}% од ${gl} околу ${cohort} год. исто така поминуваат над 4 часа пред екран. Препорачаниот лимит е до 2 часа дневно. Пробај да правиш кратки паузи и да го балансираш времето со други активности.`;
    } else {
      contextType = 'normal';
      message = `${peer.екран_време}% од ${gl} околу ${cohort} год. поминуваат над 4 часа пред екран. Ти поминуваш ${screenTimeDisplay(answers.screenTime)} — одржуваш здрав баланс.`;
    }
    results.push({
      metricKey: 'екран_време',
      metricLabel: metricLabels.екран_време,
      iconName: metricIcons.екран_време,
      userValueDisplay: screenTimeDisplay(answers.screenTime),
      peerStatDisplay: `${peer.екран_време}% од врсниците`,
      contextType,
      message,
    });
  }

  {
    let contextType: 'normal' | 'notice';
    let message: string;
    if (answers.physicalActivity < 5) {
      contextType = 'notice';
      message = `Само ${peer.физичка_активност}% од ${gl} околу ${cohort} год. се физички активни 60 минути дневно препорачани од СЗО. Ти си активен${suf} ${activityDisplay(answers.physicalActivity)} во неделата. Мали промени како 15-минутна прошетка или возење велосипед прават голема разлика.`;
    } else {
      contextType = 'normal';
      message = `Препораката на СЗО е 60 минути физичка активност дневно. Само ${peer.физичка_активност}% од ${gl} околу ${cohort} год. го исполнуваат ова. Ти си активен${suf} ${activityDisplay(answers.physicalActivity)} — продолжувај така.`;
    }
    results.push({
      metricKey: 'физичка_активност',
      metricLabel: metricLabels.физичка_активност,
      iconName: metricIcons.физичка_активност,
      userValueDisplay: activityDisplay(answers.physicalActivity),
      peerStatDisplay: `${peer.физичка_активност}% од врсниците исполнуваат 60 мин/дневно`,
      contextType,
      message,
    });
  }

  {
    let contextType: 'normal' | 'notice';
    let message: string;
    if (answers.stress === 'Често') {
      contextType = 'notice';
      message = `Се чувствуваш под стрес често. Знај дека не си сам${suf} — дури ${peer.стрес}% од ${gl} околу ${cohort} год. во Македонија го чувствуваат истото. Разговарај со пријател, родител или стручно лице — споделувањето помага.`;
    } else if (answers.stress === 'Понекогаш') {
      contextType = 'normal';
      message = `Се чувствуваш под стрес понекогаш — тоа е сосема нормално. За споредба, ${peer.стрес}% од ${gl} околу ${cohort} год. се соочуваат со висок стрес. Ако стресот се зголемува, не се двоуми да побараш поддршка.`;
    } else {
      contextType = 'normal';
      message = `Се чувствуваш под стрес ретко. За споредба, ${peer.стрес}% од ${gl} околу ${cohort} год. се соочуваат со висок стрес. Продолжувај да се грижиш за себе.`;
    }
    results.push({
      metricKey: 'стрес',
      metricLabel: metricLabels.стрес,
      iconName: metricIcons.стрес,
      userValueDisplay: stressDisplay(answers.stress),
      peerStatDisplay: `${peer.стрес}% од врсниците со висок стрес`,
      contextType,
      message,
    });
  }

  return results;
}
