import setupTests from '@/lib/testing/setup';
import useTaskProgressStore from '@/store/useTaskProgressStore';
import type { TaskIndexEntry } from '@/types/digitalisation';

import ContinueTaskCard from './ContinueTaskCard';

// The strings this component actually reads from `digitalisation.pathDetail`
// — kept in sync with `src/i18n/content/en.json`.
const messages: Record<string, string> = {
  continueWithLabel: 'Continue with',
  continueToLabel: 'Continue to',
  continueWithTaskLabel: 'Task {task}',
  continueWithLevelTaskLabel: 'Level {level} Task {task}',
};

// The shared `next-intl` mock (`__mocks__/next-intl`) ignores interpolation
// values and just echoes the key, which isn't enough to tell "Task {task}"
// apart from "Level {level} Task {task}" here — so this file overrides it
// with a minimal interpolator against `messages` instead.
jest.mock('next-intl', () => ({
  useTranslations:
    () =>
    (key: string, values?: Record<string, string | number>): string => {
      const template = messages[key] ?? key;
      if (!values) return template;
      return Object.entries(values).reduce(
        (result, [name, value]) => result.replace(`{${name}}`, String(value)),
        template,
      );
    },
}));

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
  levelNumber,
}: {
  nextLevelTitle?: string | null;
  pathTitle?: string;
  levelNumber?: number;
} = {}) =>
  setupTests(
    <ContinueTaskCard
      pathSlug="material-procurement"
      levelSlug="level2"
      tasks={tasks}
      onCompleteHref="/digitalisation/material-procurement/level3"
      nextLevelTitle={nextLevelTitle}
      pathTitle={pathTitle}
      levelNumber={levelNumber}
      statusLabel="You are currently on Level 2"
    />,
  );

const getCtaAnchors = () =>
  Array.from(document.querySelectorAll<HTMLAnchorElement>('a'));

const getCtaHrefs = () =>
  getCtaAnchors().map((link) => link.getAttribute('href'));

/** The two CTA anchors always render in the same order: the inline status
 * link first, the button second (see `PathContinueCard`). */
const getLinkAndButtonText = () => {
  const [link, button] = getCtaAnchors();
  return { linkText: link.textContent, buttonText: button.textContent };
};

describe('ContinueTaskCard', () => {
  beforeEach(() => {
    // Reset the persisted zustand store between scenarios.
    useTaskProgressStore.setState({ completed: {} });
    window.localStorage.clear();
  });

  it('links to task 1, shows its short index on the button, and its full title on the inline link, when no tasks are completed', () => {
    renderCard();
    expect(getCtaHrefs()).toEqual([
      '/digitalisation/material-procurement/level2/task-1',
      '/digitalisation/material-procurement/level2/task-1',
    ]);
    const { linkText, buttonText } = getLinkAndButtonText();
    expect(linkText).toBe('Task 1: Creation of an Email Account');
    expect(buttonText).toBe('Continue with Task 1');
  });

  it('links to task 2, shows its short index on the button, and its full title on the inline link, when task 1 is completed', () => {
    useTaskProgressStore.setState({ completed: { 'task-1': true } });
    renderCard();
    expect(getCtaHrefs()).toEqual([
      '/digitalisation/material-procurement/level2/task-2',
      '/digitalisation/material-procurement/level2/task-2',
    ]);
    const { linkText, buttonText } = getLinkAndButtonText();
    expect(linkText).toBe('Task 2: Sending Emails and Replying to Chains');
    expect(buttonText).toBe('Continue with Task 2');
  });

  it('links to the lowest incomplete task and applies the same split formatting when tasks 1 and 3 are completed', () => {
    useTaskProgressStore.setState({
      completed: { 'task-1': true, 'task-3': true },
    });
    renderCard();
    expect(getCtaHrefs()).toEqual([
      '/digitalisation/material-procurement/level2/task-2',
      '/digitalisation/material-procurement/level2/task-2',
    ]);
    const { linkText, buttonText } = getLinkAndButtonText();
    expect(linkText).toBe('Task 2: Sending Emails and Replying to Chains');
    expect(buttonText).toBe('Continue with Task 2');
  });

  it('prefixes the button task index with the level number when levelNumber is given (Path page usage), while the inline link still shows the full title', () => {
    useTaskProgressStore.setState({ completed: { 'task-1': true } });
    renderCard({ levelNumber: 2 });
    expect(getCtaHrefs()).toEqual([
      '/digitalisation/material-procurement/level2/task-2',
      '/digitalisation/material-procurement/level2/task-2',
    ]);
    const { linkText, buttonText } = getLinkAndButtonText();
    expect(linkText).toBe('Task 2: Sending Emails and Replying to Chains');
    expect(buttonText).toBe('Continue with Level 2 Task 2');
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
