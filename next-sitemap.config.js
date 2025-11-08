/** @type {import('next-sitemap').IConfig} */
const config = {
  siteUrl: process.env.SITE_URL ?? 'https://docs.luxrobotics.io',
  generateRobotsTxt: true,
  generateIndexSitemap: true,
}

module.exports = config
