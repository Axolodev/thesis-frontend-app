'use client';

import { Box, Menu, MenuItem } from '@mui/material';
import { setCookie } from 'cookies-next';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

import {
  appLocalesType,
  availableLocales,
  fullLanguages,
  localeCookieKey,
} from '@/i18n/config';

import LanguageOption from './LanguageOption';

const menuId = 'language-selector-menu';

/**
 * Quick language selector shown in the navbars (homepage, auth pages,
 * dashboard). Displays the active language as a flag + short code and opens
 * a dropdown to switch between the supported locales.
 *
 * Figma: https://www.figma.com/design/l0qFBvWftlW9xAplkYoOhm/Thesis?node-id=766-3087
 */
const LanguageSelector = () => {
  const t = useTranslations('ui.languageSelector');
  const router = useRouter();
  const currentLocale = useLocale() as appLocalesType;
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleSelect = (locale: appLocalesType) => {
    handleClose();
    if (locale === currentLocale) return;
    setCookie(localeCookieKey, locale);
    router.refresh();
  };

  return (
    <Box>
      <Box
        component="button"
        type="button"
        onClick={handleClick}
        aria-label={t('label')}
        aria-haspopup="true"
        aria-controls={open ? menuId : undefined}
        aria-expanded={open ? 'true' : undefined}
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          p: '8px',
          border: 'none',
          borderRadius: '40px',
          bgcolor: 'transparent',
          cursor: 'pointer',
          '&:hover': {
            bgcolor: 'greyscale.100',
          },
        }}
      >
        <LanguageOption locale={currentLocale} />
        {open ? (
          <ChevronUp size={20} color="#9E9E9E" />
        ) : (
          <ChevronDown size={20} color="#9E9E9E" />
        )}
      </Box>

      <Menu
        id={menuId}
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{
          paper: {
            elevation: 0,
            sx: {
              mt: 1,
              borderRadius: '6px',
              border: '1px solid',
              borderColor: 'greyscale.100',
              boxShadow: '0px 2px 8px 0px rgba(23, 23, 23, 0.12)',
              minWidth: 0,
            },
          },
          list: {
            sx: { py: 0 },
          },
        }}
      >
        {availableLocales.map((locale) => (
          <MenuItem
            key={locale}
            selected={locale === currentLocale}
            onClick={() => handleSelect(locale)}
            aria-label={t('optionLabel', {
              language: fullLanguages[locale].name,
            })}
            sx={{
              p: '8px',
              bgcolor: 'greyscale.50',
              '&:hover': { bgcolor: 'greyscale.100' },
              '&.Mui-selected': { bgcolor: 'greyscale.100' },
              '&.Mui-selected:hover': { bgcolor: 'greyscale.100' },
            }}
          >
            <LanguageOption locale={locale} />
          </MenuItem>
        ))}
      </Menu>
    </Box>
  );
};

export default LanguageSelector;
