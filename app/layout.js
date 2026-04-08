import './globals.css';

export const metadata = {
  title: 'Anjos Enoquianos',
  description: 'Anjos Enoquianos — John Dee, Golden Dawn & Thelema · 1582',
  manifest: '/manifest.json',
  icons: { icon: '/icons/icon-192.png' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#07040e" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>{children}</body>
    </html>
  );
}
