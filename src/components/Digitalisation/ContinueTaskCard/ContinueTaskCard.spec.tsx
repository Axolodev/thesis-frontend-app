import setupTests from '@/lib/testing/setup';
import useTaskProgressStore from '@/store/useTaskProgressStore';
import type { TaskIndexEntry } from '@/types/digitalisation';

import ContinueTaskCard from './ContinueTaskCard';

const buildTask = (slug: string, order: number): TaskIndexEntry => ({
  slug,
  title: slug,
  status: 'unlocked',
  order,
});

const tasks: TaskIndexEntry[] = [
  buildTask('task-1', 1),
  buildTask('task-2', 2),
  buildTask('task-3', 3),
];

const renderCard = () =>
  setupTests(
    <ContinueTaskCard
      pathSlug="material-procurement"
      levelSlug="level2"
      tasks={tasks}
      onCompleteHref="/digitalisation/material-procurement/level3"
      statusLabel="You are currently on Level 2"
      lastSessionLabel="Continue with"
      lastFinishedTask="Task 1"
      ctaLabel="Continue"
    />,
  );

const getCtaHref = () => {
  const links = document.querySelectorAll<HTMLAnchorElement>('a');
  const cta = Array.from(links).find((link) => link.textContent === 'Continue');
  return cta?.getAttribute('href');
};

describe('ContinueTaskCard', () => {
  beforeEach(() => {
    // Reset the persisted zustand store between scenarios.
    useTaskProgressStore.setState({ completed: {} });
    window.localStorage.clear();
  });

  it('links to task 1 when no tasks are completed', () => {
    renderCard();
    expect(getCtaHref()).toBe(
      '/digitalisation/material-procurement/level2/task-1',
    );
  });

  it('links to task 2 when task 1 is completed', () => {
    useTaskProgressStore.setState({ completed: { 'task-1': true } });
    renderCard();
    expect(getCtaHref()).toBe(
      '/digitalisation/material-procurement/level2/task-2',
    );
  });

  it('links to the lowest incomplete task when tasks 1 and 3 are completed', () => {
    useTaskProgressStore.setState({
      completed: { 'task-1': true, 'task-3': true },
    });
    renderCard();
    expect(getCtaHref()).toBe(
      '/digitalisation/material-procurement/level2/task-2',
    );
  });

  it('falls back to onCompleteHref when every task is completed', () => {
    useTaskProgressStore.setState({
      completed: { 'task-1': true, 'task-2': true, 'task-3': true },
    });
    renderCard();
    expect(getCtaHref()).toBe('/digitalisation/material-procurement/level3');
  });
});
