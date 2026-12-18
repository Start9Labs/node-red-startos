import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '5.0.12:0',
  releaseNotes: {
    en_US:
      'Updated Node-RED to 5.0.12. Tightens security in the editor: admin requests from other sites are now rejected, and credential requests are checked against the node type. Also stops the same flow edit dialog from opening twice. Full notes: https://github.com/node-red/node-red/releases/tag/5.0.12',
    es_ES:
      'Node-RED actualizado a 5.0.12. Refuerza la seguridad del editor: ahora se rechazan las solicitudes de administración procedentes de otros sitios y las solicitudes de credenciales se validan según el tipo de nodo. También evita que el mismo diálogo de edición de flujo se abra dos veces. Notas completas: https://github.com/node-red/node-red/releases/tag/5.0.12',
    de_DE:
      'Node-RED auf 5.0.12 aktualisiert. Verbessert die Sicherheit des Editors: Admin-Anfragen von anderen Websites werden jetzt abgewiesen, und Anfragen nach Zugangsdaten werden anhand des Knotentyps geprüft. Außerdem öffnet sich derselbe Flow-Bearbeitungsdialog nicht mehr doppelt. Vollständige Hinweise: https://github.com/node-red/node-red/releases/tag/5.0.12',
    pl_PL:
      'Zaktualizowano Node-RED do wersji 5.0.12. Wzmacnia bezpieczeństwo edytora: żądania administracyjne z innych witryn są teraz odrzucane, a żądania danych uwierzytelniających są sprawdzane względem typu węzła. Zapobiega też dwukrotnemu otwieraniu tego samego okna edycji przepływu. Pełne informacje: https://github.com/node-red/node-red/releases/tag/5.0.12',
    fr_FR:
      'Node-RED mis à jour vers 5.0.12. Renforce la sécurité de l’éditeur : les requêtes d’administration provenant d’autres sites sont désormais rejetées, et les demandes d’identifiants sont vérifiées selon le type de nœud. Empêche aussi le même dialogue d’édition de flux de s’ouvrir deux fois. Notes complètes : https://github.com/node-red/node-red/releases/tag/5.0.12',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
