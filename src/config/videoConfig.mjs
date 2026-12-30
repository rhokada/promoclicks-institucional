/**
 * PromoClicks — Vídeo institucional (Home e Quem somos)
 * Um único lugar para arquivos, duração e textos: o player e o VideoObject do JSON-LD saem daqui.
 */

import { SITE_CONFIG } from './siteConfig.mjs';

export const INSTITUTIONAL_VIDEO = {
  id: 'roberto-okada-apresenta-promoclicks',
  name: 'Roberto Okada apresenta a PromoClicks',
  description:
    'Roberto Okada, fundador e CEO, conta como a PromoClicks nasceu e o primeiro projeto da empresa: ligar o QR Code de rastreabilidade das embalagens da SIG Combibloc a promoções comerciais.',
  uploadDate: '2026-12-30T09:00:00-03:00',
  durationIso: 'PT1M9S',
  durationLabel: '1 min 9 s',
  width: 1280,
  height: 720,
  desktopSrc: '/assets/video/promoclicks-roberto-okada-1080p.mp4',
  mobileSrc: '/assets/video/promoclicks-roberto-okada-720p.mp4',
  captionsSrc: '/assets/video/promoclicks-roberto-okada.pt-BR.vtt',
  poster: '/assets/images/video/roberto-okada-apresenta-promoclicks-1280w.webp',
  thumbnail: '/assets/images/video/roberto-okada-apresenta-promoclicks.jpg'
};

export function getInstitutionalVideoSchema() {
  const video = INSTITUTIONAL_VIDEO;
  const abs = (path) => `${SITE_CONFIG.baseUrl}${path}`;
  return {
    '@type': 'VideoObject',
    '@id': `${SITE_CONFIG.baseUrl}/quem-somos/#video-institucional`,
    name: video.name,
    description: video.description,
    thumbnailUrl: [abs(video.thumbnail)],
    uploadDate: video.uploadDate,
    duration: video.durationIso,
    contentUrl: abs(video.desktopSrc),
    inLanguage: SITE_CONFIG.locale,
    publisher: { '@id': `${SITE_CONFIG.baseUrl}/#organization` }
  };
}
