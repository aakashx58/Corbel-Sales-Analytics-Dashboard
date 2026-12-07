import type {Metadata} from 'next';
import './globals.css'; // Global styles

export const metadata: Metadata = {
  title: 'Corbel — Sales Analytics Dashboard',
  description: 'Sales analytics dashboard for online and in-store retail operations.',
  openGraph: {
    title: 'Corbel — Sales Analytics Dashboard',
    description: 'Sales analytics dashboard for online and in-store retail operations.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Corbel — Sales Analytics Dashboard',
    description: 'Sales analytics dashboard for online and in-store retail operations.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
