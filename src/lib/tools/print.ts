/**
 * Prints just one tool's summary sheet.
 *
 * The sheet is a plain, already-rendered element (text, not form fields, so its
 * content survives cloning). It is copied into a top-level container that the
 * print stylesheet in app.css shows on its own, and removed afterwards. The
 * reader's input never leaves the page: "Save as PDF" in the print dialog is
 * the browser's own feature.
 */
export const PRINT_ROOT_ID = 'patterns-print-root';

export function printSheet(sheet: HTMLElement): void {
  document.getElementById(PRINT_ROOT_ID)?.remove();

  const root = document.createElement('div');
  root.id = PRINT_ROOT_ID;
  root.appendChild(sheet.cloneNode(true));
  document.body.appendChild(root);
  document.documentElement.dataset.printing = 'tool';

  const cleanup = () => {
    root.remove();
    delete document.documentElement.dataset.printing;
    window.removeEventListener('afterprint', cleanup);
  };
  window.addEventListener('afterprint', cleanup);
  window.print();
}
