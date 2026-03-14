export interface UserSettings {
  goalDate: string;
  dailyStudyTime: number;
  theme: 'light' | 'dark';
  notifications: boolean;
  dailyWordGoal: number;
  dailyGrammarGoal: number;
  startDate: string;
}

export interface StudyRecord {
  date: string;
  totalTime: number;
  wordsStudied: number;
  wordsReviewed: number;
  grammarLearned: number;
  listeningTime: number;
  speakingTime: number;
  lessonsCompleted: number;
}

export interface WordRecord {
  wordId: string;
  nextReview: string;
  interval: number;
  easeFactor: number;
  reviewCount: number;
  status: 'new' | 'learning' | 'mastered';
  lastReview: string | null;
}

export interface Word {
  id: string;
  kana: string;
  kanji: string;
  partOfSpeech: string;
  meaning: string;
  example: string;
  exampleMeaning: string;
  lesson?: number;
  level: 'N5' | 'N4' | 'N3' | 'N2';
}

export interface GrammarPoint {
  id: string;
  title: string;
  form: string;
  meaning: string;
  usage: string;
  examples: {
    japanese: string;
    meaning: string;
  }[];
  lesson?: number;
  level: 'N5' | 'N4' | 'N3' | 'N2';
}

export interface ListeningMaterial {
  id: string;
  title: string;
  description: string;
  audioUrl?: string;
  transcript: string;
  questions: {
    question: string;
    options: string[];
    answer: number;
  }[];
  level: 'N5' | 'N4' | 'N3' | 'N2';
  duration: number;
}

export interface DailyPlan {
  date: string;
  lessons: number[];
  newWords: number;
  newGrammar: number;
  reviewWords: number;
  listeningMinutes: number;
  speakingMinutes: number;
  completed: boolean;
}

export interface AppState {
  settings: UserSettings;
  studyRecords: StudyRecord[];
  wordRecords: Record<string, WordRecord>;
  grammarProgress: string[];
  listeningProgress: string[];
  dailyPlans: DailyPlan[];
  currentLesson: number;
  streak: number;
  lastStudyDate: string | null;
}

export type AppAction =
  | { type: 'SET_SETTINGS'; payload: Partial<UserSettings> }
  | { type: 'ADD_STUDY_RECORD'; payload: StudyRecord }
  | { type: 'UPDATE_WORD_RECORD'; payload: WordRecord }
  | { type: 'ADD_GRAMMAR_PROGRESS'; payload: string }
  | { type: 'ADD_LISTENING_PROGRESS'; payload: string }
  | { type: 'SET_DAILY_PLANS'; payload: DailyPlan[] }
  | { type: 'UPDATE_DAILY_PLAN'; payload: DailyPlan }
  | { type: 'SET_CURRENT_LESSON'; payload: number }
  | { type: 'UPDATE_STREAK'; payload: number }
  | { type: 'SET_LAST_STUDY_DATE'; payload: string }
  | { type: 'LOAD_STATE'; payload: AppState };
