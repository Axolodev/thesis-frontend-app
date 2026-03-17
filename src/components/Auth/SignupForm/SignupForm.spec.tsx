import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import SignupForm from '.';

jest.mock('./SignupRegistrationForm', () => ({
  __esModule: true,
  default: ({ onSuccess }: { onSuccess: (email: string) => void }) => (
    <button onClick={() => onSuccess('test@example.com')}>
      Trigger Success
    </button>
  ),
}));

jest.mock('./SignupConfirmation', () => ({
  __esModule: true,
  default: ({ email }: { email: string }) => (
    <div data-testid="confirmation-screen">{email}</div>
  ),
}));

describe('Signup ➡️ SignupForm', () => {
  it('initially renders the registration form', () => {
    const { getByText, queryByTestId } = render(<SignupForm />);

    expect(getByText('Trigger Success')).toBeInTheDocument();
    expect(queryByTestId('confirmation-screen')).not.toBeInTheDocument();
  });

  it('transitions to the confirmation screen with the email after successful registration', async () => {
    const user = userEvent.setup();
    const { getByText, findByTestId, queryByText } = render(<SignupForm />);

    await user.click(getByText('Trigger Success'));

    const confirmation = await findByTestId('confirmation-screen');
    expect(confirmation).toHaveTextContent('test@example.com');
    expect(queryByText('Trigger Success')).not.toBeInTheDocument();
  });
});
