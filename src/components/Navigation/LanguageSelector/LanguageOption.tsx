import { Box } from '@mui/material';

import { TitleTypography } from '@/components/Basic';
import { appLocalesType, fullLanguages } from '@/i18n/config';

interface LanguageOptionProps {
  locale: appLocalesType;
}

/**
 * Renders a single language's flag icon + short code (e.g. "EN"), used both
 * as the selector trigger's current-language indicator and as each row in
 * the dropdown menu.
 */
const LanguageOption = ({ locale }: LanguageOptionProps) => {
  const { shortCode, iconSrc } = fullLanguages[locale];

  return (
    <Box display="flex" alignItems="center" gap="6px">
      <Box
        width={24}
        height={24}
        flexShrink={0}
        display="flex"
        alignItems="center"
        justifyContent="center"
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- local SVG flag icons can't go through next/image without enabling dangerouslyAllowSVG */}
        <img src={iconSrc} alt="" width={24} height={24} />
      </Box>
      <TitleTypography
        component="span"
        fontWeight="bold"
        color="greyscale.700"
        sx={{ fontSize: 14, lineHeight: '20px' }}
      >
        {shortCode}
      </TitleTypography>
    </Box>
  );
};

export default LanguageOption;
