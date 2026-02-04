'use client';

import { Box, Link } from '@mui/material';
import { useTranslations } from 'next-intl';
import React, { useCallback, useRef } from 'react';

import { ContentTypography, TitleTypography } from '@/components/Basic';

interface ProfilePhotoProps {
  handleProfilePhotoChange?: (file: File) => Promise<void>;
}

const ProfilePhoto: React.FC<ProfilePhotoProps> = ({}) => {
  const t = useTranslations('settings.profile');
  const t_ui = useTranslations('ui.userRole');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // TODO: Replace with actual user data when available
  const userFirstName = 'John';
  const userLastName = 'Miller';
  const userName = `${userFirstName} ${userLastName}`;
  const initials = userName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase();

  const triggerFileSelection = useCallback((event: React.MouseEvent) => {
    event.preventDefault();

    fileInputRef?.current?.click();
  }, []);

  const handleUserSelectedImage = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    // TODO: Handle the selected image file once the API is implemented
    const files = event.target.files;
    console.log('Selected files:', files);
    // You can now process the files, e.g., upload them
  };

  return (
    <Box gap={3} display="flex" flexDirection="row">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleUserSelectedImage}
        accept="image/*"
        style={{ display: 'none' }}
        aria-hidden
      />
      <Box>
        <Link
          underline="none"
          onClick={triggerFileSelection}
          href="#"
          sx={{
            cursor: 'pointer',
            ':active': { textDecoration: 'underline' },
            border: '2px solid',
            borderColor: 'white',
            boxShadow: '0px 4px 8px 0px #3031331A, 0px 0px 2px 0px #3031330D',
          }}
          display="flex"
          justifyContent="center"
          alignItems="center"
          borderRadius="50%"
          bgcolor="primary.100"
          width={80}
          height={80}
          style={{
            // We want to override the MUI Link default style, where clicking
            // the link adds an underline to the text
            textDecoration: 'none',
          }}
        >
          {initials}
        </Link>
      </Box>
      <Box flexDirection={'column'} display="flex" gap={2}>
        <Box display="flex" flexDirection="column" gap={0.5}>
          <TitleTypography variant="h6" component="p">
            {userName}
          </TitleTypography>
          <ContentTypography
            color="text.secondary"
            variant="title1"
            component="p"
          >
            {t_ui('businessOwner')}
          </ContentTypography>
        </Box>
        <ContentTypography variant="body" color="primary.500">
          <Link
            underline="hover"
            onClick={triggerFileSelection}
            href="#"
            sx={{
              cursor: 'pointer',
              ':active': { textDecoration: 'underline' },
            }}
          >
            {t('changeProfilePhoto')}
          </Link>
        </ContentTypography>
      </Box>
    </Box>
  );
};

export default ProfilePhoto;
