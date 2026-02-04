import { Box } from '@mui/material';
import React from 'react';

import CardLayout from '@/components/Shared/CardLayout';

import ProfilePhoto from './ProfilePhoto';
import UserData from './UserData';

const ProfileInfoCard: React.FC = () => {
  return (
    <CardLayout>
      <Box display="flex" flexDirection="column" gap={5}>
        <ProfilePhoto />
        <UserData />
      </Box>
    </CardLayout>
  );
};

export default ProfileInfoCard;
