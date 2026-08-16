import setupTests from '@/lib/testing/setup';
import useTaskProgressStore from '@/store/useTaskProgressStore';
import type { TaskIndexEntry } from '@/types/digitalisation';

import ContinueTaskCard from './ContinueTaskCard';

const buildTask = (
  slug: string,
  order: number,
  title: string,
): TaskIndexEntry => ({
  slug,
  title,
  status: 'unlocked',
  order,
});

const tasks: TaskIndexEntry[] = [
  buildTask('task-1', 1, 'Task 1: Creation of an Email Account'),
  buildTask('task-2', 2, 'Task 2: Sending Emails and Replying to Chains'),
  buildTask('task-3', 3, 'Task 3: Attaching Files and Formatting Emails'),
];

const renderCard = ({
  nextLevelTitle = 'Level 3: Ordering Online',
  pathTitle = 'Material Procurement',
}: { nextLevelTitle?: string | null; pathTitle?: string } = {}) =>
  setupTests(
    <ContinueTaskCard
      pathSlug="material-procurement"
      levelSlug="level2"
      tasks={tasks}
      onCompleteHref="/digitalisation/material-procurement/level3"
      nextLevelTitle={nextLevelTitle}
      pathTitle={pathTitle}
      statusLabel="You are currently on Level 2"
    />,
  );

const getCtaHrefs = () => {
  const links = document.querySelectorAll<HTMLAnchorElement>('a');
  return Array.from(links).map((link) => link.getAttribute('href'));
};

describe('ContinueTaskCard', () => {
  beforeEach(() => {
    // Reset the persisted zustand store between scenarios.
    useTaskProgressStore.setState({ completed: {} });
    window.localStorage.clear();
  });

  it('links to task 1 and displays its title when no tasks are completed', () => {
    const { container } = renderCard();
    expect(getCtaHrefs()).toEqual([
      '/digitalisation/material-procurement/level2/task-1',
      '/digitalisation/material-procurement/level2/task-1',
    ]);
    expect(container.textContent).toContain(
      'Task 1: Creation of an Email Account',
    );
  });

  it('links to task 2 and displays its title when task 1 is completed', () => {
    useTaskProgressStore.setState({ completed: { 'task-1': true } });
    const { container } = renderCard();
    expect(getCtaHrefs()).toEqual([
      '/digitalisation/material-procurement/level2/task-2',
      '/digitalisation/material-procurement/level2/task-2',
    ]);
    expect(container.textContent).toContain(
      'Task 2: Sending Emails and Replying to Chains',
    );
  });

  it('links to the lowest incomplete task and displays its title when tasks 1 and 3 are completed', () => {
    useTaskProgressStore.setState({
      completed: { 'task-1': true, 'task-3': true },
    });
    const { container } = renderCard();
    expect(getCtaHrefs()).toEqual([
      '/digitalisation/material-procurement/level2/task-2',
      '/digitalisation/material-procurement/level2/task-2',
    ]);
    expect(container.textContent).toContain(
      'Task 2: Sending Emails and Replying to Chains',
    );
  });

  it('falls back to onCompleteHref and displays the next level title when every task is completed', () => {
    useTaskProgressStore.setState({
      completed: { 'task-1': true, 'task-2': true, 'task-3': true },
    });
    const { container } = renderCard({
      nextLevelTitle: 'Level 3: Ordering Online',
    });
    expect(getCtaHrefs()).toEqual([
      '/digitalisation/material-procurement/level3',
      '/digitalisation/material-procurement/level3',
    ]);
    expect(container.textContent).toContain('Level 3: Ordering Online');
    expect(container.textContent).not.toContain(
      'Task 3: Attaching Files and Formatting Emails',
    );
  });

  it('falls back to the path title when every task is completed and there is no next level', () => {
    useTaskProgressStore.setState({
      completed: { 'task-1': true, 'task-2': true, 'task-3': true },
    });
    const { container } = renderCard({
      nextLevelTitle: null,
      pathTitle: 'Material Procurement',
    });
    expect(getCtaHrefs()).toEqual([
      '/digitalisation/material-procurement/level3',
      '/digitalisation/material-procurement/level3',
    ]);
    expect(container.textContent).toContain('Material Procurement');
  });
});
