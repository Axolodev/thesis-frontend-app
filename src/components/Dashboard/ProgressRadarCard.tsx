'use client';

import { Box, useTheme } from '@mui/material';
import { useTranslations } from 'next-intl';
import React from 'react';
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from 'recharts';

import { TitleTypography } from '../Basic';
import CardLayout from '../Shared/CardLayout';

export interface RadarDataPoint {
  category: string;
  value: number;
  fullMark: number;
}

interface ProgressRadarCardProps {
  data?: RadarDataPoint[];
}

const ProgressRadarCard: React.FC<ProgressRadarCardProps> = ({ data }) => {
  const t = useTranslations('dashboard.progressRadar');
  const t_phases = useTranslations('phases');
  const theme = useTheme();

  // Default data matching the Figma design
  const defaultData: RadarDataPoint[] = [
    {
      category: t_phases('planning.title'),
      value: 85,
      fullMark: 100,
    },
    {
      category: t_phases('execution.title'),
      value: 70,
      fullMark: 100,
    },
    {
      category: t_phases('billing.title'),
      value: 45,
      fullMark: 100,
    },
    {
      category: t_phases('aftercare.title'),
      value: 30,
      fullMark: 100,
    },
    {
      category: t_phases('controlling.title'),
      value: 55,
      fullMark: 100,
    },
    {
      category: t_phases('information.title'),
      value: 80,
      fullMark: 100,
    },
  ];

  const chartData = data || defaultData;

  return (
    <CardLayout>
      <TitleTypography
        variant="h6"
        fontWeight="bold"
        fontSize={20}
        color="greyscale.800"
      >
        {t('title')}
      </TitleTypography>

      <Box
        position="relative"
        width="100%"
        height={400}
        display="flex"
        alignItems="center"
        justifyContent="center"
      >
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="70%" data={chartData}>
            <PolarGrid
              stroke={theme.palette.grey[200]}
              strokeWidth={1}
              gridType="polygon"
              strokeDasharray={'3 3'}
            />
            <PolarAngleAxis
              dataKey="category"
              tick={{
                fill: theme.palette.grey[500],
                fontSize: 12,
                fontFamily: 'Lato, sans-serif',
              }}
              tickLine={false}
            />
            <PolarRadiusAxis
              angle={90}
              domain={[0, 100]}
              tick={false}
              axisLine={false}
              strokeDasharray="3 3"
            />
            <Radar
              name="Progress"
              dataKey="value"
              stroke={theme.palette.primary.main}
              fill={theme.palette.grey[200]}
              fillOpacity={0.5}
              strokeWidth={2}
              animationDuration={0}
            />
          </RadarChart>
        </ResponsiveContainer>
      </Box>
    </CardLayout>
  );
};

export default ProgressRadarCard;
