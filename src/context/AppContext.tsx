import React, { createContext, useContext, useReducer, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { AppState, AppAction, UserSettings, StudyRecord, WordRecord, DailyPlan } from '../types';

const defaultSettings: UserSettings = {
  goalDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  dailyStudyTime: 120,
  theme: 'light',
  notifications: true,
  dailyWordGoal: 10,
  dailyGrammarGoal: 2,
  startDate: new Date().toISOString().split('T')[0],
};

const initialState: AppState = {
  settings: defaultSettings,
  studyRecords: [],
  wordRecords: {},
  grammarProgress: [],
  listeningProgress: [],
  dailyPlans: [],
  currentLesson: 1,
  streak: 0,
  lastStudyDate: null,
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_SETTINGS':
      return { ...state, settings: { ...state.settings, ...action.payload } };
    case 'ADD_STUDY_RECORD': {
      const existingIndex = state.studyRecords.findIndex(r => r.date === action.payload.date);
      if (existingIndex >= 0) {
        const newRecords = [...state.studyRecords];
        newRecords[existingIndex] = action.payload;
        return { ...state, studyRecords: newRecords };
      }
      return { ...state, studyRecords: [...state.studyRecords, action.payload] };
    }
    case 'UPDATE_WORD_RECORD':
      return {
        ...state,
        wordRecords: { ...state.wordRecords, [action.payload.wordId]: action.payload },
      };
    case 'ADD_GRAMMAR_PROGRESS':
      if (state.grammarProgress.includes(action.payload)) return state;
      return { ...state, grammarProgress: [...state.grammarProgress, action.payload] };
    case 'ADD_LISTENING_PROGRESS':
      if (state.listeningProgress.includes(action.payload)) return state;
      return { ...state, listeningProgress: [...state.listeningProgress, action.payload] };
    case 'SET_DAILY_PLANS':
      return { ...state, dailyPlans: action.payload };
    case 'UPDATE_DAILY_PLAN': {
      const index = state.dailyPlans.findIndex(p => p.date === action.payload.date);
      if (index >= 0) {
        const newPlans = [...state.dailyPlans];
        newPlans[index] = action.payload;
        return { ...state, dailyPlans: newPlans };
      }
      return { ...state, dailyPlans: [...state.dailyPlans, action.payload] };
    }
    case 'SET_CURRENT_LESSON':
      return { ...state, currentLesson: action.payload };
    case 'UPDATE_STREAK':
      return { ...state, streak: action.payload };
    case 'SET_LAST_STUDY_DATE':
      return { ...state, lastStudyDate: action.payload };
    case 'LOAD_STATE':
      return action.payload;
    default:
      return state;
  }
}

interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  updateSettings: (settings: Partial<UserSettings>) => void;
  addStudyRecord: (record: StudyRecord) => void;
  updateWordRecord: (record: WordRecord) => void;
  generateDailyPlans: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY = 'japanese-learn-data';

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        dispatch({ type: 'LOAD_STATE', payload: { ...initialState, ...parsed } });
      } catch (e) {
        console.error('Failed to load saved data:', e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const updateSettings = (settings: Partial<UserSettings>) => {
    dispatch({ type: 'SET_SETTINGS', payload: settings });
  };

  const addStudyRecord = (record: StudyRecord) => {
    dispatch({ type: 'ADD_STUDY_RECORD', payload: record });
  };

  const updateWordRecord = (record: WordRecord) => {
    dispatch({ type: 'UPDATE_WORD_RECORD', payload: record });
  };

  const generateDailyPlans = () => {
    const startDate = new Date(state.settings.startDate);
    const goalDate = new Date(state.settings.goalDate);
    const totalDays = Math.ceil((goalDate.getTime() - startDate.getTime()) / (24 * 60 * 60 * 1000));
    const totalLessons = 48;
    const lessonsPerDay = Math.ceil(totalLessons / totalDays);

    const plans: DailyPlan[] = [];
    const currentDate = new Date(startDate);

    for (let i = 0; i < totalDays; i++) {
      const dateStr = currentDate.toISOString().split('T')[0];
      const lessons: number[] = [];
      for (let j = 0; j < lessonsPerDay; j++) {
        const lessonNum = i * lessonsPerDay + j + 1;
        if (lessonNum <= totalLessons) {
          lessons.push(lessonNum);
        }
      }

      plans.push({
        date: dateStr,
        lessons,
        newWords: Math.min(state.settings.dailyWordGoal, 20),
        newGrammar: state.settings.dailyGrammarGoal,
        reviewWords: Math.floor(state.settings.dailyWordGoal * 1.5),
        listeningMinutes: 15,
        speakingMinutes: 10,
        completed: false,
      });

      currentDate.setDate(currentDate.getDate() + 1);
    }

    dispatch({ type: 'SET_DAILY_PLANS', payload: plans });
  };

  return (
    <AppContext.Provider
      value={{
        state,
        dispatch,
        updateSettings,
        addStudyRecord,
        updateWordRecord,
        generateDailyPlans,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
