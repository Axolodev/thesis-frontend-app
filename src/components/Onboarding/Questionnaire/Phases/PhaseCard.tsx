import { Box, Card, CardActionArea, Typography } from '@mui/material';
import { LucideIcon } from 'lucide-react';

import { ContentTypography } from '@/components/Basic';

export interface PhaseCardProps {
  active: boolean;
  Icon: LucideIcon;
  title: string;
  description: string;
  onClickHandler: () => void;
}

export const activeColorName = 'primary.500';
export const inactiveColorName = 'greyscale.200';

const PhaseCard = ({
  active = false,
  Icon,
  title,
  description,
  onClickHandler,
}: PhaseCardProps) => {
  return (
    <Card
      variant="outlined"
      sx={{
        borderColor: active ? activeColorName : inactiveColorName,
        borderWidth: 2,
        borderStyle: 'solid',
        borderRadius: 1,
        transition: 'ease-in-out border-color 0.2s',
        maxWidth: (theme) => theme.spacing(54),
      }}
      data-testid={`phase-card-${title}`}
      data-isactive={active}
    >
      <CardActionArea onClick={onClickHandler} disableRipple>
        <Box
          display="flex"
          flexDirection="column"
          justifyContent="center"
          alignItems="center"
          padding={4}
          gap={2}
          textAlign="center"
        >
          <Typography color={'primary.500'}>
            <Icon width={32} height={32} />
          </Typography>
          <ContentTypography variant="h6" component="h3">
            {title}
          </ContentTypography>
          <ContentTypography
            variant="body1"
            color="text.secondary"
            lineHeight={1.75}
          >
            {description}
          </ContentTypography>
        </Box>
      </CardActionArea>
    </Card>
  );
};

export default PhaseCard;
