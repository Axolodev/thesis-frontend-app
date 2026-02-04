import { Box } from '@mui/material';
import { LucideIcon } from 'lucide-react';

import { ContentTypography, TitleTypography } from '../../Basic';

interface IndividualFeatureProps {
  Icon: LucideIcon;
  title: string;
  description: string;
}

const IndividualFeature = ({
  Icon,
  title,
  description,
}: IndividualFeatureProps) => {
  return (
    <Box
      maxWidth={'368px'}
      minHeight={'180px'}
      display={'flex'}
      alignItems={'center'}
      justifyContent={'center'}
      flexDirection={'column'}
      gap={1}
      textAlign={'center'}
    >
      <Box
        sx={{
          backgroundColor: 'primary.50',
          color: 'primary.500',
          borderRadius: '50%',
        }}
        width={48}
        height={48}
        display="flex"
        alignItems="center"
        justifyContent="center"
        mb={1.5}
      >
        <Icon size={24} strokeWidth={1.25} />
      </Box>
      <TitleTypography
        variant="h6"
        component="h3"
        fontWeight={500}
        color="greyscale.800"
      >
        {title}
      </TitleTypography>
      <ContentTypography color="greyscale.700" variant="title2" component="p">
        {description}
      </ContentTypography>
    </Box>
  );
};

export default IndividualFeature;
