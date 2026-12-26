import { makeColors } from './make-colors.js'

// Palette « blanc, framboise et caramel » : mode clair uniquement, comme le fond.
export const { theme: NOISETTE_COLORS } = makeColors({
  label: 'Noisette',
  only: 'light',
  roles: { accent: '#c8183c', danger: '#b3392f', success: '#3f7d4e', warning: '#9a6412', pro: '#6d4f94' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#fbf3f3',
        'surface-1': '#fff8f8',
        'surface-2': '#fffdfd',
        'text-primary': '#3a2a22',
        'text-secondary': '#5e4a40',
        'text-muted': '#76625a',
      },
    },
  },
})
