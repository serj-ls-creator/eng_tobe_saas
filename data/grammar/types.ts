export interface MistakeOption {
  text: string;
  incorrect: boolean;
  correction?: string;
  explanation?: string;
}

export interface MistakeRound {
  id: string;
  options: MistakeOption[];
}

export interface MistakeLevel {
  level: number;
  title: string;
  description: string;
  items: MistakeRound[];
}
