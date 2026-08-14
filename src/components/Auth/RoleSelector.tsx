'use client';

import { Box, Button } from '@mui/material';
import { Briefcase, User } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { ContentTypography } from '@/components/Basic';

type Role = 'consultant' | 'craftsman';

interface RoleSelectorProps {
  value: Role;
  onChange: (role: Role) => void;
  disabled?: boolean;
}

interface RoleButtonProps {
  label: string;
  icon: React.ReactNode;
  selected: boolean;
  onClick: () => void;
  disabled?: boolean;
}

const RoleButton = ({
  label,
  icon,
  selected,
  onClick,
  disabled,
}: RoleButtonProps) => {
  return (
    <Button
      onClick={onClick}
      disabled={disabled}
      variant="outlined"
      startIcon={
        <Box
          component="span"
          sx={{
            color: 'currentcolor',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          {icon}
        </Box>
      }
      sx={{
        width: { xs: '100%', sm: 160 },
        minWidth: 0,
        flex: { xs: 1, sm: 'initial' },
        height: 48,
        color: selected ? 'primary.500' : 'greyscale.700',
        borderColor: selected ? 'primary.500' : 'greyscale.300',
      }}
    >
      <ContentTypography variant="title2">{label}</ContentTypography>
    </Button>
  );
};

const RoleSelector = ({ value, onChange, disabled }: RoleSelectorProps) => {
  const t = useTranslations('auth.roleSelector');

  return (
    <Box display="flex" flexWrap="wrap" width="100%" gap={1}>
      <RoleButton
        label={t('consultant')}
        icon={<User size={24} />}
        selected={value === 'consultant'}
        onClick={() => onChange('consultant')}
        disabled={disabled}
      />
      <RoleButton
        label={t('craftsman')}
        icon={<Briefcase size={24} />}
        selected={value === 'craftsman'}
        onClick={() => onChange('craftsman')}
        disabled={disabled}
      />
    </Box>
  );
};

export default RoleSelector;
