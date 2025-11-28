'use client';

import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
} from '@mui/material';
import {
  CompassIcon,
  ListTodoIcon,
  LogOutIcon,
  SettingsIcon,
  UserRoundSearchIcon,
} from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useCallback } from 'react';

import { TitleTypography } from '../Basic';
import Logo from '../Basic/Logo';

const drawerWidth = 180;

const SidebarLinks = [
  { textContentKey: 'dashboard', icon: <CompassIcon /> },
  { textContentKey: 'assessment', icon: <UserRoundSearchIcon /> },
  { textContentKey: 'todo', icon: <ListTodoIcon /> },
  { textContentKey: 'settings', icon: <SettingsIcon /> },
];

const Sidebar = () => {
  const activeLinkIndex = 0; // Placeholder for active link logic
  const activeLinkColor = 'greyscale.black';
  const inactiveLinkColor = 'greyscale.600';
  const t = useTranslations('ui.navigation');

  const getActiveColor = useCallback(
    (index: number) => {
      return index === activeLinkIndex ? activeLinkColor : inactiveLinkColor;
    },
    [activeLinkIndex],
  );

  return (
    <Drawer
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
          backgroundColor: (theme) => theme.palette.grey['50'],
          border: 0,
        },
      }}
      variant="permanent"
      anchor="left"
    >
      <Toolbar>
        <Box pt={4} pb={2} px={1}>
          <Logo />
        </Box>
      </Toolbar>
      <Box
        display={'flex'}
        flexDirection="column"
        justifyContent="space-between"
        height="100%"
      >
        <List sx={{ px: 2, py: 0 }}>
          {SidebarLinks.map((link, index) => (
            <ListItem key={link.textContentKey} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton sx={{ gap: 1, px: 1, borderRadius: 1 }}>
                <ListItemIcon
                  sx={{
                    minWidth: 'initial',
                    height: 22,
                    width: '22px',
                    color: getActiveColor(index),
                  }}
                >
                  {link.icon}
                </ListItemIcon>
                <ListItemText>
                  <TitleTypography
                    variant="body"
                    color={getActiveColor(index)}
                    fontWeight={activeLinkIndex === index ? 'bold' : 'normal'}
                  >
                    {t(link.textContentKey)}
                  </TitleTypography>
                </ListItemText>
              </ListItemButton>
            </ListItem>
          ))}
        </List>
        <Box display="flex" alignItems="center" px={2} pb={3} gap={1}>
          <ListItemButton sx={{ gap: 1, px: 1, borderRadius: 1 }}>
            <ListItemIcon
              sx={{
                minWidth: 'initial',
                height: 22,
                width: '22px',
                color: inactiveLinkColor,
              }}
            >
              <LogOutIcon />
            </ListItemIcon>
            <ListItemText>
              <TitleTypography variant="body" color={inactiveLinkColor}>
                {t('logout')}
              </TitleTypography>
            </ListItemText>
          </ListItemButton>
        </Box>
      </Box>
    </Drawer>
  );
};

export default Sidebar;
