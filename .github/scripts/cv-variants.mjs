export const variants = ['it', 'en'].map(lang => {
  const it = lang === 'it';
  return {
    lang,
    md: `cv/luca-muroni-cv.${lang}.md`,
    html: `${lang}.html`,
    pdf: `luca-muroni-cv-${lang}.pdf`,
    pdfAliases: ['software', 'cloud'].map(profile => `luca-muroni-cv-${profile}-${lang}.pdf`),
    altLang: { href: it ? 'en.html' : 'it.html', label: it ? 'English' : 'Italiano' },
    portfolioHref: '../index.html',
    portfolioLabel: '← Portfolio',
    downloadLabel: it ? 'Scarica PDF' : 'Download PDF',
    printLabel: it ? 'Stampa / Salva PDF' : 'Print / Save as PDF',
    toolbarAria: it ? 'Azioni CV' : 'CV actions'
  };
});
