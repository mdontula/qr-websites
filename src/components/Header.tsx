import { 
  AppBar, 
  Toolbar, 
  Tabs, 
  Tab, 
  Box, 
  IconButton, 
  Stack
} from '@mui/material';
import { 
  ViewList as ViewListIcon, 
  ViewModule as ViewModuleIcon
} from '@mui/icons-material';
import type { Category, CategoryData, ViewMode } from '../types';

interface HeaderProps {
  selectedCategory: Category;
  onCategoryChange: (category: Category) => void;
  categories: CategoryData[];
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
}

export default function Header({
  selectedCategory,
  onCategoryChange,
  categories,
  viewMode,
  onViewModeChange
}: HeaderProps) {
  return (
    <AppBar 
      position="static" 
      elevation={0}
      sx={{ 
        backgroundColor: 'background.paper',
        borderBottom: 1,
        borderColor: 'divider'
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
          <img 
            src="/QRLinks-Modified.png" 
            alt="QR Links Logo" 
            style={{ 
              height: '60px', 
              width: 'auto',
            }}
          />
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
          <Tabs 
            value={selectedCategory} 
            onChange={(_, newValue) => onCategoryChange(newValue)}
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              '& .MuiTab-root': {
                minWidth: 'auto',
                px: 2,
                py: 1,
                borderRadius: 2,
                mx: 0.5,
                textTransform: 'none',
                fontWeight: 500,
                '&.Mui-selected': {
                  backgroundColor: 'primary.main',
                  color: 'white',
                  '&:hover': {
                    backgroundColor: 'primary.dark',
                  }
                }
              }
            }}
          >
            {categories.map((category) => (
              <Tab 
                key={category.id} 
                value={category.id} 
                label={category.name}
              />
            ))}
          </Tabs>

          <Stack direction="row" spacing={1}>
            <IconButton
              onClick={() => onViewModeChange('list')}
              color={viewMode === 'list' ? 'primary' : 'default'}
              size="small"
            >
              <ViewListIcon />
            </IconButton>
            <IconButton
              onClick={() => onViewModeChange('grid')}
              color={viewMode === 'grid' ? 'primary' : 'default'}
              size="small"
            >
              <ViewModuleIcon />
            </IconButton>
          </Stack>
        </Box>

        {/* <Box sx={{ position: 'absolute', bottom: 8, left: 16 }}> */}
          {/* <Typography variant="body2" sx={{ mb: 1, color: 'text.secondary' }}>
            Mode
          </Typography> */}
          {/* <IconButton
            onClick={() => onDarkModeChange(!darkMode)}
            color="inherit"
            size="small"
          >
            {darkMode ? <LightModeIcon /> : <DarkModeIcon />}
          </IconButton>
        </Box> */}
      </Toolbar>
    </AppBar>
  );
} 