import { Box } from '@mui/material';
import React from 'react';

import { TitleTypography } from '@/components/Basic';

import TaskListRow, { TaskListStatus } from './TaskListRow';

export interface TaskListEntry {
  title: string;
  status: TaskListStatus;
  href: string;
  current: boolean;
}

interface TableOfContentsProps {
  title: string;
  tasks: TaskListEntry[];
}

const TableOfContents: React.FC<TableOfContentsProps> = ({ title, tasks }) => {
  return (
    <Box
      bgcolor="white"
      border={1}
      display="flex"
      borderColor="greyscale.100"
      borderRadius={1}
      p={2}
      flexDirection="column"
      gap={2}
      component="nav"
      width={265}
      flexShrink={0}
      boxShadow="0 0 0.5px 0 rgba(23, 23, 23, 0.02), 0 4px 6px 0 rgba(23, 23, 23, 0.02)"
    >
      <TitleTypography variant="title2" fontWeight="bold" color="greyscale.900">
        {title}
      </TitleTypography>
      <Box display="flex" flexDirection="column" gap={0.5} width="100%">
        {tasks.map((task) => (
          <React.Fragment key={task.title}>
            {(task.status === TaskListStatus.Project ||
              task.status === TaskListStatus.InDevelopment) && (
              <Box display="flex" justifyContent="center" width="100%" py={1}>
                <Box
                  width="80%"
                  height="2px"
                  bgcolor="greyscale.300"
                  borderRadius={2}
                />
              </Box>
            )}
            <TaskListRow
              title={task.title}
              status={task.status}
              href={task.href}
              current={task.current}
            />
          </React.Fragment>
        ))}
      </Box>
    </Box>
  );
};

export default TableOfContents;
