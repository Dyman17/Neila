module.exports = {
  content: [
    "./pages/*.{html,js}",
    "./index.html",
    "./components/**/*.{html,js}",
    "./src/**/*.{html,js}"
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors - Medical Authority
        primary: {
          DEFAULT: "#2B5F75", // teal-800
          50: "#EBF3F6",
          100: "#D7E7ED",
          200: "#AFCFDB",
          300: "#87B7C9",
          400: "#5F9FB7",
          500: "#3787A5",
          600: "#2B5F75",
          700: "#234D5E",
          800: "#1C3B47",
          900: "#142930",
        },
        // Secondary Colors - Supporting Trust
        secondary: {
          DEFAULT: "#4A9BAE", // cyan-600
          50: "#EDF7FA",
          100: "#DBEFF5",
          200: "#B7DFEB",
          300: "#93CFE1",
          400: "#6FBFD7",
          500: "#4BAFCD",
          600: "#4A9BAE",
          700: "#3A7C8B",
          800: "#2B5D68",
          900: "#1D3E45",
        },
        // Accent Colors - Success & Guidance
        accent: {
          DEFAULT: "#00A693", // teal-500
          50: "#E6F7F5",
          100: "#CCEFEB",
          200: "#99DFD7",
          300: "#66CFC3",
          400: "#33BFAF",
          500: "#00A693",
          600: "#008576",
          700: "#006459",
          800: "#00433C",
          900: "#00221F",
        },
        // Background Colors - Clinical Canvas
        background: "#FAFBFC", // slate-50
        surface: {
          DEFAULT: "#F1F4F6", // slate-100
          hover: "#E8ECEF",
          active: "#DFE4E8",
        },
        // Text Colors - Medical Precision
        text: {
          primary: "#1A2B33", // slate-900
          secondary: "#5A6B73", // slate-600
          tertiary: "#8A9BA3", // slate-400
          disabled: "#B0BEC5", // slate-300
        },
        // Semantic Colors - Health States
        success: {
          DEFAULT: "#00B894", // emerald-500
          50: "#E6F9F4",
          100: "#CCF3E9",
          500: "#00B894",
          700: "#008C72",
        },
        warning: {
          DEFAULT: "#E17055", // orange-500
          50: "#FCF0ED",
          100: "#F9E1DB",
          500: "#E17055",
          700: "#C85A42",
        },
        error: {
          DEFAULT: "#D63031", // red-600
          50: "#FBEAEA",
          100: "#F7D5D5",
          500: "#E74C3C",
          600: "#D63031",
          700: "#B02A2B",
        },
        // Border Colors
        border: {
          DEFAULT: "rgba(43, 95, 117, 0.2)",
          active: "rgba(43, 95, 117, 1)",
          error: "rgba(214, 48, 49, 0.5)",
        },
      },
      fontFamily: {
        headline: ['Inter', 'sans-serif'], // Headlines
        body: ['Source Sans 3', 'sans-serif'], // Body text
        cta: ['Inter', 'sans-serif'], // CTAs
        mono: ['JetBrains Mono', 'monospace'], // Technical/AI responses
      },
      fontWeight: {
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
      },
      boxShadow: {
        card: '0 2px 8px rgba(43, 95, 117, 0.08)',
        'card-hover': '0 4px 12px rgba(43, 95, 117, 0.12)',
        modal: '0 4px 16px rgba(43, 95, 117, 0.12)',
        emergency: '0 6px 24px rgba(214, 48, 49, 0.16)',
      },
      transitionDuration: {
        DEFAULT: '300ms',
      },
      transitionTimingFunction: {
        DEFAULT: 'ease-out',
      },
      borderRadius: {
        DEFAULT: '0.5rem',
        lg: '0.75rem',
        xl: '1rem',
        '2xl': '1.5rem',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      minHeight: {
        'touch': '44px', // Accessibility for elderly users
      },
      minWidth: {
        'touch': '44px', // Accessibility for elderly users
      },
      animation: {
        'chat-bubble': 'chatBubbleSlide 300ms ease-out',
        'pin-drop': 'pinDrop 400ms cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      keyframes: {
        chatBubbleSlide: {
          'from': {
            opacity: '0',
            transform: 'translateY(10px)',
          },
          'to': {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
        pinDrop: {
          '0%': {
            opacity: '0',
            transform: 'translateY(-20px) scale(0.8)',
          },
          '50%': {
            transform: 'translateY(5px) scale(1.1)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0) scale(1)',
          },
        },
      },
    },
  },
  plugins: [],
}