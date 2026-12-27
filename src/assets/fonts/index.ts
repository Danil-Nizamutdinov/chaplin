import localFont from 'next/font/local';

export const interFonts = localFont({
  src: './inter-regular.woff2',
  weight: '400',
  display: 'swap',
  variable: '--inter-fonts',
});

export const unboundedFonts = localFont({
  src: './unbounded-light-regular.woff2',
  weight: '300 400',
  display: 'swap',
  variable: '--unbounded-fonts',
});
