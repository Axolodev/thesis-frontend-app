import { Breadcrumbs } from '@mui/material';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

import { TitleTypography } from '@/components/Basic';

export interface PathBreadcrumbItem {
  label: string;
  href?: string;
}

interface PathBreadcrumbProps {
  items: PathBreadcrumbItem[];
}

const PathBreadcrumb: React.FC<PathBreadcrumbProps> = ({ items }) => {
  return (
    <Breadcrumbs separator={<ChevronRight size={16} color="#9E9E9E" />}>
      {items.map((item, index) => {
        const isCurrent = index === items.length - 1;

        if (isCurrent || !item.href) {
          return (
            <TitleTypography
              key={item.label}
              variant="body"
              color={isCurrent ? 'primary.800' : 'greyscale.800'}
            >
              {item.label}
            </TitleTypography>
          );
        }

        return (
          <Link
            key={item.label}
            href={item.href}
            style={{ textDecoration: 'underline' }}
          >
            <TitleTypography variant="body" color="greyscale.800">
              {item.label}
            </TitleTypography>
          </Link>
        );
      })}
    </Breadcrumbs>
  );
};

export default PathBreadcrumb;
