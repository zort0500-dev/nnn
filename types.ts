
export enum View {
  SCANNER = 'SCANNER',
  GENERATOR = 'GENERATOR'
}

export interface PhysicsProblem {
  givens: string[];
  goal: string;
  formulas: string[];
  steps: {
    description: string;
    calculation: string;
  }[];
  finalResult: string;
}

export interface MCQ {
  id: string;
  question: string;
  options: {
    text: string;
    isCorrect: boolean;
    explanation: string;
  }[];
  concept: string;
}
