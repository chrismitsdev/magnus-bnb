import type {NextConfig} from 'next'

const nextConfig: NextConfig = {
  transpilePackages: ['@chrismitsdev/contact-mail'],
  // Stop `next dev` from writing AGENTS.md; Renovate handles upgrades.
  agentRules: false,
  experimental: {
    agentUpgrade: false
  }
}

export default nextConfig
