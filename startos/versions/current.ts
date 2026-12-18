import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '5.0.12:0',
  releaseNotes: {
    en_US:
      'Updated Node-RED to 5.0.12. Restores URL-encoded form parsing on admin routes with an origin check. Credential requests are checked against the node type. Also stops the same flow edit dialog from opening twice. Full notes: https://github.com/node-red/node-red/releases/tag/5.0.12',
    es_ES:
      'Node-RED actualizado a 5.0.12. Restaura el procesamiento de formularios codificados en URL en las rutas de administración, con una comprobación del origen. Las solicitudes de credenciales se validan según el tipo de nodo. También evita que el mismo diálogo de edición de flujo se abra dos veces. Notas completas: https://github.com/node-red/node-red/releases/tag/5.0.12',
    de_DE:
      'Node-RED auf 5.0.12 aktualisiert. Verarbeitet auf Admin-Routen wieder URL-kodierte Formulardaten und prüft dabei die Herkunft der Anfrage. Anfragen nach Zugangsdaten werden anhand des Knotentyps geprüft. Außerdem öffnet sich derselbe Flow-Bearbeitungsdialog nicht mehr doppelt. Vollständige Hinweise: https://github.com/node-red/node-red/releases/tag/5.0.12',
    pl_PL:
      'Zaktualizowano Node-RED do wersji 5.0.12. Przywraca przetwarzanie danych formularzy zakodowanych w formacie URL w punktach końcowych administracji i sprawdza przy tym pochodzenie żądania. Żądania danych uwierzytelniających są sprawdzane względem typu węzła. Zapobiega też dwukrotnemu otwieraniu tego samego okna edycji przepływu. Pełne informacje: https://github.com/node-red/node-red/releases/tag/5.0.12',
    fr_FR:
      'Node-RED mis à jour vers 5.0.12. Rétablit le traitement des formulaires encodés en URL sur les routes d’administration, avec vérification de l’origine. Les demandes d’identifiants sont vérifiées selon le type de nœud. Empêche aussi le même dialogue d’édition de flux de s’ouvrir deux fois. Notes complètes : https://github.com/node-red/node-red/releases/tag/5.0.12',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
