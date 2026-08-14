'use client';

import {
  Box,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
} from '@mui/material';
import {
  CompassIcon,
  LogOutIcon,
  MonitorSmartphoneIcon,
  SettingsIcon,
  UserRoundSearchIcon,
  XIcon,
} from 'lucide-react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRouter } from 'next/navigation';
import { useCallback } from 'react';

import { TitleTypography } from '../Basic';
import Logo from '../Basic/Logo';

const drawerWidth = 180;
const activeLinkColor = 'greyscale.800';
const inactiveLinkColor = 'greyscale.600';

const sidebarLinks = [
  /* { textContentKey: 'dashboard', Icon: CompassIcon, path: '/dashboard' }, */
  {
    textContentKey: 'digitalisation',
    Icon: MonitorSmartphoneIcon,
    path: '/digitalisation',
  },
  /*   {
    textContentKey: 'assessment',
    Icon: UserRoundSearchIcon,
    path: '/assessment',
  }, */
  { textContentKey: 'settings', Icon: SettingsIcon, path: '/settings' },
];

interface SidebarProps {
  /** Whether the mobile (temporary) drawer is open. Ignored on desktop. */
  mobileOpen?: boolean;
  /** Called when the mobile drawer should close (backdrop click, Esc, link tap, close button). */
  onCloseMobile?: () => void;
}

const Sidebar = ({ mobileOpen = false, onCloseMobile }: SidebarProps) => {
  const currentPath = usePathname();
  const activeLinkIndex = sidebarLinks.findIndex(
    (link) => currentPath === link.path,
  );
  const t = useTranslations('ui.navigation');
  const router = useRouter();

  const getLinkColor = useCallback(
    (index: number) => {
      return index === activeLinkIndex ? activeLinkColor : inactiveLinkColor;
    },
    [activeLinkIndex],
  );

  const sidebarContent = (
    <>
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Box pt={4} pb={2} px={1}>
          <Logo />
        </Box>
        <IconButton
          aria-label={t('closeMenu')}
          onClick={onCloseMobile}
          sx={{ display: { xs: 'inline-flex', md: 'none' }, mt: 1 }}
        >
          <XIcon size={20} />
        </IconButton>
      </Toolbar>
      <Box
        display={'flex'}
        flexDirection="column"
        justifyContent="space-between"
        height="100%"
      >
        <List sx={{ px: 2, py: 0 }}>
          {sidebarLinks.map((link, index) => (
            <ListItem key={link.textContentKey} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                LinkComponent={Link}
                href={link.path}
                onClick={onCloseMobile}
                sx={{
                  gap: 1,
                  px: 1,
                  borderRadius: 1,
                  bgcolor:
                    activeLinkIndex === index ? 'greyscale.100' : 'transparent',
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 'initial',
                    height: 22,
                    width: '22px',
                    color: getLinkColor(index),
                  }}
                >
                  <link.Icon strokeWidth={1.25} />
                </ListItemIcon>
                <ListItemText>
                  <TitleTypography
                    variant="body"
                    color={getLinkColor(index)}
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
          <ListItemButton
            sx={{ gap: 1, px: 1, borderRadius: 1 }}
            onClick={() => {
              onCloseMobile?.();
              router.push('/');
            }}
          >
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
    </>
  );

  return (
    <Box
      component="nav"
      sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}
    >
      {/* Mobile: temporary drawer that floats over content and closes on backdrop/Esc/link tap */}
      <Drawer
        variant="temporary"
        anchor="left"
        open={mobileOpen}
        onClose={onCloseMobile}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
            backgroundColor: 'white',
          },
        }}
      >
        {sidebarContent}
      </Drawer>
      {/* Desktop: permanent, always-visible drawer */}
      <Drawer
        sx={{
          display: { xs: 'none', md: 'block' },
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
            backgroundColor: 'white',
            border: 1,
            borderColor: 'greyscale.100',
          },
        }}
        variant="permanent"
        anchor="left"
      >
        {sidebarContent}
      </Drawer>
    </Box>
  );
};

export default Sidebar;
