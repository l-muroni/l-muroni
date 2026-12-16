// Public base URL of the portfolio. Change it in one place when the site moves
// (for example to https://l-muroni.github.io/ or a custom domain).
export const SITE_URL = 'https://l-muroni.github.io/l-muroni/';

export const variants = ['it', 'en'].map(lang => {
  const it = lang === 'it';
  return {
    lang,
    md: `cv/luca-muroni-cv.${lang}.md`,
    html: `${lang}.html`,
    pdf: `luca-muroni-cv-${lang}.pdf`,
    pdfAliases: ['software', 'cloud'].map(profile => `luca-muroni-cv-${profile}-${lang}.pdf`),
    altLang: { lang: it ? 'en' : 'it', href: it ? 'en.html' : 'it.html', label: it ? 'English' : 'Italiano' },
    portfolioHref: '../index.html',
    portfolioLabel: '← Portfolio',
    downloadLabel: it ? 'Scarica PDF' : 'Download PDF',
    printLabel: it ? 'Stampa / Salva PDF' : 'Print / Save as PDF',
    toolbarAria: it ? 'Azioni CV' : 'CV actions',
    ogTitle: 'Curriculum vitae',
    description: it
      ? 'Curriculum di Luca Muroni, Software Engineer R&D: architetture a microservizi, VoIP/PBX, infrastruttura e integrazione di sistemi. Leggibile online e scaricabile in PDF.'
      : 'CV of Luca Muroni, R&D Software Engineer: microservice architectures, VoIP/PBX, infrastructure and systems integration. Read online or download as PDF.'
  };
});
