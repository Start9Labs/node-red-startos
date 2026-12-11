import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '5.0.10:1',
  releaseNotes: {
    en_US:
      'Stopping Node-RED no longer waits for the flow editor health check.',
    es_ES:
      'Al detener Node-RED, ya no se espera a que termine la comprobación de estado del editor de flujos.',
    de_DE:
      'Beim Stoppen von Node-RED wird nicht mehr auf den Abschluss der Statusprüfung des Flow-Editors gewartet.',
    pl_PL:
      'Przy zatrzymywaniu Node-RED nie trzeba już czekać na zakończenie sprawdzania stanu edytora przepływów.',
    fr_FR:
      'L’arrêt de Node-RED n’attend plus la fin de la vérification de l’état de l’éditeur de flux.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
