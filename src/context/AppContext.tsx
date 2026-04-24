import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NoteContextType, StudyNote } from '../types';

type SavedKind = 'animal' | 'biome' | 'term' | 'fact';

type SavedState = {
  animal: string[];
  biome: string[];
  term: string[];
  fact: string[];
};

const EMPTY_SAVED: SavedState = { animal: [], biome: [], term: [], fact: [] };

const KEY_SAVED = '@wna_saved_v1';
const KEY_COMPLETED_QUIZZES = '@wna_quiz_count_v1';
const KEY_BEST_SCORE = '@wna_quiz_best_v1';
const KEY_CROSSWORD = '@wna_crossword_v1';
const KEY_NOTES = '@wna_notes_v1';

interface AppContextType {
  saved: SavedState;
  isSaved: (kind: SavedKind, id: string) => boolean;
  toggleSaved: (kind: SavedKind, id: string) => void;
  savedTotal: number;
  quizzesCompleted: number;
  addQuizCompleted: () => void;
  bestScore: number;
  updateBestScore: (score: number) => void;
  crosswordProgress: { [key: number]: string };
  setCrosswordProgress: (val: { [key: number]: string }) => void;
  crosswordIndex: number;
  setCrosswordIndex: (val: number) => void;
  crosswordStarted: boolean;
  setCrosswordStarted: (val: boolean) => void;
  notes: StudyNote[];
  addNote: (input: {
    title: string;
    text: string;
    contextType: NoteContextType;
    contextId?: string | null;
    contextLabel?: string | null;
  }) => void;
  updateNote: (id: string, patch: { title?: string; text?: string }) => void;
  deleteNote: (id: string) => void;
  getNotesForContext: (type: NoteContextType, id: string) => StudyNote[];
  isLoading: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const makeId = () => `n_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [saved, setSavedState] = useState<SavedState>(EMPTY_SAVED);
  const [quizzesCompleted, setQuizzesCompletedState] = useState(0);
  const [bestScore, setBestScoreState] = useState(0);
  const [crosswordProgress, setCrosswordProgressState] = useState<{ [key: number]: string }>({});
  const [crosswordIndex, setCrosswordIndexState] = useState(0);
  const [crosswordStarted, setCrosswordStartedState] = useState(false);
  const [notes, setNotesState] = useState<StudyNote[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const s = await AsyncStorage.getItem(KEY_SAVED);
        if (s) {
          const parsed = JSON.parse(s) as Partial<SavedState>;
          setSavedState({
            animal: parsed.animal || [],
            biome: parsed.biome || [],
            term: parsed.term || [],
            fact: parsed.fact || [],
          });
        }
        const q = await AsyncStorage.getItem(KEY_COMPLETED_QUIZZES);
        if (q) {
          setQuizzesCompletedState(parseInt(q, 10) || 0);
        }
        const b = await AsyncStorage.getItem(KEY_BEST_SCORE);
        if (b) {
          setBestScoreState(parseInt(b, 10) || 0);
        }
        const c = await AsyncStorage.getItem(KEY_CROSSWORD);
        if (c) {
          const parsed = JSON.parse(c) as {
            progress: { [key: number]: string };
            index: number;
            started: boolean;
          };
          setCrosswordProgressState(parsed.progress || {});
          setCrosswordIndexState(parsed.index || 0);
          setCrosswordStartedState(!!parsed.started);
        }
        const n = await AsyncStorage.getItem(KEY_NOTES);
        if (n) {
          const parsed = JSON.parse(n) as StudyNote[];
          if (Array.isArray(parsed)) {
            setNotesState(parsed);
          }
        }
      } catch {}
      setIsLoading(false);
    })();
  }, []);

  const persistSaved = async (next: SavedState) => {
    try {
      await AsyncStorage.setItem(KEY_SAVED, JSON.stringify(next));
    } catch {}
  };

  const persistNotes = async (next: StudyNote[]) => {
    try {
      await AsyncStorage.setItem(KEY_NOTES, JSON.stringify(next));
    } catch {}
  };

  const persistCrossword = async (
    progress: { [key: number]: string },
    index: number,
    started: boolean,
  ) => {
    try {
      await AsyncStorage.setItem(
        KEY_CROSSWORD,
        JSON.stringify({ progress, index, started }),
      );
    } catch {}
  };

  const isSaved = (kind: SavedKind, id: string) => saved[kind].includes(id);

  const toggleSaved = (kind: SavedKind, id: string) => {
    setSavedState(prev => {
      const list = prev[kind];
      const next = list.includes(id) ? list.filter(x => x !== id) : [...list, id];
      const all: SavedState = { ...prev, [kind]: next };
      persistSaved(all);
      return all;
    });
  };

  const savedTotal =
    saved.animal.length + saved.biome.length + saved.term.length + saved.fact.length;

  const addQuizCompleted = () => {
    setQuizzesCompletedState(c => {
      const next = c + 1;
      AsyncStorage.setItem(KEY_COMPLETED_QUIZZES, String(next)).catch(() => {});
      return next;
    });
  };

  const updateBestScore = (score: number) => {
    setBestScoreState(b => {
      if (score > b) {
        AsyncStorage.setItem(KEY_BEST_SCORE, String(score)).catch(() => {});
        return score;
      }
      return b;
    });
  };

  const setCrosswordProgress = (val: { [key: number]: string }) => {
    setCrosswordProgressState(val);
    persistCrossword(val, crosswordIndex, crosswordStarted);
  };

  const setCrosswordIndex = (val: number) => {
    setCrosswordIndexState(val);
    persistCrossword(crosswordProgress, val, crosswordStarted);
  };

  const setCrosswordStarted = (val: boolean) => {
    setCrosswordStartedState(val);
    persistCrossword(crosswordProgress, crosswordIndex, val);
  };

  const addNote = ({
    title,
    text,
    contextType,
    contextId,
    contextLabel,
  }: {
    title: string;
    text: string;
    contextType: NoteContextType;
    contextId?: string | null;
    contextLabel?: string | null;
  }) => {
    const now = Date.now();
    const note: StudyNote = {
      id: makeId(),
      title: title.trim(),
      text: text.trim(),
      contextType,
      contextId: contextId ?? null,
      contextLabel: contextLabel ?? null,
      createdAt: now,
      updatedAt: now,
    };
    setNotesState(prev => {
      const next = [note, ...prev];
      persistNotes(next);
      return next;
    });
  };

  const updateNote = (id: string, patch: { title?: string; text?: string }) => {
    setNotesState(prev => {
      const next = prev.map(n =>
        n.id === id
          ? {
              ...n,
              title: patch.title !== undefined ? patch.title.trim() : n.title,
              text: patch.text !== undefined ? patch.text.trim() : n.text,
              updatedAt: Date.now(),
            }
          : n,
      );
      persistNotes(next);
      return next;
    });
  };

  const deleteNote = (id: string) => {
    setNotesState(prev => {
      const next = prev.filter(n => n.id !== id);
      persistNotes(next);
      return next;
    });
  };

  const getNotesForContext = (type: NoteContextType, id: string) =>
    notes.filter(n => n.contextType === type && n.contextId === id);

  return (
    <AppContext.Provider
      value={{
        saved,
        isSaved,
        toggleSaved,
        savedTotal,
        quizzesCompleted,
        addQuizCompleted,
        bestScore,
        updateBestScore,
        crosswordProgress,
        setCrosswordProgress,
        crosswordIndex,
        setCrosswordIndex,
        crosswordStarted,
        setCrosswordStarted,
        notes,
        addNote,
        updateNote,
        deleteNote,
        getNotesForContext,
        isLoading,
      }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};
