import { Box } from '@mui/material';
import {
  ChartLine,
  ClipboardList,
  Handshake,
  Settings,
  UserRoundCheck,
  UsersRound,
} from 'lucide-react';
import { useTranslations } from 'next-intl';

import IndividualFeature from './Components/IndividualFeature';
import Layout from './Components/layout';

const allFeatures = [
  {
    icon: UserRoundCheck,
    jsonIndex: 0,
  },
  {
    icon: UsersRound,
    jsonIndex: 1,
  },
  {
    icon: ChartLine,
    jsonIndex: 2,
  },
  {
    icon: Settings,
    jsonIndex: 3,
  },
  {
    icon: Handshake,
    jsonIndex: 4,
  },
  {
    icon: ClipboardList,
    jsonIndex: 5,
  },
];

const Features = () => {
  const t = useTranslations('homepage.sections.features');

  return (
    <Layout title={t('title')} subtitle={t('subtitle')}>
      <Box
        display="grid"
        rowGap={8}
        columnGap={4}
        gridTemplateColumns="repeat(auto-fit, minmax(280px, 368px))"
        width="100%"
        justifyItems="center"
        alignItems="center"
        justifyContent="center"
        mx="auto"
      >
        {allFeatures.map((feature) => (
          <IndividualFeature
            key={feature.jsonIndex}
            Icon={feature.icon}
            title={t(`individualFeatures[${feature.jsonIndex}].title`)}
            description={t(
              `individualFeatures[${feature.jsonIndex}].description`,
            )}
          />
        ))}
      </Box>
    </Layout>
  );
};

export default Features;
