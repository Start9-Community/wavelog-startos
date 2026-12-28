import { setupManifest } from '@start9labs/start-sdk'
import { long, short } from './i18n'

export const manifest = setupManifest({
  id: 'wavelog',
  title: 'Wavelog',
  license: 'MIT',
  packageRepo: 'https://github.com/Start9-Community/wavelog-startos',
  upstreamRepo: 'https://github.com/wavelog/wavelog',
  marketingUrl: 'https://www.wavelog.org',
  donationUrl: null,
  description: { short, long },
  // main: Wavelog's config files, uploads, user data and package settings.
  // database: MariaDB's data directory.
  volumes: ['main', 'database'],
  images: {
    wavelog: {
      source: {
        dockerTag:
          'ghcr.io/wavelog/wavelog:3.2.7@sha256:6f08d288d45a93f0f5cd45ca4c392effb1b960e3f9715f1b3b0c27cdaa05b39d',
      },
      arch: ['x86_64', 'aarch64'],
    },
    mariadb: {
      source: {
        dockerTag:
          'mariadb:11.8.10@sha256:2b25eed044d8a905fc485627cd479a424b44561ae5f5a39b63cc3e89edbb20d8',
      },
      arch: ['x86_64', 'aarch64'],
    },
  },
})
