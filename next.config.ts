import type {NextConfig} from 'next'

const nextConfig: NextConfig = {
  // Stop `next dev` from writing AGENTS.md; Renovate handles upgrades.
  agentRules: false,
  experimental: {
    agentUpgrade: false
  }
}

export default nextConfig
