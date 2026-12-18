// Webview translations. The language comes from VS Code (vscode.env.language),
// written into <html lang="..."> by getHtmlForWebview.ts.
// To add a language, add an entry below; missing keys fall back to English.
// In texts, `backquoted` parts are shown as code.
(function () {
  const MESSAGES = {
    en: {
      emptyTitle: 'This board is empty',
      emptyText: 'Start from the standard template, with the columns Backlog, Todo, Doing and Done.',
      emptyCreate: 'Create the board',
      emptyColumnsNote: 'Columns are managed by hand in the file: each line starting with `##` is a column. To add one, write a new `## Name` line.',
      emptyOpenText: 'Open the file as text'
    },
    fr: {
      emptyTitle: 'Ce tableau est vide',
      emptyText: 'Partez du modèle standard, avec les colonnes Backlog, Todo, Doing et Done.',
      emptyCreate: 'Créer le tableau',
      emptyColumnsNote: 'Les colonnes se gèrent à la main dans le fichier : chaque ligne qui commence par `##` est une colonne. Pour en ajouter une, écrivez une nouvelle ligne `## Nom`.',
      emptyOpenText: 'Ouvrir le fichier en texte'
    },
    es: {
      emptyTitle: 'Este tablero está vacío',
      emptyText: 'Empieza con la plantilla estándar, con las columnas Backlog, Todo, Doing y Done.',
      emptyCreate: 'Crear el tablero',
      emptyColumnsNote: 'Las columnas se gestionan a mano en el archivo: cada línea que empieza por `##` es una columna. Para añadir una, escribe una nueva línea `## Nombre`.',
      emptyOpenText: 'Abrir el archivo como texto'
    },
    de: {
      emptyTitle: 'Dieses Board ist leer',
      emptyText: 'Beginnen Sie mit der Standardvorlage mit den Spalten Backlog, Todo, Doing und Done.',
      emptyCreate: 'Board erstellen',
      emptyColumnsNote: 'Spalten werden von Hand in der Datei verwaltet: Jede Zeile, die mit `##` beginnt, ist eine Spalte. Um eine hinzuzufügen, schreiben Sie eine neue Zeile `## Name`.',
      emptyOpenText: 'Datei als Text öffnen'
    }
  };

  // 'fr' -> fr, 'pt-br' -> pt-br, else its base language, else English
  function pickLanguage() {
    const lang = (document.documentElement.lang || 'en').toLowerCase();
    if (MESSAGES[lang]) return lang;
    const base = lang.split('-')[0];
    return MESSAGES[base] ? base : 'en';
  }

  const language = pickLanguage();

  function t(key) {
    return (MESSAGES[language] && MESSAGES[language][key]) || MESSAGES.en[key] || key;
  }

  // Appends the text to el, rendering `backquoted` parts as <code>
  function appendRichText(el, text) {
    text.split('`').forEach((part, i) => {
      if (!part) return;
      if (i % 2 === 1) {
        const code = document.createElement('code');
        code.textContent = part;
        el.appendChild(code);
      } else {
        el.appendChild(document.createTextNode(part));
      }
    });
  }

  window.I18n = { language, t, appendRichText };
})();
