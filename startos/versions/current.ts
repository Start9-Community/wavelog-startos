import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.2.6:2',
  releaseNotes: {
    en_US:
      'Wavelog 3.2.6 for StartOS. Upstream release notes: https://github.com/wavelog/wavelog/releases/tag/3.2.6',
    es_ES:
      'Wavelog 3.2.6 para StartOS. Notas de la versión original: https://github.com/wavelog/wavelog/releases/tag/3.2.6',
    de_DE:
      'Wavelog 3.2.6 für StartOS. Versionshinweise des Projekts: https://github.com/wavelog/wavelog/releases/tag/3.2.6',
    pl_PL:
      'Wavelog 3.2.6 dla StartOS. Informacje o wydaniu od twórców: https://github.com/wavelog/wavelog/releases/tag/3.2.6',
    fr_FR:
      'Wavelog 3.2.6 pour StartOS. Notes de version du projet : https://github.com/wavelog/wavelog/releases/tag/3.2.6',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
