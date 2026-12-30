/**
 * PromoClicks — Player do vídeo institucional
 * O vídeo só é baixado quando o visitante dá play (preload="none"); antes disso carrega apenas a capa.
 */

import { INSTITUTIONAL_VIDEO } from '../config/videoConfig.mjs';

export function renderInstitutionalVideoSection({ heading, text, ctaHref, ctaLabel, surface = 'surface-light', trackLabel }) {
  const video = INSTITUTIONAL_VIDEO;
  return `
    <!-- Vídeo institucional: Roberto Okada apresenta a PromoClicks -->
    <section class="section ${surface}" id="video-institucional" aria-labelledby="video-institucional-title">
      <div class="container institutional-video">
        <div class="institutional-video__copy">
          <h2 id="video-institucional-title">${heading}</h2>
          <p>${text}</p>
          <a href="${ctaHref}" class="btn btn--outline">${ctaLabel} <span aria-hidden="true">→</span></a>
        </div>
        <figure class="institutional-video__frame">
          <video class="institutional-video__player" controls playsinline preload="none" width="${video.width}" height="${video.height}" poster="${video.poster}" aria-label="${video.name}" data-institutional-video="${trackLabel}">
            <source src="${video.desktopSrc}" type="video/mp4" media="(min-width: 1000px)">
            <source src="${video.mobileSrc}" type="video/mp4">
            <track kind="captions" src="${video.captionsSrc}" srclang="pt-BR" label="Português">
            Seu navegador não reproduz vídeo. <a href="${video.mobileSrc}">Baixe o arquivo em MP4</a>.
          </video>
          <figcaption class="institutional-video__caption">${video.name} · ${video.durationLabel}, com legendas</figcaption>
        </figure>
      </div>
    </section>
  `;
}
