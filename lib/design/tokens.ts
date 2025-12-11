/**
 * Design System Tokens
 * Consistent design language across the entire application
 */

export const colors = {
  // Primary brand colors
  primary: {
    50: '#eff6ff',
    100: '#dbeafe',
    200: '#bfdbfe',
    300: '#93c5fd',
    400: '#60a5fa',
    500: '#3b82f6',
    600: '#2563eb',
    700: '#1d4ed8',
    800: '#1e40af',
    900: '#1e3a8a',
    950: '#172554',
  },

  // Secondary/accent colors
  accent: {
    50: '#faf5ff',
    100: '#f3e8ff',
    200: '#e9d5ff',
    300: '#d8b4fe',
    400: '#c084fc',
    500: '#a855f7',
    600: '#9333ea',
    700: '#7e22ce',
    800: '#6b21a8',
    900: '#581c87',
  },

  // Success colors
  success: {
    50: '#f0fdf4',
    100: '#dcfce7',
    500: '#22c55e',
    600: '#16a34a',
    700: '#15803d',
  },

  // Warning colors
  warning: {
    50: '#fffbeb',
    100: '#fef3c7',
    500: '#eab308',
    600: '#ca8a04',
    700: '#a16207',
  },

  // Error colors
  error: {
    50: '#fef2f2',
    100: '#fee2e2',
    500: '#ef4444',
    600: '#dc2626',
    700: '#b91c1c',
  },

  // Neutral colors
  neutral: {
    50: '#f9fafb',
    100: '#f3f4f6',
    200: '#e5e7eb',
    300: '#d1d5db',
    400: '#9ca3af',
    500: '#6b7280',
    600: '#4b5563',
    700: '#374151',
    800: '#1f2937',
    900: '#111827',
    950: '#030712',
  },
}

export const gradients = {
  // Brand gradients
  primary: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
  primaryToAccent: 'linear-gradient(135deg, #3b82f6 0%, #9333ea 100%)',
  accent: 'linear-gradient(135deg, #a855f7 0%, #7e22ce 100%)',

  // Subtle background gradients
  backgroundSubtle: 'linear-gradient(180deg, #f9fafb 0%, #ffffff 100%)',
  backgroundBrand: 'linear-gradient(135deg, #eff6ff 0%, #faf5ff 50%, #fef3c7 100%)',

  // Overlay gradients
  overlayDark: 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.6) 100%)',
  overlayLight: 'linear-gradient(180deg, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0.4) 100%)',
}

export const shadows = {
  // Standard shadows
  xs: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  sm: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
  '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',

  // Colored shadows (for hover states)
  primarySm: '0 4px 6px -1px rgba(59, 130, 246, 0.1), 0 2px 4px -2px rgba(59, 130, 246, 0.1)',
  primaryMd: '0 10px 15px -3px rgba(59, 130, 246, 0.2), 0 4px 6px -4px rgba(59, 130, 246, 0.2)',
  primaryLg: '0 20px 25px -5px rgba(59, 130, 246, 0.3), 0 8px 10px -6px rgba(59, 130, 246, 0.3)',
}

export const spacing = {
  // Section spacing
  sectionSm: '3rem',    // 48px
  section: '5rem',      // 80px
  sectionLg: '7rem',    // 112px

  // Card spacing
  cardPadding: '1.5rem', // 24px
  cardGap: '1rem',       // 16px

  // Container widths
  containerSm: '640px',
  containerMd: '768px',
  containerLg: '1024px',
  containerXl: '1280px',
  container2xl: '1536px',
}

export const typography = {
  // Font families
  fontFamily: {
    sans: 'var(--font-inter), system-ui, -apple-system, sans-serif',
    mono: 'var(--font-mono), Menlo, Monaco, monospace',
  },

  // Font sizes
  fontSize: {
    xs: ['0.75rem', { lineHeight: '1rem' }],     // 12px
    sm: ['0.875rem', { lineHeight: '1.25rem' }],  // 14px
    base: ['1rem', { lineHeight: '1.5rem' }],     // 16px
    lg: ['1.125rem', { lineHeight: '1.75rem' }],  // 18px
    xl: ['1.25rem', { lineHeight: '1.75rem' }],   // 20px
    '2xl': ['1.5rem', { lineHeight: '2rem' }],    // 24px
    '3xl': ['1.875rem', { lineHeight: '2.25rem' }], // 30px
    '4xl': ['2.25rem', { lineHeight: '2.5rem' }],  // 36px
    '5xl': ['3rem', { lineHeight: '1' }],          // 48px
    '6xl': ['3.75rem', { lineHeight: '1' }],       // 60px
  },

  // Font weights
  fontWeight: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
  },
}

export const borderRadius = {
  none: '0',
  sm: '0.375rem',   // 6px
  md: '0.5rem',     // 8px
  lg: '0.75rem',    // 12px
  xl: '1rem',       // 16px
  '2xl': '1.5rem',  // 24px
  full: '9999px',
}

export const transitions = {
  fast: '150ms cubic-bezier(0.4, 0, 0.2, 1)',
  base: '200ms cubic-bezier(0.4, 0, 0.2, 1)',
  slow: '300ms cubic-bezier(0.4, 0, 0.2, 1)',
  slower: '500ms cubic-bezier(0.4, 0, 0.2, 1)',
}

export const animations = {
  // Fade animations
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  },

  // Slide animations
  slideUp: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  },

  slideDown: {
    initial: { opacity: 0, y: -20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 20 },
  },

  // Scale animations
  scaleIn: {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.95 },
  },

  // Bounce animation values
  bounce: {
    scale: [1, 1.05, 0.95, 1],
    transition: {
      duration: 0.4,
      times: [0, 0.2, 0.6, 1],
    },
  },
}

export const zIndex = {
  base: 0,
  dropdown: 1000,
  sticky: 1020,
  fixed: 1030,
  modalBackdrop: 1040,
  modal: 1050,
  popover: 1060,
  tooltip: 1070,
}

// Helper function to get consistent hover/focus states
export const interactionStates = {
  card: {
    base: 'transition-all duration-200',
    hover: 'hover:shadow-xl hover:-translate-y-1',
    focus: 'focus:ring-4 focus:ring-primary-50 focus:outline-none',
  },

  button: {
    primary: {
      base: 'bg-gradient-to-r from-primary-600 to-accent-600 text-white font-semibold rounded-xl shadow-md transition-all duration-200',
      hover: 'hover:shadow-lg hover:-translate-y-0.5',
      focus: 'focus:ring-4 focus:ring-primary-100 focus:outline-none',
      active: 'active:translate-y-0',
    },

    secondary: {
      base: 'bg-white text-neutral-900 font-semibold rounded-xl shadow-md border border-neutral-200 transition-all duration-200',
      hover: 'hover:shadow-lg hover:border-neutral-300',
      focus: 'focus:ring-4 focus:ring-neutral-100 focus:outline-none',
      active: 'active:scale-95',
    },

    ghost: {
      base: 'text-neutral-600 font-medium rounded-lg transition-colors duration-200',
      hover: 'hover:text-neutral-900 hover:bg-neutral-100',
      focus: 'focus:outline-none focus:ring-2 focus:ring-neutral-200',
    },
  },

  input: {
    base: 'w-full px-4 py-3 bg-white border-2 border-neutral-200 rounded-xl transition-all duration-200',
    hover: 'hover:border-neutral-300',
    focus: 'focus:border-primary-500 focus:ring-4 focus:ring-primary-50 focus:outline-none',
    error: 'border-error-500 focus:border-error-500 focus:ring-error-50',
  },
}

// Export a combined theme object
export const theme = {
  colors,
  gradients,
  shadows,
  spacing,
  typography,
  borderRadius,
  transitions,
  animations,
  zIndex,
  interactionStates,
}

export default theme
