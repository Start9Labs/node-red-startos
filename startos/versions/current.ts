import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '5.0.11:0',
  releaseNotes: {
    en_US:
      'Updated Node-RED to 5.0.11. Hardens the editor and runtime against several security issues, including stricter login rate limiting, and keeps stored credentials encrypted after repeated deploys. Also fixes the Join node carrying over properties from earlier messages and adds a flow context menu to the Explorer sidebar. Full notes: https://github.com/node-red/node-red/releases/tag/5.0.11',
    es_ES:
      'Node-RED actualizado a 5.0.11. Refuerza el editor y el entorno de ejecución frente a varios problemas de seguridad, incluido un límite más estricto de intentos de inicio de sesión, y mantiene cifradas las credenciales guardadas tras despliegues repetidos. También corrige que el nodo Join conservara propiedades de mensajes anteriores y añade un menú contextual de flujos en la barra lateral Explorer. Notas completas: https://github.com/node-red/node-red/releases/tag/5.0.11',
    de_DE:
      'Node-RED auf 5.0.11 aktualisiert. Härtet Editor und Laufzeit gegen mehrere Sicherheitsprobleme, darunter eine strengere Begrenzung von Anmeldeversuchen, und hält gespeicherte Zugangsdaten auch nach wiederholten Deployments verschlüsselt. Außerdem übernimmt der Join-Knoten keine Eigenschaften früherer Nachrichten mehr, und die Explorer-Seitenleiste erhält ein Kontextmenü für Flows. Vollständige Hinweise: https://github.com/node-red/node-red/releases/tag/5.0.11',
    pl_PL:
      'Zaktualizowano Node-RED do wersji 5.0.11. Wzmacnia edytor i środowisko uruchomieniowe przed kilkoma problemami bezpieczeństwa, w tym przez ściślejsze ograniczenie prób logowania, i utrzymuje zapisane dane uwierzytelniające w postaci zaszyfrowanej po wielokrotnych wdrożeniach. Naprawia też przenoszenie przez węzeł Join właściwości z wcześniejszych wiadomości i dodaje menu kontekstowe przepływów na pasku bocznym Explorer. Pełne informacje: https://github.com/node-red/node-red/releases/tag/5.0.11',
    fr_FR:
      'Node-RED mis à jour vers 5.0.11. Renforce l’éditeur et l’environnement d’exécution contre plusieurs problèmes de sécurité, dont une limitation plus stricte des tentatives de connexion, et garde les identifiants enregistrés chiffrés après des déploiements répétés. Corrige aussi le nœud Join qui conservait des propriétés de messages précédents et ajoute un menu contextuel des flux dans la barre latérale Explorer. Notes complètes : https://github.com/node-red/node-red/releases/tag/5.0.11',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
