import { render } from '@testing-library/react';

import setupTests from '@/lib/testing/setup';

import Stepper from './Stepper';

describe('Stepper', () => {
  it.skip('renders correctly', () => {
    const { container } = render(<Stepper handleFinishWelcome={() => {}} />);
    expect(container).toMatchSnapshot();
  });

  it('has the correct initial state and changes when navigating between steps', async () => {
    const { user, getAllByRole, getByTestId, queryByTestId } = setupTests(
      <Stepper handleFinishWelcome={() => {}} />,
    );
    expect(getByTestId('step-1-title')).not.toBeNull();
    expect(queryByTestId('step-2-title')).not.toBeInTheDocument();
    expect(queryByTestId('circle-stepper_step-icon-0')).toHaveAttribute(
      'data-active',
      'true',
    );
    expect(queryByTestId('circle-stepper_step-icon-1')).toHaveAttribute(
      'data-active',
      'false',
    );
    expect(queryByTestId('circle-stepper_step-icon-2')).toHaveAttribute(
      'data-active',
      'false',
    );
    await user.click(getAllByRole('button')[0]);
    expect(queryByTestId('circle-stepper_step-icon-0')).toHaveAttribute(
      'data-active',
      'false',
    );
    expect(queryByTestId('circle-stepper_step-icon-1')).toHaveAttribute(
      'data-active',
      'true',
    );
    expect(queryByTestId('circle-stepper_step-icon-2')).toHaveAttribute(
      'data-active',
      'false',
    );
    expect(getByTestId('step-2-title')).not.toBeNull();
    expect(queryByTestId('step-1-title')).not.toBeInTheDocument();
    expect(queryByTestId('step-3-title')).not.toBeInTheDocument();
    await user.click(getAllByRole('button')[0]);
    expect(getByTestId('step-3-title')).not.toBeNull();
  });
});
