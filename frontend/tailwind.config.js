const config = {
  theme: {
    extend: {
      colors: {
        "btn-primary": "oklch(var(--btn-primary))",
        "report-blue": "#3B82F6", 
        "report-shadow": "rgba(0, 0, 0, 0.12)",
        // ✨ AGREGAR ESTA LÍNEA ✨
        "stockia-neutral-800": "#383C41",
      },
      fontFamily: {
        "roboto-flex": ['"Roboto Flex"'], 
      },
      boxShadow: {
        'report': '2px 2px 4px 0 rgba(0, 0, 0, 0.12)', 
      },
      fontSize: {
        // Tamaños específicos de Figma
        'heading-3': ['30px', { lineHeight: '1.2', fontWeight: '600' }], 
        'heading-4': ['20px', { lineHeight: '1.3', fontWeight: '500' }], 
        'body-base': ['16px', { lineHeight: '1.5', fontWeight: '400' }], 
        'body-medium': ['16px', { lineHeight: '1.5', fontWeight: '500' }], 
        'button': ['14px', { lineHeight: '1.4', fontWeight: '500' }], 
        'body-small': ['14px', { lineHeight: '1.4', fontWeight: '400' }], 
        'caption': ['12px', { lineHeight: '1.3', fontWeight: '400' }], 
      },
      maxWidth: {
        'report-frame': '1440px', 
      },
      minHeight: {
        'report-frame': '1024px', 
      }
    },
  },
};

export default config;