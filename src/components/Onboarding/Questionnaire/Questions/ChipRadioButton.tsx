'use client';

import { styled } from '@mui/material';
import {
  PaletteProps,
  SizingProps,
  SpacingProps,
  StyleFunction,
  SxProps,
  palette,
  sizing,
  spacing,
  unstable_styleFunctionSx,
} from '@mui/system';

import { ContentTypography } from '@/components/Basic';

interface CustomRadioButtonProps
  extends SpacingProps,
    SizingProps,
    PaletteProps {
  sx?: SxProps;
}

const CustomLabel = styled('label')<CustomRadioButtonProps>`
  ${palette}
  ${spacing}
  ${sizing}
  ${unstable_styleFunctionSx as StyleFunction<CustomRadioButtonProps>}
  --transition-time: 0.3s;

  transition-property: background-color, color;
  transition-duration: var(--transition-time);
  transition-timing-function: ease-in-out;
  cursor: pointer;
  border-radius: ${({ theme }) => theme.spacing(8)};
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  box-sizing: border-box;

  input[type='radio'] {
    opacity: 0;
    height: 0;
    position: absolute;
  }

  &:has(input[type='radio']:checked) {
    background-color: ${({ theme }) => theme.palette.primary.main};
    color: white;
  }

  &:focus-within {
    background: ${({ theme }) => theme.palette.grey['300']};
  }

  &:has(input[type='radio']:not(:checked)):not(:focus-within) {
    background-color: ${({ theme }) => theme.palette.grey['100']};
    color: ${({ theme }) => theme.palette.grey['800']};
  }
`;

interface ChipRadioButtonProps {
  name: string;
  value: string;
  label: string;
  defaultChecked: boolean;
}

const CustomChipRadio = ({
  name,
  value,
  label,
  defaultChecked,
}: ChipRadioButtonProps) => {
  return (
    <CustomLabel px={2} py={0.75}>
      <input
        type="radio"
        id={value}
        name={name}
        value={value}
        defaultChecked={defaultChecked}
        data-testid={`${name}`}
      />
      <ContentTypography variant="caption">{label}</ContentTypography>
    </CustomLabel>
  );
};

export default CustomChipRadio;
