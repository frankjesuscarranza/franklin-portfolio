type TechColor = { dark: string; light?: string };

export const TECH_COLORS: Record<string, TechColor> = {
  typescript: { dark: '#3178C6' },
  javascript: { dark: '#F7DF1E', light: '#A88600' },
  'node.js': { dark: '#5FA04E' },
  node: { dark: '#5FA04E' },
  react: { dark: '#61DAFB', light: '#087EA4' },
  'react native': { dark: '#61DAFB', light: '#087EA4' },
  angular: { dark: '#DD0031' },
  'next.js': { dark: '#FFFFFF', light: '#000000' },
  nextjs: { dark: '#FFFFFF', light: '#000000' },
  astro: { dark: '#FF5D01' },
  html: { dark: '#E34F26' },
  css: { dark: '#1572B6' },
  'tailwind css': { dark: '#06B6D4', light: '#0E7490' },
  tailwind: { dark: '#06B6D4', light: '#0E7490' },
  nativewind: { dark: '#06B6D4', light: '#0E7490' },
  git: { dark: '#F05032' },
  github: { dark: '#E5E5E5', light: '#181717' },
  docker: { dark: '#2496ED' },
  vite: { dark: '#646CFF' },
  vitest: { dark: '#FCC72B', light: '#A07800' },
  jest: { dark: '#C21325' },
  jenkins: { dark: '#D33833' },
  mongodb: { dark: '#47A248' },
  mysql: { dark: '#4479A1' },
  python: { dark: '#3776AB' },
  express: { dark: '#E5E5E5', light: '#000000' },
  redux: { dark: '#764ABC' },
  zustand: { dark: '#FF9A00' },
  expo: { dark: '#FFFFFF', light: '#000020' },
  mapbox: { dark: '#4264FB' },
  electron: { dark: '#47848F' },
  php: { dark: '#777BB4' },
  redsys: { dark: '#E60000' },
};

const FALLBACK = { dark: 'var(--color-accent)' };

export const techStyle = (name: string) => {
  const c = TECH_COLORS[name.toLowerCase()] ?? FALLBACK;
  const light = c.light ?? c.dark;
  return `--tech-c: ${c.dark}; --tech-c-light: ${light};`;
};
