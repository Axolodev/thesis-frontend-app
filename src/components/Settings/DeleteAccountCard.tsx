'use client';

import { Box, Button, IconButton, Modal } from '@mui/material';
import { InfoIcon, Trash2Icon } from 'lucide-react';
import { useTranslations } from 'next-intl';
import React, { useCallback } from 'react';
import { useTimer } from 'react-timer-hook';

import useModalHandlers from '@/lib/useModalHandlers';

import { ContentTypography, TitleTypography } from '../Basic';
import CardLayout from '../Shared/CardLayout';

interface DeleteAccountProps {
  onDeleteAccountConfirmation?: () => void;
}

const DeleteAccountCard: React.FC<DeleteAccountProps> = ({
  onDeleteAccountConfirmation,
}) => {
  const { isModalOpen, openModal, closeModal } = useModalHandlers();
  const t = useTranslations('settings.deleteAccount');
  const t_ui = useTranslations('ui');
  const { seconds, restart } = useTimer({
    autoStart: false,
    expiryTimestamp: new Date(new Date().getTime() + 5 * 1000),
  });

  const handleOpenModal = useCallback(() => {
    openModal();
    restart(new Date(new Date().getTime() + 5 * 1000), true);
  }, [openModal, restart]);

  const handleDeleteAccount = useCallback(() => {
    onDeleteAccountConfirmation?.();
  }, [onDeleteAccountConfirmation]);

  return (
    <CardLayout>
      <Modal
        open={isModalOpen}
        onClose={closeModal}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
        data-testid="delete-account-modal"
      >
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '100%',
            maxWidth: 496,
            p: 3,
          }}
        >
          <CardLayout>
            <Box display="flex" flexDirection="column" gap={2.5}>
              <Box
                display="flex"
                justifyContent="center"
                alignItems="center"
                color="error.600"
                bgcolor="error.50"
                borderRadius="50%"
                width={40}
                height={40}
              >
                <InfoIcon width={24} height={24} />
              </Box>
              <Box display="flex" flexDirection="column" gap={1}>
                <TitleTypography
                  variant="h6"
                  id="modal-modal-title"
                  fontWeight="bold"
                >
                  {t('modal.title')}
                </TitleTypography>
                <ContentTypography
                  variant="title2"
                  id="modal-modal-description"
                  color="greyscale.500"
                >
                  {t('modal.description')}
                </ContentTypography>
              </Box>
              <Box
                display="flex"
                flexDirection="row"
                justifyContent="flex-end"
                gap={2}
                mt={0.5}
              >
                <Button
                  onClick={closeModal}
                  variant="text"
                  sx={{ color: 'greyscale.700' }}
                >
                  {t_ui('button.cancel')}
                </Button>
                <Button
                  color="error"
                  variant="contained"
                  disabled={seconds > 0}
                  onClick={handleDeleteAccount}
                  sx={{
                    textTransform: 'none',
                    minWidth: 17,
                  }}
                  data-testid="delete-account-confirmation-button"
                >
                  {t('modal.confirmButton')} {seconds > 0 ? `(${seconds})` : ''}
                </Button>
              </Box>
            </Box>
          </CardLayout>
        </Box>
      </Modal>
      <Box
        display="flex"
        width="100%"
        gap={2}
        alignItems={'center'}
        justifyContent={'space-between'}
      >
        <Box display="flex" flexDirection={'column'} gap={0.5}>
          <ContentTypography color="error.600" variant="title2">
            {t('title')}
          </ContentTypography>
          <ContentTypography color="greyscale.600" variant="body">
            {t('description')}
          </ContentTypography>
        </Box>
        <Box width="40px">
          <IconButton
            onClick={handleOpenModal}
            sx={{ color: 'error.600', width: '40px', height: '40px' }}
            aria-label={t('title')}
          >
            <Trash2Icon />
          </IconButton>
        </Box>
      </Box>
    </CardLayout>
  );
};

export default DeleteAccountCard;
