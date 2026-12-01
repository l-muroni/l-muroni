export const variants = ['software', 'cloud'].flatMap(profile =>
  ['it', 'en'].map(lang => {
    const suffix = profile === 'software' ? '' : '-cloud';
    const prefix = profile === 'software' ? '' : 'cloud-';
    const it = lang === 'it';
    return {
      profile, lang,
      md: `cv/luca-muroni-cv${suffix}.${lang}.md`,
      html: `${prefix}${lang}.html`,
      pdf: `luca-muroni-cv-${profile}-${lang}.pdf`,
      legacy: profile === 'software' ? `luca-muroni-cv-${lang}.pdf` : null,
      altLang: { href: `${prefix}${it ? 'en' : 'it'}.html`, label: it ? 'English' : 'Italiano' },
      portfolioHref: '../index.html', portfolioLabel: '← Portfolio',
      downloadLabel: it ? 'Scarica PDF' : 'Download PDF',
      printLabel: it ? 'Stampa / Salva PDF' : 'Print / Save as PDF',
      toolbarAria: it ? 'Azioni CV' : 'CV actions'
    };
  })
);
