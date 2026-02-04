import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import PasswordField from './PasswordField';

describe('Input ➡️ PasswordField', () => {
  it('Toggles password visibility when clicking the show/hide button', async () => {
    const user = userEvent.setup();
    const { getByLabelText, getByRole } = render(
      <PasswordField label="Password" id="password-field" />,
    );

    const input = getByLabelText('Password') as HTMLInputElement;
    const toggleButton = getByRole('button');

    // Initially, the password should be hidden
    expect(input.type).toBe('password');

    // Click to show the password
    await user.click(toggleButton);
    expect(input.type).toBe('text');
    expect(toggleButton).toHaveAttribute(
      'aria-label',
      'ui.input.passwordField.hidePassword',
    );
    // Click again to hide the password
    await user.click(toggleButton);
    expect(input.type).toBe('password');
    expect(toggleButton).toHaveAttribute(
      'aria-label',
      'ui.input.passwordField.showPassword',
    );
  });
});
