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

/**
 * True once every one of the given (level-scoped) task slugs is marked
 * complete. Callers must pass slugs already scoped to a single level (e.g.
 * via `getTaskIndexForLevel`) — `completed` is keyed only by slug, so an
 * unscoped/global slug list could false-positive off a same-named task in a
 * different level.
 */
export const useAreAllTasksComplete = (slugs: string[]) =>
  useTaskProgressStore(
    (state) =>
      slugs.length > 0 && slugs.every((slug) => Boolean(state.completed[slug])),
  );

export default useTaskProgressStore;
