(() => {
  const packs = window.EPI_PACKS;
  const pending = new Map();
  const rtl = new Set(['ar', 'fa', 'he']);
  const translated = new WeakMap();
  const textRoots = '#brand, .layout, #skip';
  const excluded = '.md7, #sharePath, #translationStatus, script, style, textarea, input, code, pre, [contenteditable=true]';
  const attributes = ['aria-label', 'title', 'alt', 'placeholder'];

  function load(code) {
    if (packs[code] || !window.EPI_PACK_MANIFEST.includes(code)) return Promise.resolve();
    if (!pending.has(code)) {
      pending.set(code, new Promise(resolve => {
        const script = document.createElement('script');
        script.src = `assets/locales/${code}.js?v=20261216r6`;
        script.onload = resolve;
        script.onerror = resolve;
        document.head.append(script);
      }).finally(() => pending.delete(code)));
    }
    return pending.get(code);
  }

  function lookup(code, source) {
    const pack = packs[code];
    return pack && Object.hasOwn(pack, source) ? pack[source] : source;
  }

  const patterns = [
    [/^(\d+) of 20 · (Easy|In-depth)$/, '{n} of 20 · {level}', ['n', 'level']],
    [/^(\d+)\/(\d+) correct$/, '{n}/{total} correct', ['n', 'total']],
    [/^(\d+)\/(\d+) answered$/, '{n}/{total} answered', ['n', 'total']],
    [/^Chapter 00 · Foundations · (.+)$/, 'Chapter 00 · Foundations · {level}', ['level']],
    [/^Lesson (\d+) \/ 19 · (.+)$/, 'Lesson {n} / 19 · {level}', ['n', 'level']],
    [/^Lesson (\d+) ↗$/, 'Lesson {n} ↗', ['n']],
    [/^QUESTION (\d+) \/ (\d+)$/, 'QUESTION {n} / {total}', ['n', 'total']],
    [/^Answers (\d+)$/, 'Answers {n}', ['n']],
    [/^Expression: (\d+)$/, 'Expression: {n}', ['n']],
    [/^· Change: ([-+]?\d+)% · log₂ FC: ([-+]?\d+(?:\.\d+)?)$/, '· Change: {n}% · log₂ FC: {total}', ['n', 'total']],
    [/^To return to reference: (increase|decrease|no change)$/, 'To return to reference: {action}', ['action']],
  ];

  function convert(code, source) {
    const lessonNumber = /^Lesson (\d+) \/ (\d+)$/.exec(source);
    if (lessonNumber) {
      return lookup(code, 'Lesson {n} / 19 · {level}')
        .replace(/19|۱۹|١٩/u, lessonNumber[2])
        .replace('{n}', lessonNumber[1]).replace(/\s*[·・–—-]?\s*\{level\}\s*$/, '').trim();
    }
    for (const [pattern, template, names] of patterns) {
      const match = pattern.exec(source);
      if (!match) continue;
      const values = Object.fromEntries(names.map((name, i) => [name, lookup(code, match[i + 1])]));
      return lookup(code, template).replace(/\{(\w+)\}/g, (_, key) => values[key]);
    }
    const chapter = /^((?:✓ )?\d{2} · |✓ )(.+)$/u.exec(source);
    if (chapter) return chapter[1] + lookup(code, chapter[2]);
    const direct = lookup(code, source);
    if (direct !== source) return direct;
    const prefixed = /^((?:✓ )?(?:\d{2} · |\d+\. )?|[←↑] )(.+)$/u.exec(source);
    if (prefixed?.[1]) return prefixed[1] + lookup(code, prefixed[2]);
    if (source.endsWith(' · Educational diagram, not to scale.')) {
      const caption = source.slice(0, -' · Educational diagram, not to scale.'.length);
      return `${lookup(code, caption)} · ${lookup(code, 'Educational diagram, not to scale.')}`;
    }
    return source;
  }

  function update(node, field, raw, code, write) {
    const fields = translated.get(node) || new Map();
    const previous = fields.get(field);
    const pack = packs[code];
    if (previous?.result === raw && previous.code === code && previous.pack === pack) return;
    const source = previous?.result === raw ? previous.raw : raw;
    const parts = /^(\s*)(.*?)(\s*)$/su.exec(source);
    let value = convert(code, parts[2]);
    const number = node.parentElement?.dataset?.courseHeadingNumber;
    if (field === 'text' && number && /^\d+\.\s+/.test(parts[2])) {
      value = number + '. ' + value.replace(/^\p{Decimal_Number}+[.．۔、]\s*/u, '');
    }
    const result = parts[1] + value + parts[3];
    fields.set(field, {raw: source, result, code, pack});
    translated.set(node, fields);
    if (result !== raw) write(result);
  }

  function apply(code) {
    document.documentElement.lang = code === 'zh' ? 'zh-Hans' : code;
    document.querySelector('.layout').dir = rtl.has(code) ? 'rtl' : 'ltr';
    for (const root of document.querySelectorAll(textRoots)) {
      const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      while (walk.nextNode()) {
        const node = walk.currentNode;
        if (node.parentElement?.closest(excluded)) continue;
        update(node, 'text', node.nodeValue, code, value => { node.nodeValue = value; });
      }
      for (const node of root.querySelectorAll('[aria-label], [title], [alt], [placeholder]')) {
        for (const attr of attributes) {
          if (node.hasAttribute(attr)) update(node, attr, node.getAttribute(attr), code, value => node.setAttribute(attr, value));
        }
      }
    }
  }

  window.courseLocalization = {load, lookup, apply};
})();
