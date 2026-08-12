import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface TaskProgressState {
  completed: Record<string, boolean>;
  markComplete: (slug: string) => void;
  markIncomplete: (slug: string) => void;
}

const useTaskProgressStore = create<TaskProgressState>()(
  persist(
    (set) => ({
      completed: {},
      markComplete: (slug) =>
        set((state) => ({ completed: { ...state.completed, [slug]: true } })),
      markIncomplete: (slug) =>
        set((state) => ({
          completed: { ...state.completed, [slug]: false },
        })),
    }),
    { name: 'patch-task-progress' },
  ),
);

export const useIsTaskComplete = (slug: string | null | undefined) =>
  useTaskProgressStore((state) =>
    slug ? Boolean(state.completed[slug]) : false,
  );

export default useTaskProgressStore;
