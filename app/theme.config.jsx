import { Search } from 'nextra/components'
import { Footer, Navbar } from 'nextra-theme-docs'

const logo = (
  <span style={{ display: 'inline-flex', alignItems: 'center' }}>
    <img
      src="/images/logo.svg"
      alt="LUX Robotics"
      width={28}
      height={28}
      style={{ display: 'block' }}
    />
    <span style={{ marginLeft: '0.8em', fontWeight: 500 }}>LUX Robotics Docs</span>
  </span>
)

const currentYear = new Date().getFullYear()

export const layoutProps = {
  docsRepositoryBase: 'https://github.com/lux-robotics/docs/',
  navigation: { prev: true, next: true },
  sidebar: { defaultMenuCollapseLevel: 1, toggleButton: true },
  themeSwitch: { light: 'Light', dark: 'Dark', system: 'System' },
  feedback: { content: null },
  search: <Search placeholder="Search docs..." />,
  navbar: (
    <Navbar logo={logo} projectLink="https://github.com/lux-robotics/" />
  ),
  footer: (
    <Footer>
      {currentYear} © {' '}
      <a href="https://luxrobotics.io" target="_blank" rel="noreferrer">
        LUX Robotics
      </a>
      .
    </Footer>
  )
}

export const siteTitle = 'LUX Robotics Documentation'
export const siteDescription = 'LUX Robotics Documentation'
export const siteOgImage = '/images/logo.png'