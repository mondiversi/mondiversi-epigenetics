(() => {
  const drawings = {
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.7 8.3-2 5.4-5.4 2 2-5.4 5.4-2Z"/>',
    dna: '<path d="M5 3c0 6 14 9 14 18M19 3c0 6-14 9-14 18M5.2 4.5h13.6M7.4 8h9.2M7.4 16h9.2M5.2 19.5h13.6"/>',
    nucleosome: '<circle cx="12" cy="12" r="5.2"/><path d="M3 9c2-3 15-1 17 2 3 4-10 7-14 6-2-.5-2-2 1-3m11.5-2L21 9"/>',
    dnaMarks: '<path d="M3 12c6-11 12 11 18 0M3 12c6 11 12-11 18 0M7 6V3m10 18v-3"/><circle cx="7" cy="3" r="1.5"/><circle cx="17" cy="21" r="1.5"/>',
    charge: '<path d="M3 12h5m-2.5-2.5v5M16 12h5M13 3l-4 9h4l-2 9 6-11h-4V3Z"/>',
    histoneMarks: '<circle cx="10" cy="14" r="5"/><path d="M13.5 10.5 17 7m-2 0h4V3M7 14h6m-3-3v6"/>',
    modifications: '<path d="M4 20h5l4-7h4l4-5m-8 5-2-5-3-1"/><circle cx="7" cy="6" r="2"/><circle cx="19" cy="5" r="2"/><circle cx="20" cy="16" r="2"/><path d="m15 13 3.2 2.2"/>',
    variants: '<rect x="3" y="5" width="6" height="6" rx="1"/><circle cx="18" cy="16" r="3"/><path d="M13 6h7l-2-2m2 2-2 2M11 18H4l2 2m-2-2 2-2"/>',
    topology: '<path d="M4 12c0-7 16-7 16 0s-16 7-16 0Z"/><path d="M12 4c7 0 7 16 0 16S5 4 12 4Z"/><circle cx="12" cy="12" r="1.2"/>',
    rna: '<path d="M3 18c4 0 4-10 8-10s4 7 7 7c2 0 3-2 3-5M6 13l-2-2m6-3V5m4 8 2-2m3 4 1 3"/>',
    switches: '<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="8" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="11" cy="18" r="2"/>',
    binding: '<path d="M3 18h18M5 18v3m5-3v3m4-3v3m5-3v3M5 8l3-4h5l2 3 4 1v5l-4 2-3-3-3 2-4-2V8Z"/>',
    network: '<path d="m6 6 6 6 6-6m-6 6v7"/><circle cx="5" cy="5" r="2"/><circle cx="19" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="20" r="2"/>',
    copy: '<rect x="7" y="7" width="13" height="13" rx="2"/><path d="M16 4H6a2 2 0 0 0-2 2v10m7-4h5m-5 4h3"/>',
    hourglass: '<path d="M6 3h12M6 21h12m-2-18v4c0 2-4 3-4 5s4 3 4 5v4M8 3v4c0 2 4 3 4 5s-4 3-4 5v4m1-3h6"/>',
    reprogram: '<path d="M20 10a8 8 0 0 0-13-5L4 8m0-4v4h4m-4 6a8 8 0 0 0 13 5l3-3m-4 0h4v4"/><path d="M10 12h4m-2-2v4"/>',
    observer: '<path d="M2.5 12s3.2-5.5 9.5-5.5 9.5 5.5 9.5 5.5-3.2 5.5-9.5 5.5-9.5-5.5-9.5-5.5Z"/><circle cx="12" cy="12" r="2.2"/>',
    questions: '<path d="M18 15a2 2 0 0 1-2 2H9l-5 3V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v8Z"/><path d="M9 10a2 2 0 1 1 2 2v1m0 1.8v.2"/>',
    retina: '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3"/>',
    brain: '<path d="M12 5c-1.6-2-5-1.8-6 1-2.7.3-3.5 3.6-1.8 5.4-1.7 2-.5 5.2 2.3 5.6.1 2 2.1 3.5 4 2.3l1.5-1.1m0-13c1.6-2 5-1.8 6 1 2.7.3 3.5 3.6 1.8 5.4 1.7 2 .5 5.2-2.3 5.6-.1 2-2.1 3.5-4 2.3L12 18V5m-5 4c1.8 0 2.6.8 2.6 2.5m7.4-2.5c-1.8 0-2.6.8-2.6 2.5"/>',
    flask: '<path d="M9 3h6m-5 0v7l-5 8a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-8V3M7 15h10m-7 3h.1m3-2h.1"/>',
    cell: '<path d="M20 12c0 5-3 8-8 8S4 17 4 12s3-8 8-8 8 3 8 8Z"/><circle cx="12" cy="12" r="3"/><path d="M7 8h.1m9 8h.1"/>',
    molecule: '<path d="m7 7 4 4m2 2 4 4m-4-4 4-5"/><circle cx="5.5" cy="5.5" r="2.5"/><circle cx="12" cy="12" r="2.5"/><circle cx="18.5" cy="6.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
    direction: '<path d="M4 8h15m-4-4 4 4-4 4M20 16H5m4-4-4 4 4 4"/>',
    book: '<path d="M12 7c-2-2-5-3-9-2v13c4-1 7 0 9 2 2-2 5-3 9-2V5c-4-1-7 0-9 2v13"/>',
    diagram: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 10h8m-8 3h5m-1 4v4m-3 0h6"/>',
    microscope: '<path d="m13 4 3 2-5 7-3-2 5-7Zm2-1 2 1m-8 9-2 2m9-7c3 2 4 5 2 8-1 2-4 3-7 3m-6 2h15M6 16h5"/>',
    evidence: '<path d="M4 19V5m0 14h16m-12-4 4-4 3 2 5-6"/><path d="M17 7h3v3"/>',
    code: '<path d="m8 6-5 6 5 6m8-12 5 6-5 6m-2-14-4 16"/>',
    link: '<path d="M10 14 14 10m-7 1-2 2a4 4 0 0 0 6 6l2-2m4-4 2-2a4 4 0 0 0-6-6l-2 2"/>',
    checklist: '<path d="M8 5h11v15H5V8m4-3V3h5v2m-5 7 2 2 4-4m-6 7h6"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8v.1"/>',
    bulb: '<path d="M9 18h6m-5 3h4m-5-3v-2a6 6 0 1 1 6 0v2m-3-5V9"/>',
    sliders: '<path d="M6 4v16m6-16v16m6-16v16M4 9h4m2 6h4m2-7h4"/>',
    shield: '<path d="M12 3 4 6v5c0 4 3 7 8 10 5-3 8-6 8-10V6l-8-3Zm-3 9 2 2 4-4"/>',
    puzzle: '<path d="M4 5h6v3a2 2 0 1 0 4 0V5h6v6h-3a2 2 0 1 0 0 4h3v5H4v-5h3a2 2 0 1 0 0-4H4V5Z"/>',
    scissors: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="m8 8 12 12M8 16 20 4"/>',
    cellStates: '<circle cx="6" cy="12" r="3"/><path d="M9 12h4m0 0 3-5m-3 5 3 5"/><circle cx="18" cy="6" r="2"/><circle cx="18" cy="18" r="2"/>',
  };
  const chapters = [
    'compass', 'dna', 'nucleosome', 'dnaMarks', 'charge', 'histoneMarks',
    'modifications', 'variants', 'topology', 'rna', 'switches', 'binding',
    'network', 'copy', 'hourglass', 'reprogram', 'observer', 'questions',
    'retina', 'brain', 'flask', 'scissors', 'cellStates',
  ];
  const topicDetails = [
    'dna', 'copy', 'binding', 'copy', 'network', 'cell', 'diagram',
    'binding', 'cell', 'network', 'copy', 'cell', 'evidence', 'hourglass', 'topology',
  ];
  const researchSections = [
    ['cell','sliders','binding','network','reprogram','observer'],
    ['retina','evidence','hourglass'],
    ['brain','reprogram','network','retina'],
    ['flask','microscope','molecule','network'],
    ['binding','dna','sliders'],
    ['cell','cellStates','evidence'],
  ];

  function icon(name, context = 'section') {
    return `<svg class="course-icon course-icon--${context}" data-icon="${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${drawings[name]}</svg>`;
  }

  function chapter(index) {
    return icon(chapters[index + 2], 'chapter');
  }

  function addTo(headings, keys) {
    headings.forEach((heading, index) => {
      heading.insertAdjacentHTML('afterbegin', icon(keys[index] ?? keys.at(-1)));
    });
  }

  function decorate(content, index) {
    let order;
    if (index === -2) {
      order = ['compass','book'];
      addTo(content.querySelectorAll('.panel:not(.lesson-body) > h2'), ['direction']);
    } else if (index === -1) {
      order = ['cell','molecule','dna','direction','rna','nucleosome'];
      addTo(content.querySelectorAll('.panel:not(.lesson-body):not(.quiz) > h2'), ['puzzle']);
    } else if (index >= 15) {
      order = [...researchSections[index - 15], 'evidence'];
    } else {
      order = ['book', chapters[index + 2], 'diagram', topicDetails[index],
        'microscope', 'switches', 'evidence', 'flask', 'code', 'link'];
    }
    addTo(content.querySelectorAll('.first-steps-lead > div > h2'), ['book', chapters[index + 2], 'bulb']);
    addTo(content.querySelectorAll('.lesson-body > h2'), order);
    addTo(content.querySelectorAll('.visualtop > h2'), ['diagram']);
    addTo(content.querySelectorAll('.deep > h3'), ['microscope']);
    addTo(content.querySelectorAll('.concept-preview > h3'), ['info']);
    addTo(content.querySelectorAll('.chemical > h3'), ['molecule']);
    addTo(content.querySelectorAll('.study-head > h2'), ['checklist']);
    addTo(content.querySelectorAll('.case > h3'), ['bulb']);
    addTo(content.querySelectorAll('.lesson-body > h3'), ['bulb']);
  }

  window.courseIcons = {chapter, decorate};
})();
