import { Card, Grid } from '@mui/material';

import { ContentTypography } from '@/components/Basic';

import CustomChipRadio from './ChipRadioButton';

interface SelectionQuestionProps {
  label: string;
  options: Array<{
    value: string;
    id: string;
    label: string;
  }>;
  name: string;
  defaultCheckedOptionIndex?: number;
}

const SelectionQuestion = ({
  label,
  options,
  name,
  defaultCheckedOptionIndex = 0,
}: SelectionQuestionProps) => {
  return (
    <Card
      variant="outlined"
      sx={{
        borderColor: (theme) => theme.palette.grey['100'],
        borderWidth: 2,
        borderStyle: 'solid',
        borderRadius: 1.5,
        p: 3,
        transition: 'ease-in-out border-color 0.2s',
        maxWidth: (theme) => theme.spacing(90),
      }}
    >
      <ContentTypography variant="h6" mb={2}>
        {label}
      </ContentTypography>
      <Grid container rowSpacing={1.5} columnSpacing={2}>
        {options.map((option, index) => (
          <Grid size={{ xs: 12, sm: 6 }} key={option.id}>
            <CustomChipRadio
              key={option.id}
              label={option.label}
              value={option.value}
              name={name}
              defaultChecked={index === defaultCheckedOptionIndex}
            />
          </Grid>
        ))}
      </Grid>
    </Card>
  );
};

export default SelectionQuestion;
