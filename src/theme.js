import { createTheme } from '@mui/material/styles';

const font = "'Montserrat', sans-serif";

const beautyPalette = {
  primary: { 
    main: '#9b59b6', 
    light: '#d7ade8',
    dark: '#7d3c98'
  },
  secondary: { 
    main: '#d2b4de', 
    light: '#e8daef',
    dark: '#af7ac5'
  },
  background: { 
    default: '#f9f7fb', 
    paper: '#ffffff' 
  },
  text: {
    primary: '#4a235a', 
    secondary: '#894ea3'
  }
};

const darkBeautyPalette = {
  mode: 'dark',
  primary: { main: '#c39bd3' },
  secondary: { main: '#be80d7' },
  background: { 
    default: '#1a1025', 
    paper: '#2e2247' 
  },
  text: {
    primary: '#e8daef',
    secondary: '#c39bd3'
  }
};

// Базовые настройки типографики и формы
const baseSettings = {
  typography: {
    fontFamily: font,
    h1: { fontWeight: 700 },
    h2: { fontWeight: 700 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
    button: { fontWeight: 600, textTransform: 'none' },
  },
  shape: { borderRadius: 0 }, // <-- ОСТРЫЕ УГЛЫ ВЕЗДЕ
  components: {
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 0 }, // Принудительно для кнопок
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: { borderRadius: 0 }, // Принудительно для карточек/панелей
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: { '& .MuiOutlinedInput-root': { borderRadius: 0 } }, // Поля ввода
      },
    },
  },
};

export const lightTheme = createTheme({
  palette: beautyPalette,
  ...baseSettings,
});

export const darkTheme = createTheme({
  ...createTheme(),
  palette: darkBeautyPalette,
  ...baseSettings,
});