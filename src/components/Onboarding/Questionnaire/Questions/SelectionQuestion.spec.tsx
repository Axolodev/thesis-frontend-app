import selectionQuestionOptions from '@/lib/testContent/selectionQuestionOptions';
import setupTests from '@/lib/testing/setup';

import SelectionQuestion from './SelectionQuestion';

describe('SelectionQuestion', () => {
  it('renders the question and its options, and allows changing options.', async () => {
    const testLabel = 'Test Question Label';

    const { user, getAllByRole, getByRole } = setupTests(
      <SelectionQuestion
        name="test-name"
        options={selectionQuestionOptions}
        label={testLabel}
      />,
    );

    expect(getByRole('heading', { name: testLabel })).toBeInTheDocument();
    const radioButtons = getAllByRole('radio');
    expect(radioButtons).toHaveLength(selectionQuestionOptions.length);
    expect(radioButtons[0]).toBeChecked();
    expect(radioButtons[1]).not.toBeChecked();

    await user.click(radioButtons[1]);
    expect(radioButtons[0]).not.toBeChecked();
    expect(radioButtons[1]).toBeChecked();
  });

  it('allows setting a different default checked option', () => {
    const { getAllByRole } = setupTests(
      <SelectionQuestion
        name="test-name"
        options={selectionQuestionOptions}
        label="Test Label"
        defaultCheckedOptionIndex={1}
      />,
    );

    const radioButtons = getAllByRole('radio');
    expect(radioButtons[0]).not.toBeChecked();
    expect(radioButtons[1]).toBeChecked();
  });
});
