(() => {
  // Relative navigation when the ZIP has been extracted and opened directly.
  if (location.protocol === 'file:') {
    for (const img of document.querySelectorAll('img[src^="https://"]')) {
      if (!navigator.onLine || (img.complete && !img.naturalWidth)) img.remove();
      else img.addEventListener('error', () => img.remove(), {once: true});
    }
  }
  const start = document.querySelector('.reader-action');
  if (!start) return;
  const {hash, search} = location;
  const course = new URL(start.href);
  const [language, chapter] = course.hash.slice(1).split('/');
  const parts = hash.slice(1).split('/');
  const isChapter = value => value === chapter || value === (
    chapter === 'introduction' ? 'introduzione' : chapter.replace('lesson-', 'lezione-')
  );
  const isMode = value => /^(?:first-steps|basic|base|easy|facile|advanced|approfondito)$/.test(value);
  const isPosition = value => /^(?:(?:section-)?\d{2}|simulator|simulatore|exercises|esercizi|case-study)$/.test(value);
  let matches = false;
  if (parts[0] === language && isChapter(parts[1])) {
    matches = parts.length === 2 ||
      (parts.length === 3 && (isPosition(parts[2]) || isMode(parts[2]))) ||
      (parts.length === 4 && isPosition(parts[2]) && isMode(parts[3]));
  } else if (isChapter(parts[0])) {
    matches = (parts[1] === language && isMode(parts[2]) &&
      (parts.length === 3 || (parts.length === 4 && isPosition(parts[3])))) ||
      (parts.length === 4 && isPosition(parts[1]) && parts[2] === language && isMode(parts[3]));
  }
  if (matches) {
    course.hash = hash;
  }
  if (matches || new URLSearchParams(search).get('open') === '1') location.replace(course.href);
})();
