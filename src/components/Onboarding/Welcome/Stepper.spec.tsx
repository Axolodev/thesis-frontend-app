import { render } from '@testing-library/react';

import setupTests from '@/lib/testing/setup';

import Stepper from './Stepper';

describe('Stepper', () => {
  it.skip('renders correctly', () => {
    const { container } = render(<Stepper />);
    expect(container).toMatchSnapshot();
  });

  it('has the correct initial state and changes when navigating between steps', async () => {
    const { user, getByRole, getByTestId, queryByTestId } = setupTests(
      <Stepper />,
    );
    expect(getByTestId('step-1-title')).not.toBeNull();
    expect(queryByTestId('step-2-title')).not.toBeInTheDocument();
    await user.click(getByRole('button'));
    expect(getByTestId('step-2-title')).not.toBeNull();
    expect(queryByTestId('step-1-title')).not.toBeInTheDocument();
    expect(queryByTestId('step-3-title')).not.toBeInTheDocument();
    await user.click(getByRole('button'));
    expect(getByTestId('step-3-title')).not.toBeNull();
  });
});
