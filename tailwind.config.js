export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {
    colors: { paper: '#EEEFFA', ink: '#17143F', cobalt: '#3F37E8', lime: '#C9F25C', rose: '#FF9DBB' },
    fontFamily: { display: ['"Bricolage Grotesque"', 'sans-serif'], body: ['"Instrument Sans"', 'sans-serif'] },
    boxShadow: { hard: '6px 6px 0 #17143F', small: '3px 3px 0 #17143F' },
  } },
}
