'use client';

import { Box } from '@mui/material';
import {
  Check,
  Construction,
  Lightbulb,
  ListTodo,
  LockKeyhole,
} from 'lucide-react';
import Link from 'next/link';

import { ContentTypography } from '@/components/Basic';

export enum TaskListStatus {
  Completed = 'completed',
  Incomplete = 'incomplete',
  Summary = 'summary',
  Project = 'project',
  Locked = 'locked',
  InDevelopment = 'inDevelopment',
}

export interface TaskListRowProps {
  title: string;
  status: TaskListStatus;
  href: string;
  current: boolean;
}

const STATIC_ICON: Record<TaskListStatus, React.FC<{ size: number }>> = {
  summary: Lightbulb,
  project: ListTodo,
  locked: LockKeyhole,
  inDevelopment: Construction,
  incomplete: (props: { size: number }) => (
    <Box
      width={props.size}
      height={props.size}
      display="flex"
      alignItems="center"
      justifyContent="center"
      borderRadius={props.size}
      borderColor={'grayscale.500'}
      border="1px solid"
    />
  ),
  completed: (props: { size: number }) => (
    <Box
      width={props.size}
      height={props.size}
      bgcolor={'success.100'}
      display="flex"
      alignItems="center"
      justifyContent="center"
      borderRadius={props.size}
    >
      <Check size={props.size - 10} strokeWidth={'4px'} />
    </Box>
  ),
};

const TaskListRow: React.FC<TaskListRowProps> = ({
  title,
  status,
  href = '#',
  current,
}) => {
  const isCompleted = status === TaskListStatus.Completed;
  const isClickable =
    status !== TaskListStatus.Locked && status !== TaskListStatus.InDevelopment;

  const Icon = STATIC_ICON[status];

  const row = (
    <Box
      display="flex"
      gap={1.5}
      alignItems="center"
      py={1}
      px={1}
      minHeight={44}
      boxSizing="border-box"
      borderRadius={2}
      sx={{
        color: 'greyscale.800',
        ...(current
          ? {
              fontWeight: 'bold',
              color: 'primary.700',
            }
          : {}),
        ...(isCompleted
          ? {
              color: 'success.800',
            }
          : {}),
        ...(!isClickable
          ? {
              opacity: 0.6,
              cursor: 'not-allowed',
            }
          : {}),
      }}
    >
      <Box width={22} height={22}>
        <Icon size={22} />
      </Box>
      <ContentTypography variant="body">{title}</ContentTypography>
    </Box>
  );

  if (isClickable) {
    return (
      <Box
        sx={{
          borderRadius: 1,
          transition: 'background-color 0.2s ease-in-out',
          '&:hover': {
            backgroundColor: 'greyscale.100',
          },
        }}
      >
        <Link href={href!} style={{ width: '100%', color: 'currentcolor' }}>
          {row}
        </Link>
      </Box>
    );
  }

  return row;
};

export default TaskListRow;
