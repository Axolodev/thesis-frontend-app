import { Button } from '@mui/material';
import { useTranslations } from 'next-intl';
import Link from 'next/link';

import Layout from './Components/layout';

const CallToAction = ({ ctaURL }: { ctaURL: string }) => {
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
      <Link href={ctaURL} passHref>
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
