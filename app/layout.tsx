import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://biggermind.com.br'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'BIGGER MIND | Websites, Sistemas e Desenvolvimento de Software',
    template: '%s | BIGGER MIND',
  },
  description:
    'Criação de websites, landing pages, sistemas, integrações, inteligência artificial e desenvolvimento de software sob medida. Transforme seu negócio com tecnologia de alto padrão.',
  keywords: [
    'desenvolvimento de software',
    'criação de websites',
    'landing pages',
    'sistemas web',
    'desenvolvimento de sites',
    'APIs e integrações',
    'ERP',
    'CRM',
    'software sob medida',
    'agência de tecnologia',
    'desenvolvimento de aplicativos',
    'Curitiba',
    'Brasil',
  ],
  authors: [{ name: 'BIGGER MIND' }],
  creator: 'BIGGER MIND',
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: siteUrl,
    siteName: 'BIGGER MIND',
    title: 'BIGGER MIND | Websites, Sistemas e Desenvolvimento de Software',
    description:
      'Websites, landing pages, sistemas, integrações e software sob medida. Tecnologia que transforma negócios.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BIGGER MIND | Websites, Sistemas e Desenvolvimento de Software',
    description: 'Transformamos ideias em soluções digitais de alto impacto.',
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
    icon: '/logo.jpeg',
    shortcut: '/logo.jpeg',
    apple: '/logo.jpeg',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="bg-dark-900 text-white antialiased">
        <noscript><style>{`[data-intro]{display:none}`}</style></noscript>
        {children}
      </body>
    </html>
  )
}
