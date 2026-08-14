import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { fetchClient } from '@/api/client';

import SignupRegistrationForm from './SignupRegistrationForm';

jest.mock('@/api/client', () => ({
  fetchClient: { POST: jest.fn() },
}));

jest.mock('next-auth/react', () => ({
  signIn: jest.fn(),
}));

jest.mock('next/navigation', () => ({
  useRouter: () => ({ refresh: jest.fn(), push: jest.fn() }),
}));

function renderWithQuery(ui: React.ReactElement) {
  const queryClient = new QueryClient({
    defaultOptions: { mutations: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>,
  );
}

describe('Signup ➡️ SignupRegistrationForm', () => {
  it('renders the email and password fields', () => {
    const { getByLabelText } = renderWithQuery(
      <SignupRegistrationForm onSuccess={jest.fn()} />,
    );

    expect(getByLabelText('auth.form.emailLabel')).toBeInTheDocument();
    expect(getByLabelText('auth.form.passwordLabel')).toBeInTheDocument();
  });

  it('shows validation errors when submitting with empty fields', async () => {
    const user = userEvent.setup();
    const { getByRole, queryAllByRole } = renderWithQuery(
      <SignupRegistrationForm onSuccess={jest.fn()} />,
    );

    expect(queryAllByRole('alert')).toHaveLength(0);

    await user.click(getByRole('button', { name: 'auth.signup.submitButton' }));

    expect(queryAllByRole('alert').length).toBeGreaterThan(0);
  });

  it('calls onSuccess with the registered email after a successful API response', async () => {
    const user = userEvent.setup();
    const onSuccess = jest.fn();
    jest
      .mocked(fetchClient.POST)
      .mockResolvedValueOnce({ data: {}, error: null });

    const { getByLabelText, getByRole } = renderWithQuery(
      <SignupRegistrationForm onSuccess={onSuccess} />,
    );

    await user.type(getByLabelText('auth.form.emailLabel'), 'test@example.com');
    await user.type(getByLabelText('auth.form.passwordLabel'), 'password123');
    await user.click(getByRole('button', { name: 'auth.signup.submitButton' }));

    await waitFor(() => {
      expect(onSuccess).toHaveBeenCalledWith('test@example.com');
    });
  });

  it('shows an error alert when the API returns an error', async () => {
    const user = userEvent.setup();
    jest.mocked(fetchClient.POST).mockResolvedValueOnce({
      data: undefined,
      error: { message: 'Email already in use' },
    });

    const { getByLabelText, getByRole, findByRole } = renderWithQuery(
      <SignupRegistrationForm onSuccess={jest.fn()} />,
    );

    await user.type(
      getByLabelText('auth.form.emailLabel'),
      'taken@example.com',
    );
    await user.type(getByLabelText('auth.form.passwordLabel'), 'password123');
    await user.click(getByRole('button', { name: 'auth.signup.submitButton' }));

    const alert = await findByRole('alert');
    expect(alert).toHaveTextContent('Email already in use');
  });
});
