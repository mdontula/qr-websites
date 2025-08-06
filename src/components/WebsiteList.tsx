import { 
  Container, 
  Typography, 
  Box, 
  Paper,
  Button,
  Avatar,
  TextField,
  InputAdornment
} from '@mui/material';
import { ContentCopy as CopyIcon, Search as SearchIcon } from '@mui/icons-material';
import type { Website, ViewMode, Category } from '../types';
import QRCode from 'qrcode';
import { useEffect, useState } from 'react';

interface WebsiteListProps {
  websites: Website[];
  viewMode: ViewMode;
  category: Category;
  onCopyLink: (message: string, severity?: 'success' | 'error') => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function WebsiteList({ websites, viewMode, category, onCopyLink, searchQuery, onSearchChange }: WebsiteListProps) {
  const [qrCodes, setQrCodes] = useState<Record<string, string>>({});

  useEffect(() => {
    const generateQRCodes = async () => {
      const qrCodePromises = websites.map(async (website) => {
        try {
          const qrCodeDataUrl = await QRCode.toDataURL(website.url, {
            width: 120,
            margin: 2,
            color: {
              dark: '#000000',
              light: '#FFFFFF'
            }
          });
          return { id: website.id, dataUrl: qrCodeDataUrl };
        } catch (error) {
          console.error(`Error generating QR code for ${website.title}:`, error);
          return { id: website.id, dataUrl: '' };
        }
      });

      const results = await Promise.all(qrCodePromises);
      const qrCodeMap = results.reduce((acc, { id, dataUrl }) => {
        acc[id] = dataUrl;
        return acc;
      }, {} as Record<string, string>);

      setQrCodes(qrCodeMap);
    };

    generateQRCodes();
  }, [websites]);

  const handleCopyLink = async (url: string, websiteTitle: string) => {
    try {
      await navigator.clipboard.writeText(url);
      onCopyLink(`Link to ${websiteTitle} copied to clipboard!`, 'success');
    } catch (error) {
      console.error('Failed to copy link:', error);
      onCopyLink('Failed to copy link to clipboard', 'error');
    }
  };

  const getCategoryColor = (category: Category) => {
    const colors = {
      learning: '#2196F3',
      tech: '#FF9800',
      finance: '#4CAF50',
      travel: '#9C27B0',
      food: '#F44336',
      sports: '#795548',
      games: '#607D8B'
    };
    return colors[category];
  };

  if (viewMode === 'grid') {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          mb: 4 
        }}>
          <Typography 
            variant="h3" 
            component="h2" 
            sx={{ 
              fontWeight: 'bold',
              color: 'text.primary',
              border: '2px solid #2196F3',
              borderRadius: 1,
              px: 2,
              py: 1
            }}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </Typography>
          
          <TextField
            placeholder="Search websites..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            size="small"
            sx={{
              minWidth: 250,
              '& .MuiOutlinedInput-root': {
                borderRadius: 2,
                backgroundColor: 'background.paper',
                '&:hover': {
                  backgroundColor: 'action.hover',
                },
              },
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: 'text.secondary' }} />
                </InputAdornment>
              ),
            }}
          />
        </Box>
        
        <Box sx={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: 3
        }}>
          {websites.map((website) => (
            <Paper 
              key={website.id}
              elevation={2}
              sx={{ 
                p: 3, 
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                transition: 'transform 0.2s, box-shadow 0.2s',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: 4
                }
              }}
            >
              <Avatar 
                sx={{ 
                  width: 56, 
                  height: 56, 
                  mb: 2,
                  bgcolor: getCategoryColor(website.category)
                }}
              >
                {website.title.charAt(0)}
              </Avatar>
              
              <Typography 
                variant="h6" 
                component="h3" 
                sx={{ 
                  fontWeight: 'bold',
                  mb: 1,
                  color: 'text.primary'
                }}
              >
                {website.title}
              </Typography>
              
              <Typography 
                variant="body2" 
                sx={{ 
                  mb: 2,
                  color: 'text.secondary',
                  flexGrow: 1
                }}
              >
                {website.description}
              </Typography>

              {qrCodes[website.id] && (
                <Box sx={{ mb: 2 }}>
                  <img 
                    src={qrCodes[website.id]} 
                    alt={`QR Code for ${website.title}`}
                    style={{ width: 120, height: 120 }}
                  />
                </Box>
              )}

                <Button
                  variant="outlined"
                  startIcon={<CopyIcon />}
                  onClick={() => handleCopyLink(website.url, website.title)}
                  sx={{ 
                    width: '100%',
                    textTransform: 'none'
                  }}
                >
                  Copy Link
                </Button>
            </Paper>
          ))}
        </Box>
      </Container>
    );
  }

  // List view
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        mb: 4 
      }}>
        <Typography 
          variant="h3" 
          component="h2" 
          sx={{ 
            fontWeight: 'bold',
            color: 'text.primary',
            px: 2,
            py: 1
          }}
        >
          {category.charAt(0).toUpperCase() + category.slice(1)}
        </Typography>
        
        <TextField
          placeholder="Search websites..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          size="small"
          sx={{
            minWidth: 250,
            '& .MuiOutlinedInput-root': {
              borderRadius: 2,
              backgroundColor: 'background.paper',
              '&:hover': {
                backgroundColor: 'action.hover',
              },
            },
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: 'text.secondary' }} />
              </InputAdornment>
            ),
          }}
        />
      </Box>
      
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {websites.map((website) => (
          <Paper 
            key={website.id}
            elevation={1}
            sx={{ 
              p: 3,
              display: 'flex',
              alignItems: 'center',
              gap: 3,
              transition: 'transform 0.2s, box-shadow 0.2s',
              '&:hover': {
                transform: 'translateY(-1px)',
                boxShadow: 2
              }
            }}
          >
            <Avatar 
              sx={{ 
                width: 48, 
                height: 48,
                bgcolor: getCategoryColor(website.category)
              }}
            >
              {website.title.charAt(0)}
            </Avatar>

            <Box sx={{ flexGrow: 1 }}>
              <Typography 
                variant="h6" 
                component="h3" 
                sx={{ 
                  fontWeight: 'bold',
                  mb: 0.5,
                  color: 'text.primary'
                }}
              >
                {website.title}
              </Typography>
              <Typography 
                variant="body2" 
                sx={{ color: 'text.secondary' }}
              >
                {website.description}
              </Typography>
            </Box>

            {qrCodes[website.id] && (
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
                <img 
                  src={qrCodes[website.id]} 
                  alt={`QR Code for ${website.title}`}
                  style={{ width: 80, height: 80 }}
                />
                <Button
                  variant="outlined"
                  size="small"
                  startIcon={<CopyIcon />}
                  onClick={() => handleCopyLink(website.url, website.title)}
                  sx={{ 
                    textTransform: 'none',
                    fontSize: '0.75rem'
                  }}
                >
                  Copy Link
                </Button>
              </Box>
            )}
          </Paper>
        ))}
      </Box>
    </Container>
  );
} 