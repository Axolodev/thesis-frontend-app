import { act, render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import DeleteAccountCard from './DeleteAccountCard';

jest.useFakeTimers();

describe('Settings ➡️ DeleteAccountCard', () => {
  it('Shows a modal when pressing the delete button, then enables the delete button in the modal after the timer expires', async () => {
    // Configure userEvent to work with fake timers
    const user = userEvent.setup({
      advanceTimers: jest.advanceTimersByTime,
    });

    const { getAllByRole, getByTestId, queryByTestId } = render(
      <DeleteAccountCard />,
    );

    expect(queryByTestId('delete-account-modal')).not.toBeInTheDocument();
    await user.click(getAllByRole('button')[0]);
    expect(getByTestId('delete-account-modal')).toBeInTheDocument();
    expect(getByTestId('delete-account-confirmation-button')).toBeDisabled();

    // Advance timers to expire the countdown
    await act(async () => {
      jest.advanceTimersByTime(10 * 1000);
    });

    expect(getByTestId('delete-account-confirmation-button')).toBeEnabled();
  });
});
