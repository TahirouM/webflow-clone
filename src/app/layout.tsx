import type { Metadata } from 'next';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'Webflow Clone - Build Better Websites',
  description: 'Build and optimize personalized web experiences with the power of AI, flexible design tools, and built-in marketing features.',
  keywords: 'webflow, website builder, no-code, web design, AI website',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
