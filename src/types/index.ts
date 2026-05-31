export type UserDemographics = {
  age: number;
  gender: 'Машко' | 'Женско';
};

export type QuizAnswers = {
  screenTime: number;
  physicalActivity: number;
  stress: 'Ретко' | 'Понекогаш' | 'Често';
};

export type ComparisonResult = {
  metricKey: string;
  metricLabel: string;
  iconName: string;
  userValueDisplay: string;
  peerStatDisplay: string;
  contextType: 'normal' | 'notice';
  message: string;
};

export type AppState = 'intro' | 'quiz' | 'reveal';
