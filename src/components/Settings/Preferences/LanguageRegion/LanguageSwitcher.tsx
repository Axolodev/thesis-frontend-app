'use client';

import { FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import { getCookie } from 'cookies-next';
import { ChevronDown } from 'lucide-react';
import { useTranslations } from 'next-intl';
import React from 'react';

import {
  appLocalesType,
  defaultLocale,
  fullLanguages,
  localeCookieKey,
} from '@/i18n/config';

interface LanguageSwitcherProps {
  onLanguageChange?: (language: appLocalesType) => void;
}

const LanguageSwitcher = ({ onLanguageChange }: LanguageSwitcherProps) => {
  const t = useTranslations(
    'settings.preferences.languageAndRegion.languageSwitcher',
  );
  const itemId = 'language-switcher';
  const labelId = `${itemId}-label`;
  const storedLanguage = (getCookie(localeCookieKey) ||
    defaultLocale) as appLocalesType;

  return (
    <FormControl variant="outlined" fullWidth>
      <InputLabel
        shrink
        id={labelId}
        htmlFor={itemId}
        sx={{
          position: 'relative',
          transform: 'none',
          marginBottom: 1,
          fontSize: '1rem',
          color: 'text.primary',
          cursor: 'pointer',
        }}
        onClick={() => {
          document.getElementById(itemId)?.focus();
        }}
      >
        {t('label')}
      </InputLabel>
      <Select
        id={itemId}
        labelId={labelId}
        defaultValue={storedLanguage}
        value={storedLanguage}
        onChange={(event) => {
          const newLanguage = event.target.value as appLocalesType;
          onLanguageChange?.(newLanguage);
        }}
        notched={false}
        IconComponent={ChevronDown}
        sx={{
          '& .MuiSelect-icon': {
            width: '24px',
            height: '24px',
            right: '16px',
            top: '16px',
            color: 'primary.500',
          },
        }}
      >
        {Object.entries(fullLanguages).map(([code, { name }]) => (
          <MenuItem key={code} value={code}>
            {name}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

export default LanguageSwitcher;
