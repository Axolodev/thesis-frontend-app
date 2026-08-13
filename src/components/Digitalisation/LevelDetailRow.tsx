'use client';

import { Box, Button } from '@mui/material';
import { ChevronDown, CircleArrowRight, DiamondIcon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';

import { ContentTypography, TitleTypography } from '@/components/Basic';

import LevelStatusPill, { LevelStatus } from './LevelStatusPill';

interface LevelDetailRowProps {
  title: string;
  status: LevelStatus;
  statusLabel: string;
  durationLabel: string;
  duration: string;
  image?: string;
  seeMoreLabel: string;
  seeMoreContent: string;
  learningPoints: string[];
  seeLevelLabel: string;
  levelHref?: string;
}

const LevelDetailRow: React.FC<LevelDetailRowProps> = ({
  title,
  status,
  statusLabel,
  durationLabel,
  duration,
  image,
  seeMoreLabel,
  seeMoreContent,
  learningPoints,
  seeLevelLabel,
  levelHref = '#',
}) => {
  const [open, setOpen] = useState(false);
  // Locked and in-development levels aren't backed by navigable content yet —
  // keep them visible in the list but not clickable, with a dimmed treatment
  // that signals "not available yet".
  const isDisabled = status === 'locked' || status === 'inDevelopment';

  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      width="100%"
      bgcolor="greyscale.50"
      borderRadius={1}
      px={2}
      pt={2}
      pb={1}
      sx={{
        opacity: isDisabled ? 0.6 : 1,
        cursor: isDisabled ? 'not-allowed' : undefined,
        '&:hover .see-level-button': { opacity: 1 },
      }}
    >
      <Box display="flex" gap={2} alignItems="center" width="100%">
        <Box
          position="relative"
          flexShrink={0}
          width={90}
          height={60}
          borderRadius={0.75}
          bgcolor="greyscale.200"
          overflow="hidden"
        >
          {image && (
            <Image
              src={image}
              alt={title}
              fill
              sizes="90px"
              style={{ objectFit: 'cover' }}
            />
          )}
        </Box>
        <Box
          display="flex"
          flexDirection="column"
          justifyContent="space-between"
          gap={0.75}
          flex={1}
          minWidth={0}
        >
          {isDisabled ? (
            <TitleTypography
              variant="title2"
              fontWeight="bold"
              color="greyscale.black"
            >
              {title}
            </TitleTypography>
          ) : (
            <Link href={levelHref}>
              <TitleTypography
                variant="title2"
                fontWeight="bold"
                color="greyscale.black"
                sx={{ textDecoration: 'underline' }}
              >
                {title}
              </TitleTypography>
            </Link>
          )}
          <Box display="flex" alignItems="center" gap={1.5}>
            <LevelStatusPill status={status} label={statusLabel} />

            <DiamondIcon size={8} strokeWidth={'4px'} />
            <Box display="flex" alignItems="center" gap={0.5}>
              <ContentTypography variant="body" color="greyscale.700">
                {durationLabel}
              </ContentTypography>
              <ContentTypography variant="body" color="greyscale.700">
                {duration}
              </ContentTypography>
            </Box>
          </Box>
        </Box>
        {!isDisabled && (
          <Button
            component={Link}
            href={levelHref}
            className="see-level-button"
            endIcon={<CircleArrowRight size={16} />}
            sx={{
              flexShrink: 0,
              alignItems: 'center',
              gap: 1,
              color: 'primary.500',
              fontFamily: 'Inter, sans-serif',
              fontWeight: 'bold',
              fontSize: 14,
              textTransform: 'none',
              px: 2,
              py: 1,
              transition: `opacity 300ms ease-in-out,
                          border-color 300ms ease-in-out`,
              borderRadius: 3,
              opacity: 0,
              border: '2px solid transparent',
              '&:active, &:focus': {
                opacity: 1,
                border: (theme) => `2px solid ${theme.palette.primary.main}`,
              },
              '&:hover': { bgcolor: 'primary.50' },
            }}
          >
            {seeLevelLabel}
          </Button>
        )}
      </Box>

      {open && (
        <Box
          display="flex"
          flexDirection="column"
          gap={0.5}
          alignItems="flex-start"
          width="100%"
          px={{ xs: 0, sm: 14 }}
          pt={2}
          pb={1}
        >
          <TitleTypography
            variant="title2"
            fontWeight="bold"
            color="greyscale.black"
          >
            {seeMoreContent}
          </TitleTypography>
          <Box component="ul" m={0} pl={2}>
            {learningPoints.map((point) => (
              <Box component="li" key={point}>
                <ContentTypography variant="body" color="greyscale.black">
                  {point}
                </ContentTypography>
              </Box>
            ))}
          </Box>
        </Box>
      )}

      <Box display="flex" justifyContent="center">
        <Button
          onClick={() => setOpen((prev) => !prev)}
          endIcon={
            <ChevronDown
              size={16}
              style={{
                transform: open ? 'rotate(180deg)' : undefined,
                transition: 'transform 0.2s',
              }}
            />
          }
          sx={{
            alignSelf: 'flex-start',
            color: 'primary.400',
            fontFamily: 'Lato, sans-serif',
            fontWeight: 'bold',
            fontSize: 12,
            textTransform: 'none',
            py: 0,
            px: 1,
            border: '2px solid transparent',
            '&:active, &:focus': {
              opacity: 1,
              border: (theme) => `2px solid ${theme.palette.primary.main}`,
            },
            minWidth: 0,
            '&:hover': { bgcolor: 'transparent', textDecoration: 'underline' },
          }}
        >
          {seeMoreLabel}
        </Button>
      </Box>
    </Box>
  );
};

export default LevelDetailRow;
