import { Button } from '@mui/material';
import { useTranslations } from 'next-intl';
import Link from 'next/link';

import Layout from './Components/layout';

const CallToAction = () => {
  const t = useTranslations('homepage.sections.callToAction');
  return (
    <Layout
      title={t('title')}
      subtitle={t('subtitle')}
      layoutProps={{
        sx: {
          backgroundColor: 'primary.50',
        },
        maxWidth: 'none',
      }}
    >
      <Link href={'/onboarding/welcome'} passHref>
        <Button
          variant="contained"
          color="primary"
          size="small"
          sx={{ mt: -2 }}
        >
          {t('buttonPrimary')}
        </Button>
      </Link>
    </Layout>
  );
};

export default CallToAction;
