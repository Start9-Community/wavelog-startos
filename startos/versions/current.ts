import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.2.7:0',
  releaseNotes: {
    en_US: `Updated Wavelog to 3.2.7.

- New: choose in your account settings how many previous QSOs are searched to fill in name, QTH and locator
- Fix: LoTW no longer downloads the whole QSO history when nothing has been confirmed yet
- Fix: QSL manager display in the logbook, wrong dates on the QSL Cards page, and interlaced PNG images in the QSL designer
- Security: fixes for cross-site scripting, and stricter permission checks for station locations and contests

[Full release notes](https://github.com/wavelog/wavelog/releases/tag/3.2.7)`,
    es_ES: `Wavelog actualizado a 3.2.7.

- Nuevo: elige en los ajustes de tu cuenta cuántos QSO anteriores se consultan para rellenar nombre, QTH y localizador
- Corrección: LoTW ya no descarga todo el historial de QSO cuando aún no hay ninguno confirmado
- Corrección: visualización del QSL manager en el registro, fechas erróneas en la página de tarjetas QSL e imágenes PNG entrelazadas en el diseñador de QSL
- Seguridad: correcciones de cross-site scripting y controles de permisos más estrictos en ubicaciones de estación y concursos

[Notas de la versión completas](https://github.com/wavelog/wavelog/releases/tag/3.2.7)`,
    de_DE: `Wavelog auf 3.2.7 aktualisiert.

- Neu: In den Kontoeinstellungen lässt sich wählen, wie viele frühere QSOs nach Name, QTH und Locator durchsucht werden
- Behoben: LoTW lädt nicht mehr die gesamte QSO-Historie herunter, wenn noch nichts bestätigt ist
- Behoben: Anzeige des QSL-Managers im Logbuch, falsche Daten auf der Seite der QSL-Karten und Interlaced-PNG-Bilder im QSL-Designer
- Sicherheit: Cross-Site-Scripting-Lücken geschlossen und strengere Berechtigungsprüfungen für Stationsstandorte und Conteste

[Vollständige Versionshinweise](https://github.com/wavelog/wavelog/releases/tag/3.2.7)`,
    pl_PL: `Zaktualizowano Wavelog do 3.2.7.

- Nowość: w ustawieniach konta można wybrać, ile wcześniejszych QSO jest przeszukiwanych w celu uzupełnienia imienia, QTH i lokatora
- Poprawka: LoTW nie pobiera już całej historii QSO, gdy nic nie zostało jeszcze potwierdzone
- Poprawka: wyświetlanie QSL managera w dzienniku, błędne daty na stronie kart QSL oraz obrazy PNG z przeplotem w projektancie QSL
- Bezpieczeństwo: usunięto luki cross-site scripting i zaostrzono kontrolę uprawnień do lokalizacji stacji i zawodów

[Pełne informacje o wydaniu](https://github.com/wavelog/wavelog/releases/tag/3.2.7)`,
    fr_FR: `Wavelog mis à jour en 3.2.7.

- Nouveau : choisissez dans les paramètres de votre compte combien de QSO précédents sont consultés pour remplir le nom, le QTH et le locator
- Correction : LoTW ne télécharge plus tout l'historique des QSO lorsque rien n'est encore confirmé
- Correction : affichage du QSL manager dans le journal, dates erronées sur la page des cartes QSL et images PNG entrelacées dans le concepteur de QSL
- Sécurité : corrections de failles cross-site scripting et contrôles d'autorisation plus stricts pour les emplacements de station et les concours

[Notes de version complètes](https://github.com/wavelog/wavelog/releases/tag/3.2.7)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
