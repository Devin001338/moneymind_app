import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'MoneyMind - Gestión de Préstamos',
  description:
    'Plataforma completa para gestión de préstamos, trabajadores y finanzas empresariales. Funciona online y offline.',
  manifest: '/manifest.json',
  keywords: [
    'préstamos',
    'finanzas',
    'gestión',
    'trabajadores',
    'PWA',
    'offline',
  ],
  authors: [{ name: 'MoneyMind Team' }],
  creator: 'MoneyMind',
  publisher: 'MoneyMind',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://moneymind.app'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'MoneyMind - Gestión de Préstamos',
    description:
      'Plataforma completa para gestión de préstamos, trabajadores y finanzas empresariales.',
    url: 'https://moneymind.app',
    siteName: 'MoneyMind',
    locale: 'es_CO',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MoneyMind - Gestión de Préstamos',
    description:
      'Plataforma completa para gestión de préstamos, trabajadores y finanzas empresariales.',
    creator: '@moneymind',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/icons/favicon.svg',
    shortcut: '/icons/favicon.svg',
    apple: '/icons/apple-touch-icon.svg',
    other: [
      {
        rel: 'icon',
        type: 'image/svg+xml',
        url: '/icons/icon-192x192.svg',
      },
    ],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  )
}
