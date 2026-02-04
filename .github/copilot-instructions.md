# Copilot Instructions for Patch-Frontend

This document provides guidelines for AI coding agents working on this Next.js frontend application.

## Project Overview

Patch-Frontend is a Next.js 15 application with:

- **Framework**: Next.js 15.5.2 with App Router
- **UI Library**: Material UI (MUI) 7.3.3
- **Internationalization**: next-intl 4.3.7 with Tolgee backend
- **API Client**: openapi-fetch + openapi-react-query with generated TypeScript types
- **Charting**: Recharts 3.6.0
- **Testing**: Jest + React Testing Library
- **Component Development**: Storybook 9.1.5

## Directory Structure

```
src/
├── api/           # API client and schemas
│   ├── client.ts  # OpenAPI client ($api export)
│   └── schemas/   # Auto-generated TypeScript types
├── app/           # Next.js App Router pages
│   ├── (auth)/    # Authentication routes (login)
│   ├── (dashboard)/ # Main app routes
│   ├── (test)/    # Development/testing routes
│   └── onboarding/ # Onboarding flow
├── components/    # React components by feature
│   ├── Assessment/
│   ├── Basic/     # Foundational typography/UI elements
│   ├── Dashboard/
│   ├── Home/
│   ├── Input/
│   ├── Navigation/
│   ├── Onboarding/
│   ├── Pagination/
│   ├── Providers/
│   ├── Settings/
│   └── Shared/    # Cross-cutting components (CardLayout)
├── i18n/          # Internationalization config
│   └── content/   # Translation JSON files (en.json, de.json)
├── lib/           # Utilities and hooks
└── theme.ts       # MUI theme configuration
```

## Key Patterns

### Typography Components

Always use the custom typography components from `@/components/Basic`:

```tsx
import { ContentTypography, TitleTypography } from '@/components/Basic';

// TitleTypography - Uses Lato font, for headings and titles
<TitleTypography variant="h1">Main Heading</TitleTypography>
<TitleTypography variant="h6" fontWeight="bold">Card Title</TitleTypography>

// ContentTypography - Uses Inter font, for body text and labels
<ContentTypography variant="body">Regular body text</ContentTypography>
<ContentTypography variant="title2" color="greyscale.600">Subtitle</ContentTypography>
```

Custom typography variants available:

- `title1`, `title2` - Title sizes
- `body` - Body text

### Theme & Colors

The theme (`src/theme.ts`) defines custom palettes with numbered shades:

```tsx
// Available color palettes with shades: 50, 100, 200, ..., 900, 950
// Plus: main, light, dark, contrastText

// Primary colors
bgcolor="primary.50"       // Lightest
color="primary.500"        // Main shade
bgcolor="primary.main"     // Same as primary.500

// Greyscale
bgcolor="greyscale.50"     // Almost white (used for backgrounds)
color="greyscale.600"      // Muted text
color="greyscale.900"      // Near black

// Status colors
color="error.main"
color="success.main"

// Neutral (for buttons and UI elements)
<Button color="neutral">Neutral Button</Button>
```

### Card Layout

Use `CardLayout` from `@/components/Shared` for consistent card styling:

```tsx
import CardLayout from '@/components/Shared/CardLayout';

<CardLayout>
  <Box display="flex" flexDirection="column" gap={2}>
    {/* Card content */}
  </Box>
</CardLayout>;
```

### Internationalization (i18n)

Use `next-intl` for translations:

```tsx
import { useTranslations } from 'next-intl';

const MyComponent = () => {
  const t = useTranslations('dashboard'); // Namespace from en.json

  return <TitleTypography>{t('currentLevel.title')}</TitleTypography>;
};
```

Translation files are in `src/i18n/content/`:

- `en.json` - English (development default)
- `de.json` - German (production default)

Translation keys use nested structure:

```json
{
  "dashboard": {
    "currentLevel": {
      "title": "Current Level",
      "subtitle": "Progress to next level"
    }
  }
}
```

### API Client

Use the typed API client from `@/api/client`:

```tsx
import { $api } from '@/api/client';

// Using openapi-react-query hooks
const { data, isLoading } = $api.useQuery('get', '/api/endpoint');
const mutation = $api.useMutation('post', '/api/endpoint');
```

Types are auto-generated from OpenAPI schema. Regenerate with:

```bash
npm run generate:api-schema
```

### Component File Structure

Each component typically includes:

- `ComponentName.tsx` - Main component
- `ComponentName.stories.tsx` - Storybook stories
- `index.ts` - Export (for folders with multiple files)

### Storybook Stories

Follow this pattern for stories:

```tsx
import { Meta, StoryObj } from '@storybook/nextjs-vite';

import ComponentName from './ComponentName';

const meta = {
  title: 'Pages/Section/ComponentName', // Hierarchical title
  component: ComponentName,
  decorators: [
    (Story) => (
      <div style={{ margin: '2rem' }}>
        <Story />
      </div>
    ),
  ],
  tags: ['autodocs'],
} satisfies Meta<typeof ComponentName>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    // Component props
  },
};
```

### Import Aliases

Use the `@/` alias for src imports:

```tsx
import { $api } from '@/api/client';
import { ContentTypography } from '@/components/Basic';
import CardLayout from '@/components/Shared/CardLayout';
import { isDevelopment } from '@/lib';
```

### Layout Patterns

Dashboard pages use a layout with Sidebar and Navbar:

```tsx
// src/app/(dashboard)/layout.tsx
<Box display="flex" width="100%">
  <Sidebar />
  <Box
    display="flex"
    flexDirection="column"
    width="100%"
    bgcolor="greyscale.50"
  >
    <FullNavbar />
    {children}
  </Box>
</Box>
```

### Icon Usage

Use Lucide React for icons:

```tsx
import { Calendar, ChevronRight, Star } from 'lucide-react';

<Icon size={24} fill="currentColor" stroke="1px" />;
```

### Testing

Tests use Jest with React Testing Library:

```tsx
import { render, screen } from '@testing-library/react';

import setupTests from '@/lib/testing/setup';

describe('ComponentName', () => {
  it('should render', () => {
    const { user } = setupTests(<ComponentName />);
    // Test assertions
  });
});
```

Mock for `next-intl` is available in `__mocks__/next-intl/index.ts`.

## Common Commands

```bash
# Development
npm run dev              # Start dev server

# Storybook
npm run storybook        # Start Storybook at localhost:6006

# Translations
npm run get-translations # Fetch translations from Tolgee

# API Types
npm run generate:api-schema # Regenerate OpenAPI types

# Testing
npm run test             # Run Jest tests
npm run test:coverage    # Run tests with coverage

# Build
npm run build            # Production build
npm run lint             # ESLint
```

## Best Practices

1. **Always use typography components** - Never use raw `<Typography>` from MUI
2. **Use CardLayout for cards** - Ensures consistent styling
3. **Add translations for all text** - Both en.json and de.json
4. **Create Storybook stories** - For visual testing and documentation
5. **Use theme colors** - Reference palette colors (e.g., `primary.500`, `greyscale.600`)
6. **Type props with interfaces** - Define clear component interfaces
7. **Use 'use client' directive** - Add to components using hooks or browser APIs
8. **Follow existing patterns** - Look at similar components for reference
