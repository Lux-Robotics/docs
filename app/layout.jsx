import { Layout } from 'nextra-theme-docs'
import { getPageMap } from 'nextra/page-map'
import 'nextra-theme-docs/style.css'
import {
  layoutProps,
  siteDescription,
  siteOgImage,
  siteTitle
} from './theme.config.jsx'

export const metadata = {
  title: {
    default: siteTitle,
    template: `%s – ${siteTitle}`
  },
  description: siteDescription,
  applicationName: 'LUX Robotics',
  appleWebApp: {
    title: 'LUX Robotics'
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    images: [{ url: siteOgImage }]
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.png', type: 'image/png' }
    ],
    shortcut: ['/favicon.png'],
    apple: [{ url: '/favicon.png', type: 'image/png' }]
  },
  other: {
    'msapplication-TileColor': '#ffffff'
  }
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ffffff'
}

export default async function RootLayout({ children }) {
  const pageMap = await getPageMap()

  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Layout {...layoutProps} pageMap={pageMap}>
          {children}
        </Layout>
      </body>
    </html>
  )
}
