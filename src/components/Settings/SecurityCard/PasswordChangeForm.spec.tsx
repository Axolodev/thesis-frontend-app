import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import PasswordChangeForm from './PasswordChangeForm';

describe('Settings ➡️ PasswordChangeForm', () => {
  it('Validates form inputs and shows error messages', async () => {
    const user = userEvent.setup();
    const submitHandler = jest.fn();
    const { getByLabelText, getByRole, queryAllByRole } = render(
      <PasswordChangeForm onPasswordChange={submitHandler} />,
    );

    const submitButton = getByRole('button', {
      name: 'settings.security.password.button',
    });
    const currentPasswordInput = getByLabelText(
      'settings.security.password.currentPassword',
    );
    const newPasswordInput = getByLabelText(
      'settings.security.password.newPassword',
    );
    const confirmNewPasswordInput = getByLabelText(
      'settings.security.password.confirmNewPassword',
    );

    expect(queryAllByRole('alert')).toHaveLength(0);

    await user.click(submitButton);

    expect(queryAllByRole('alert')).toHaveLength(3);

    await user.type(currentPasswordInput, 'short');
    await user.click(submitButton);
    expect(queryAllByRole('alert')).toHaveLength(2);

    await user.type(currentPasswordInput, 'current-password');
    await user.click(submitButton);
    expect(queryAllByRole('alert')).toHaveLength(2);

    await user.type(newPasswordInput, 'new-password');
    await user.click(submitButton);
    expect(queryAllByRole('alert')).toHaveLength(1);

    await user.type(confirmNewPasswordInput, 'different-password');
    await user.click(submitButton);
    expect(queryAllByRole('alert')).toHaveLength(1);

    await user.clear(confirmNewPasswordInput);
    await user.type(confirmNewPasswordInput, 'new-password');
    await user.click(submitButton);
    expect(queryAllByRole('alert')).toHaveLength(0);

    expect(submitHandler).toHaveBeenCalledTimes(1);
  });
});
