import { Box } from '@mui/material';
import React from 'react';

import AIInsightsCard from '@/components/Assessment/AIInsightsCard';
import ActivityCard from '@/components/Assessment/ActivityCard';
import ContinueAssessmentCard from '@/components/Assessment/ContinueAssessmentCard';
import Tracker from '@/components/Assessment/Tracker';

const AssessmentPage: React.FC = () => {
  return (
    <Box
      display="grid"
      padding={5}
      sx={{
        gridTemplateAreas: {
          xs: `
            "tracker"
            "continue"
            "ai"
            "activity"
          `,
          lg: `
            "tracker tracker"
            "continue ai"
            "activity activity"
          `,
        },
        gap: 4,
      }}
    >
      <Box gridArea="tracker">
        <Tracker />
      </Box>

      <Box gridArea="continue">
        <ContinueAssessmentCard />
      </Box>
      <Box gridArea="ai">
        <AIInsightsCard />
      </Box>

      <Box gridArea="activity">
        <ActivityCard />
      </Box>
    </Box>
  );
};

export default AssessmentPage;
