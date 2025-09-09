import { Grid } from '@mui/material';
import { useTranslations } from 'next-intl';

import PhaseCard, { PhaseCardProps } from './PhaseCard';

export type Phase = Omit<PhaseCardProps, 'onClickHandler' | 'active'>;

interface PhaseGridProps {
  phases: Phase[];
  handlePhaseClick: (index: number) => void;
  activeElementIndex: number;
}

const PhasesGrid = ({
  phases,
  handlePhaseClick,
  activeElementIndex,
}: PhaseGridProps) => {
  const t = useTranslations('phases');
  return (
    <Grid container spacing={4} maxWidth={(theme) => theme.spacing(112)}>
      {phases.map((phase, index) => (
        <Grid key={phase.title} size={{ xs: 12, sm: 6 }}>
          <PhaseCard
            onClickHandler={() => handlePhaseClick(index)}
            active={activeElementIndex === index}
            title={t(phase.title)}
            description={t(phase.description)}
            Icon={phase.Icon}
          />
        </Grid>
      ))}
    </Grid>
  );
};

export default PhasesGrid;
