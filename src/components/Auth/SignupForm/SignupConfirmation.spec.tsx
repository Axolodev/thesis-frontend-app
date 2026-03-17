import { render } from '@testing-library/react';

import SignupConfirmation from './SignupConfirmation';

describe('Signup ➡️ SignupConfirmation', () => {
  it('renders the title, description, and hint', () => {
    const { getByText } = render(
      <SignupConfirmation email="user@example.com" />,
    );

    expect(getByText('auth.signup.confirmation.title')).toBeInTheDocument();
    expect(
      getByText('auth.signup.confirmation.description'),
    ).toBeInTheDocument();
    expect(getByText('auth.signup.confirmation.hint')).toBeInTheDocument();
  });

  it('renders a go-to-login button that links to /login', () => {
    const { getByText } = render(
      <SignupConfirmation email="user@example.com" />,
    );

    const button = getByText('auth.signup.confirmation.goToLogin');
    expect(button.closest('a')).toHaveAttribute('href', '/login');
  });
});
