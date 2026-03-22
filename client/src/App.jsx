import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { 
  Box, Container, Paper, TextField, IconButton, Typography, 
  Avatar, List, ListItem, CircularProgress, Divider, Fade, useMediaQuery, useTheme
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import PersonIcon from '@mui/icons-material/Person';
import AssignmentIcon from '@mui/icons-material/Assignment';
import { keyframes } from '@emotion/react';

// אנימציות מעוצבות
const slideInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const slideInDown = keyframes`
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const pulseGlow = keyframes`
  0%, 100% {
    box-shadow: 0 0 20px rgba(100, 200, 255, 0.3);
  }
  50% {
    box-shadow: 0 0 40px rgba(100, 200, 255, 0.6);
  }
`;

const shimmer = keyframes`
  0% {
    background-position: -1000px 0;
  }
  100% {
    background-position: 1000px 0;
  }
`;

const float = keyframes`
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-8px);
  }
`;

const orbitLeft = keyframes`
  0% {
    transform: rotate(0deg) translateX(-200px) rotate(0deg) scale(1);
    opacity: 0.2;
    filter: blur(1px);
  }
  25% {
    opacity: 0.5;
    filter: blur(0px);
  }
  50% {
    opacity: 0.8;
    transform: rotate(180deg) translateX(-200px) rotate(-180deg) scale(1.2);
    filter: blur(0px) drop-shadow(0 0 20px rgba(0, 212, 255, 0.6));
  }
  75% {
    opacity: 0.5;
    filter: blur(0px);
  }
  100% {
    transform: rotate(360deg) translateX(-200px) rotate(-360deg) scale(1);
    opacity: 0.2;
    filter: blur(1px);
  }
`;

const orbitRight = keyframes`
  0% {
    transform: rotate(180deg) translateX(-200px) rotate(-180deg) scale(1);
    opacity: 0.2;
    filter: blur(1px);
  }
  25% {
    opacity: 0.5;
    filter: blur(0px);
  }
  50% {
    opacity: 0.8;
    transform: rotate(360deg) translateX(-200px) rotate(-360deg) scale(1.2);
    filter: blur(0px) drop-shadow(0 0 25px rgba(255, 0, 110, 0.5));
  }
  75% {
    opacity: 0.5;
    filter: blur(0px);
  }
  100% {
    transform: rotate(540deg) translateX(-200px) rotate(-540deg) scale(1);
    opacity: 0.2;
    filter: blur(1px);
  }
`;

const blobPulse = keyframes`
  0%, 100% {
    transform: scale(1) translate(0, 0);
    opacity: 0.3;
  }
  25% {
    transform: scale(1.1) translate(10px, -10px);
    opacity: 0.4;
  }
  50% {
    transform: scale(1.2) translate(0, 20px);
    opacity: 0.6;
  }
  75% {
    transform: scale(1.1) translate(-10px, -10px);
    opacity: 0.4;
  }
`;

const glowWave = keyframes`
  0% {
    box-shadow: 0 0 10px rgba(0, 212, 255, 0.2), 0 0 20px rgba(0, 212, 255, 0.1);
  }
  50% {
    box-shadow: 0 0 30px rgba(0, 212, 255, 0.6), 0 0 60px rgba(0, 212, 255, 0.3), inset 0 0 20px rgba(0, 212, 255, 0.1);
  }
  100% {
    box-shadow: 0 0 10px rgba(0, 212, 255, 0.2), 0 0 20px rgba(0, 212, 255, 0.1);
  }
`;

const rotateBorder = keyframes`
  0% {
    border-image: linear-gradient(90deg, #00D4FF, #0099CC, #FF006E, #00D4FF) 1;
  }
  50% {
    border-image: linear-gradient(270deg, #FF006E, #00D4FF, #0099CC, #FF006E) 1;
  }
  100% {
    border-image: linear-gradient(90deg, #00D4FF, #0099CC, #FF006E, #00D4FF) 1;
  }
`;

// הגדרת פלטת צבעים כהה ומרשימה
const colors = {
  background: 'linear-gradient(135deg, #0F0F1E 0%, #1A1A2E 50%, #16213E 100%)',
  surface: 'rgba(20, 20, 40, 0.9)',
  surfaceLight: 'rgba(30, 30, 60, 0.95)',
  assistantBubble: 'linear-gradient(135deg, #1E3A5F 0%, #2A4A7C 100%)',
  userBubble: 'linear-gradient(135deg, #00D4FF 0%, #0099CC 100%)',
  primary: '#00D4FF',
  primaryDark: '#0099CC',
  accent: '#FF006E',
  text: '#E0E0E0',
  textSecondary: '#A0A0A0',
  border: 'rgba(0, 212, 255, 0.1)'
};

function App() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'שלום! 👋 אני עוזר המשימות האישי שלך. איך אוכל לעזור לך להתארגן היום?' }
  ]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.down('md'));

  // גלילה אוטומטית לסוף הצ'אט
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const response = await axios.post('http://127.0.0.1:8000/chat', { message: input });
      setMessages(prev => [...prev, { role: 'assistant', content: response.data.response }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'מצטער, חלה שגיאה בחיבור לשרת.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ 
      minHeight: '100vh', 
      background: colors.background,
      display: 'flex', 
      flexDirection: 'column',
      overflow: 'hidden',
      position: 'relative',
      width: '100%'
    }} dir="rtl">
      {/* Animated Background Elements */}
      <Box sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}>
        {/* Left side floating orbs */}
        <Box sx={{
          position: 'absolute',
          width: '400px',
          height: '400px',
          left: '-200px',
          top: '50%',
          transform: 'translateY(-50%)',
          '&::before': {
            content: '""',
            position: 'absolute',
            width: '150px',
            height: '150px',
            background: 'radial-gradient(circle, rgba(0, 212, 255, 0.4) 0%, rgba(0, 212, 255, 0.1) 50%, transparent 70%)',
            borderRadius: '50%',
            animation: `${orbitLeft} 20s linear infinite`,
            left: 0,
            top: 0,
            filter: 'blur(2px)'
          },
          '&::after': {
            content: '""',
            position: 'absolute',
            width: '100px',
            height: '100px',
            background: 'radial-gradient(circle, rgba(0, 212, 255, 0.3) 0%, transparent 70%)',
            borderRadius: '50%',
            animation: `${orbitLeft} 25s linear infinite 2s reverse`,
            left: '50px',
            top: '80px',
            filter: 'blur(1px)'
          }
        }} />

        {/* Right side floating orbs */}
        <Box sx={{
          position: 'absolute',
          width: '400px',
          height: '400px',
          right: '-200px',
          top: '50%',
          transform: 'translateY(-50%)',
          '&::before': {
            content: '""',
            position: 'absolute',
            width: '150px',
            height: '150px',
            background: 'radial-gradient(circle, rgba(255, 0, 110, 0.3) 0%, rgba(255, 0, 110, 0.1) 50%, transparent 70%)',
            borderRadius: '50%',
            animation: `${orbitRight} 20s linear infinite`,
            right: 0,
            top: 0,
            filter: 'blur(2px)'
          },
          '&::after': {
            content: '""',
            position: 'absolute',
            width: '120px',
            height: '120px',
            background: 'radial-gradient(circle, rgba(0, 212, 255, 0.25) 0%, transparent 70%)',
            borderRadius: '50%',
            animation: `${orbitRight} 28s linear infinite 3s reverse`,
            right: '40px',
            top: '100px',
            filter: 'blur(1px)'
          }
        }} />

        {/* Center animated glow effect */}
        <Box sx={{
          position: 'absolute',
          width: '800px',
          height: '800px',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle, rgba(0, 212, 255, 0.08) 0%, transparent 70%)',
          borderRadius: '50%',
          animation: `${blobPulse} 12s ease-in-out infinite`,
          filter: 'blur(40px)'
        }} />

        {/* Additional accent glow on right */}
        <Box sx={{
          position: 'absolute',
          width: '600px',
          height: '600px',
          right: '-300px',
          bottom: '-300px',
          background: 'radial-gradient(circle, rgba(255, 0, 110, 0.05) 0%, transparent 70%)',
          borderRadius: '50%',
          animation: `${float} 15s ease-in-out infinite`,
          filter: 'blur(50px)'
        }} />
      </Box>

      {/* Main Content Container */}
      <Box sx={{
        position: 'relative',
        zIndex: 1,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flex: 1,
        width: '100%',
        py: { xs: 1, sm: 2, md: 4 },
        px: { xs: 1, sm: 2 }
      }}>
        <Container 
          maxWidth="sm" 
          sx={{ 
            maxWidth: { xs: '100%', sm: '600px', md: '700px' },
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            gap: { xs: 1, sm: 1.5, md: 2 }
          }}
        >
        {/* Header המרשים */}
        <Paper 
          elevation={0} 
          sx={{ 
            p: { xs: 2, sm: 2.5, md: 3 },
            mb: { xs: 1, sm: 1.5, md: 2 },
            borderRadius: { xs: '16px', sm: '20px' },
            display: 'flex', 
            alignItems: 'center', 
            gap: { xs: 1.5, sm: 2 },
            background: `linear-gradient(135deg, #00D4FF 0%, #0099CC 100%)`,
            color: 'white',
            animation: `${slideInDown} 0.6s ease-out`,
            backdropFilter: 'blur(10px)',
            border: `2px solid rgba(0, 212, 255, 0.5)`,
            boxShadow: `0 20px 60px rgba(0, 212, 255, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.3)`,
            transition: 'all 0.3s ease',
            width: '100%',
            position: 'relative',
            overflow: 'hidden',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: '-100%',
              width: '100%',
              height: '100%',
              background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent)',
              animation: `${shimmer} 3s infinite`,
              pointerEvents: 'none'
            },
            '&:hover': {
              boxShadow: `0 30px 80px rgba(0, 212, 255, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.3)`,
              transform: 'translateY(-2px)',
              borderColor: 'rgba(0, 212, 255, 0.8)'
            }
          }}
        >
          <Box 
            sx={{
              animation: `${float} 3s ease-in-out infinite`,
              display: 'flex',
              position: 'relative',
              zIndex: 1
            }}
          >
            <AssignmentIcon 
              fontSize={isMobile ? "medium" : "large"} 
              sx={{ 
                filter: 'drop-shadow(0 0 8px rgba(255, 255, 255, 0.4))',
                animation: `${pulseGlow} 2s ease-in-out infinite`,
                textShadow: '0 0 10px rgba(255, 255, 255, 0.3)'
              }} 
            />
          </Box>
          <Box>
            <Typography 
              variant={isMobile ? "h6" : "h5"} 
              fontWeight="bold"
              sx={{
                letterSpacing: '1px',
                textShadow: '0 2px 10px rgba(0, 0, 0, 0.3)',
                position: 'relative',
                zIndex: 1
              }}
            >
              SmartTask AI ✨
            </Typography>
            <Typography 
              variant="caption" 
              sx={{ 
                opacity: 0.95,
                fontSize: { xs: '0.7rem', sm: '0.85rem' },
                position: 'relative',
                zIndex: 1
              }}
            >
              העוזר החכם שלך לניהול משימות
            </Typography>
          </Box>
        </Paper>

          {/* Chat Window */}
        <Paper 
          elevation={0} 
          sx={{ 
            flex: 1,
            height: { xs: 'calc(100vh - 180px)', sm: 'calc(100vh - 200px)', md: 'calc(100vh - 220px)' },
            borderRadius: { xs: '16px', sm: '20px' },
            display: 'flex', 
            flexDirection: 'column',
            overflow: 'hidden', 
            bgcolor: colors.surface,
            border: `2px solid ${colors.border}`,
            backdropFilter: 'blur(10px)',
            boxShadow: `0 25px 50px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(0, 212, 255, 0.15)`,
            animation: `${slideInUp} 0.6s ease-out 0.1s backwards`,
            animation: `${glowWave} 3s ease-in-out infinite, ${slideInUp} 0.6s ease-out 0.1s backwards`,
            width: '100%',
            minHeight: 0,
            position: 'relative'
          }}
        >
          <List sx={{ 
            flexGrow: 1, 
            overflowY: 'auto', 
            p: { xs: 1.5, sm: 2 }, 
            display: 'flex', 
            flexDirection: 'column', 
            gap: { xs: 1, sm: 1.5 },
            '&::-webkit-scrollbar': {
              width: '8px'
            },
            '&::-webkit-scrollbar-track': {
              background: 'rgba(0, 212, 255, 0.05)',
              borderRadius: '10px'
            },
            '&::-webkit-scrollbar-thumb': {
              background: 'linear-gradient(180deg, #00D4FF, #0099CC)',
              borderRadius: '10px',
              '&:hover': {
                background: 'linear-gradient(180deg, #00E8FF, #00BBDD)'
              }
            }
          }}>
            {messages.map((msg, idx) => (
              <Fade in={true} key={idx} timeout={600}>
                <Box sx={{ 
                  alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                  display: 'flex', 
                  flexDirection: msg.role === 'user' ? 'row-reverse' : 'row',
                  alignItems: 'flex-end', 
                  gap: { xs: 0.8, sm: 1 },
                  animation: `${slideInUp} 0.5s ease-out`,
                  maxWidth: '90%'
                }}>
                  <Avatar 
                    sx={{ 
                      bgcolor: msg.role === 'user' ? colors.primary : colors.accent,
                      width: { xs: 32, sm: 36 }, 
                      height: { xs: 32, sm: 36 },
                      boxShadow: `0 0 20px ${msg.role === 'user' ? 'rgba(0, 212, 255, 0.5)' : 'rgba(255, 0, 110, 0.5)'}`,
                      border: `2px solid rgba(255, 255, 255, 0.3)`,
                      animation: msg.role === 'user' ? 'none' : `${pulseGlow} 2s ease-in-out infinite`,
                      transition: 'all 0.3s ease',
                      background: msg.role === 'user' 
                        ? `linear-gradient(135deg, ${colors.primary} 0%, ${colors.primaryDark} 100%)`
                        : `linear-gradient(135deg, ${colors.accent} 0%, rgba(255, 0, 110, 0.7) 100%)`
                    }}
                  >
                    {msg.role === 'user' ? <PersonIcon sx={{ fontSize: { xs: 18, sm: 20 } }} /> : <SmartToyIcon sx={{ fontSize: { xs: 18, sm: 20 } }} />}
                  </Avatar>
                  <Paper 
                    sx={{ 
                      p: { xs: 1.5, sm: 2 },
                      borderRadius: { xs: '12px', sm: '15px' },
                      borderBottomRightRadius: msg.role === 'assistant' ? '2px' : { xs: '12px', sm: '15px' },
                      borderBottomLeftRadius: msg.role === 'user' ? '2px' : { xs: '12px', sm: '15px' },
                      background: msg.role === 'user' ? colors.userBubble : colors.assistantBubble,
                      boxShadow: msg.role === 'user' 
                        ? `0 10px 30px rgba(0, 212, 255, 0.3)` 
                        : `0 10px 30px rgba(30, 58, 95, 0.4)`,
                      backdropFilter: 'blur(10px)',
                      border: msg.role === 'user' 
                        ? `1px solid rgba(0, 212, 255, 0.4)`
                        : `1px solid rgba(0, 212, 255, 0.2)`,
                      maxWidth: '100%',
                      wordWrap: 'break-word',
                      overflow: 'hidden',
                      transition: 'all 0.3s ease',
                      position: 'relative',
                      '&::before': msg.role === 'user' ? {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        borderRadius: 'inherit',
                        background: 'linear-gradient(135deg, transparent 30%, rgba(0, 212, 255, 0.1) 50%, transparent 70%)',
                        animation: `${shimmer} 2s infinite`,
                        pointerEvents: 'none'
                      } : {},
                      '&:hover': {
                        boxShadow: msg.role === 'user' 
                          ? `0 15px 40px rgba(0, 212, 255, 0.45)` 
                          : `0 15px 40px rgba(30, 58, 95, 0.5)`,
                        transform: 'translateY(-2px)'
                      }
                    }}
                  >
                    <Typography 
                      variant="body2" 
                      sx={{
                        color: msg.role === 'user' ? '#000' : colors.text,
                        lineHeight: 1.6,
                        fontSize: { xs: '0.9rem', sm: '1rem' },
                        fontWeight: msg.role === 'user' ? 500 : 400,
                        position: 'relative',
                        zIndex: 1,
                        whiteSpace: 'pre-wrap'
                      }}
                    >
                      {msg.content}
                    </Typography>
                  </Paper>
                </Box>
              </Fade>
            ))}
            {loading && (
              <Box 
                sx={{ 
                  display: 'flex', 
                  justifyContent: 'center', 
                  alignItems: 'center',
                  p: 2,
                  animation: `${slideInUp} 0.4s ease-out`
                }}
              >
                <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                  <CircularProgress 
                    size={isMobile ? 20 : 24} 
                    sx={{ 
                      color: colors.primary,
                      opacity: 0.8
                    }} 
                  />
                  <Typography variant="caption" sx={{ color: colors.textSecondary }}>
                    סוכן חכם מחשב...
                  </Typography>
                </Box>
              </Box>
            )}
            <div ref={messagesEndRef} />
          </List>

          <Divider sx={{ 
            borderColor: colors.border,
            my: 0
          }} />

          {/* Input Bar */}
          <Box sx={{ 
            p: { xs: 1.5, sm: 2 }, 
            bgcolor: colors.surfaceLight,
            display: 'flex', 
            gap: { xs: 0.8, sm: 1 },
            backdropFilter: 'blur(10px)',
            borderTop: `1px solid ${colors.border}`,
            animation: `${slideInUp} 0.6s ease-out 0.2s backwards`
          }}>
            <TextField
              fullWidth
              variant="outlined"
              placeholder={isMobile ? "כתבי הודעה..." : "כתבי הודעה ובואי נתארגן ביחד..."}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && !loading && handleSend()}
              disabled={loading}
              sx={{ 
                '& .MuiOutlinedInput-root': { 
                  borderRadius: { xs: '24px', sm: '30px' },
                  bgcolor: colors.surface,
                  color: colors.text,
                  transition: 'all 0.3s ease',
                  border: `2px solid ${colors.border}`,
                  '&:hover': {
                    borderColor: 'rgba(0, 212, 255, 0.3)',
                    boxShadow: `0 0 20px rgba(0, 212, 255, 0.1)`,
                  },
                  '&.Mui-focused': {
                    borderColor: colors.primary,
                    boxShadow: `0 0 30px rgba(0, 212, 255, 0.3)`,
                    bgcolor: 'rgba(0, 212, 255, 0.05)'
                  },
                  '& input': {
                    fontSize: { xs: '0.9rem', sm: '1rem' },
                    padding: { xs: '10px 16px', sm: '12px 20px' }
                  },
                  '& input::placeholder': {
                    color: colors.textSecondary,
                    opacity: 0.7
                  }
                },
                '& .MuiOutlinedInput-notchedOutline': {
                  borderColor: 'transparent'
                }
              }}
            />
            <IconButton 
              onClick={handleSend} 
              disabled={loading || !input.trim()}
              sx={{ 
                background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.primaryDark} 100%)`,
                color: 'white',
                width: { xs: 44, sm: 50 }, 
                height: { xs: 44, sm: 50 },
                borderRadius: { xs: '12px', sm: '14px' },
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                transition: 'all 0.3s ease',
                border: `2px solid rgba(0, 212, 255, 0.3)`,
                boxShadow: `0 0 20px rgba(0, 212, 255, 0.2)`,
                '&:hover': { 
                  boxShadow: `0 0 40px rgba(0, 212, 255, 0.5)`,
                  transform: 'translateY(-2px) scale(1.05)',
                  borderColor: 'rgba(0, 212, 255, 0.6)'
                },
                '&:active': {
                  transform: 'translateY(0) scale(0.98)'
                },
                '&:disabled': {
                  opacity: 0.5,
                  cursor: 'not-allowed',
                  boxShadow: 'none'
                }
              }}
            >
              <SendIcon 
                sx={{ 
                  transform: 'rotate(180deg)',
                  fontSize: { xs: 20, sm: 24 },
                  filter: 'drop-shadow(0 0 4px rgba(255, 255, 255, 0.5))'
                }} 
              />
            </IconButton>
          </Box>
        </Paper>
        </Container>
      </Box>
    </Box>
  );
}

export default App;