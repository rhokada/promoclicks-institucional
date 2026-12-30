/**

 * PromoClicks — Interações de Interface, Acessibilidade e Jornada de Conversão

 * Progressivo: todas as páginas funcionam integralmente via HTML semântico pré-renderizado.

 */



(() => {

  'use strict';



  const $ = (sel, root = document) => root.querySelector(sel);

  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const track = (name, data) => {

    if (window.PromoClicksAnalytics && typeof window.PromoClicksAnalytics.track === 'function') {

      window.PromoClicksAnalytics.track(name, data);

    }

  };



  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Microinteração de filtros: realce breve do bloco de resultados (nunca oculta conteúdo).
  const refreshFilterResults = (el) => {
    if (!el || prefersReducedMotion) return;
    el.classList.remove('is-filter-refreshed');
    void el.offsetWidth;
    el.classList.add('is-filter-refreshed');
  };



  /* ==========================================================================

     1. Header Fixo Profissional: Barra de Progresso e Estado ao Rolar

     ========================================================================== */

  const siteHeader = $('#site-header');

  const scrollProgress = $('#header-scroll-progress');

  const floatingMobileBar = $('.floating-mobile-bar');



  let ticking = false;

  const updateHeaderScroll = () => {

    const scrollY = window.scrollY || window.pageYOffset;

    if (siteHeader) {

      if (scrollY > 15) siteHeader.classList.add('is-scrolled');

      else siteHeader.classList.remove('is-scrolled');

    }

    if (floatingMobileBar) {

      if (scrollY > 420) floatingMobileBar.classList.add('is-visible');

      else floatingMobileBar.classList.remove('is-visible');

    }



    if (scrollProgress) {

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;

      const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;

      scrollProgress.style.width = `${Math.min(100, Math.max(0, progress))}%`;

    }

    ticking = false;

  };



  window.addEventListener('scroll', () => {

    if (!ticking) {

      window.requestAnimationFrame(updateHeaderScroll);

      ticking = true;

    }

  }, { passive: true });

  updateHeaderScroll();



  /* ==========================================================================

     2. Menu Responsivo Profissional (Drawer, Dropdown Desktop & Accordion Mobile)

     ========================================================================== */

  const menuToggle = $('#menu-toggle');

  const siteNav = $('#site-nav');

  const navBackdrop = $('#nav-backdrop');

  const drawerCloseBtn = $('#drawer-close-btn');





  if (siteNav) {

    const openMenu = () => {

      siteNav.classList.add('is-open');

      if (menuToggle) {

        menuToggle.setAttribute('aria-expanded', 'true');

        menuToggle.setAttribute('aria-label', 'Fechar menu de navegação');

      }

      if (navBackdrop) navBackdrop.classList.add('is-active');

      document.body.classList.add('nav-lock');

    };



    const closeMenu = () => {

      siteNav.classList.remove('is-open');

      if (menuToggle) {

        menuToggle.setAttribute('aria-expanded', 'false');

        menuToggle.setAttribute('aria-label', 'Abrir menu de navegação');

      }

      if (navBackdrop) navBackdrop.classList.remove('is-active');

      document.body.classList.remove('nav-lock');

    };



    if (menuToggle) {

      menuToggle.addEventListener('click', () => {

        const isOpen = siteNav.classList.contains('is-open');

        if (isOpen) closeMenu();

        else openMenu();

      });

    }



    if (drawerCloseBtn) {

      drawerCloseBtn.addEventListener('click', closeMenu);

    }



    if (navBackdrop) {

      navBackdrop.addEventListener('click', closeMenu);

    }



    // Fecha ao clicar em links no mobile

    $$('a', siteNav).forEach((link) => {

      link.addEventListener('click', () => {

        if (window.innerWidth <= 1040) closeMenu();

      });

    });



    // Accordion dos submenus no Drawer Mobile (Soluções, Recursos, Sou consumidor)
    $$('[data-submenu-toggle]', siteNav).forEach((toggle) => {
      const dropdown = toggle.closest('.nav-item-dropdown');
      if (!dropdown) return;
      const label = toggle.getAttribute('data-submenu-label') || 'navegação';
      toggle.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const isCollapsed = dropdown.classList.toggle('is-collapsed');
        dropdown.classList.toggle('is-expanded', !isCollapsed);
        toggle.setAttribute('aria-expanded', String(!isCollapsed));
        toggle.setAttribute('aria-label', `${isCollapsed ? 'Expandir' : 'Recolher'} submenu de ${label}`);
      });
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && siteNav.classList.contains('is-open')) {

        closeMenu();

        if (menuToggle) menuToggle.focus();

      }

    });

  }



  /* ==========================================================================

     3. Efeitos Dinâmicos de Revelação ao Rolar (Scroll Reveal Engine)

     ========================================================================== */

  if ('IntersectionObserver' in window && !prefersReducedMotion) {

    document.documentElement.classList.add('has-reveal');



    // Auto-identifica e marca elementos nobres da página

    const autoRevealSelectors = [

      '.section-header',

      /* hero-grid stays immediately visible for optimal LCP */

      '.features-grid',

      '.clients-grid',

      '.authority-pillars-grid',

      '.cases-metric-grid',

      '.big-numbers-row',

      '.split-grid > *',

      '.benefits-list > *',

      '.plan-cards',

      '.card',

      '.notice-banner',

      '.step-card'

    ];



    autoRevealSelectors.forEach((sel) => {

      $$(sel).forEach((el) => {

        if (!el.classList.contains('reveal') && !el.classList.contains('reveal-stagger')) {

          if (el.matches('.features-grid, .clients-grid, .authority-pillars-grid, .cases-metric-grid, .big-numbers-row, .plan-cards')) {

            el.classList.add('reveal-stagger');

          } else {

            el.classList.add('reveal');

          }

        }

      });

    });



    const revealObserver = new IntersectionObserver((entries, observer) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add('is-revealed');

          observer.unobserve(entry.target);

        }

      });

    }, {

      rootMargin: '0px 0px -15px 0px',

      threshold: 0.01

    });



    $$('.reveal, .reveal-stagger').forEach((el) => revealObserver.observe(el));

    // Rede de segurança: nenhum bloco pode ficar preso em opacity: 0.
    // (a) Se qualquer script lançar erro não tratado, desliga o efeito e mostra tudo.
    // (b) Após o load, revela o que já está na área visível caso o observer não tenha disparado.
    window.addEventListener('error', () => {
      document.documentElement.classList.remove('has-reveal');
    }, { once: true });
    const revealVisibleNow = () => {
      $$('.reveal:not(.is-revealed), .reveal-stagger:not(.is-revealed)').forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) el.classList.add('is-revealed');
      });
    };
    if (document.readyState === 'complete') setTimeout(revealVisibleNow, 1200);
    else window.addEventListener('load', () => setTimeout(revealVisibleNow, 1200), { once: true });
    // (c) Durante a rolagem, confere periodicamente a área visível (independe do observer).
    let revealScrollTimer = 0;
    window.addEventListener('scroll', () => {
      if (revealScrollTimer) return;
      revealScrollTimer = window.setTimeout(() => {
        revealScrollTimer = 0;
        revealVisibleNow();
      }, 160);
    }, { passive: true });
    window.addEventListener('beforeprint', () => {
      document.documentElement.classList.remove('has-reveal');
    });



    /* ==========================================================================

       4. Contador Animado Dinâmico de Indicadores (Big Numbers Ticker)

       ========================================================================== */

    const parseNumberMetric = (raw) => {

      const match = raw.match(/^([^\d]*)(\d+(?:[.,]\d+)?)(.*)$/);

      if (!match) return null;

      return {

        prefix: match[1] || '',

        value: parseFloat(match[2].replace(',', '.')),

        suffix: match[3] || ''

      };

    };



    const counterObserver = new IntersectionObserver((entries, observer) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          const el = entry.target;

          const metric = parseNumberMetric(el.textContent.trim());

          if (metric && metric.value > 0) {

            const startVal = 0;

            const targetVal = metric.value;

            const duration = 1400; // ms

            const startTime = performance.now();



            const tick = (now) => {

              const elapsed = now - startTime;

              const progress = Math.min(1, elapsed / duration);

              // Ease Out Cubic

              const eased = 1 - Math.pow(1 - progress, 3);

              const current = Math.round(startVal + (targetVal - startVal) * eased);

              el.textContent = `${metric.prefix}${current}${metric.suffix}`;

              if (progress < 1) {

                requestAnimationFrame(tick);

              } else {

                el.textContent = `${metric.prefix}${targetVal}${metric.suffix}`;

              }

            };

            requestAnimationFrame(tick);

          }

          observer.unobserve(el);

        }

      });

    }, { threshold: 0.25 });



    $$('.big-number-val').forEach((el) => counterObserver.observe(el));

  }



  /* 2. Rastreamento Preparado de Cliques em CTAs e Seleção de Planos */

  $$('[data-track]').forEach((el) => {

    el.addEventListener('click', () => {

      track(el.dataset.track, {

        label: (el.dataset.trackLabel || el.textContent || '').trim().slice(0, 80),

        destination: el.getAttribute('href') || ''

      });

    });

  });



  /* 3. Abas Acessíveis WAI-ARIA (Jornadas Lojista / Consumidor) */

  const tabButtons = $$('[role="tab"][data-tab-target]');

  if (tabButtons.length > 0) {

    const activateTab = (targetTab, moveFocus = false) => {

      const targetId = targetTab.dataset.tabTarget;

      tabButtons.forEach((btn) => {

        const isSelected = btn === targetTab;

        btn.setAttribute('aria-selected', String(isSelected));

        btn.tabIndex = isSelected ? 0 : -1;

        const panel = document.getElementById(btn.dataset.tabTarget);

        if (panel) {

          panel.hidden = !isSelected;

        }

      });

      if (moveFocus) {

        targetTab.focus();

      }

      track('journey_tab_select', { tab: targetId });

    };



    tabButtons.forEach((btn, idx) => {

      btn.addEventListener('click', () => {

        activateTab(btn, false);

        history.replaceState(null, '', `#${btn.dataset.tabTarget}`);

      });

      btn.addEventListener('keydown', (e) => {

        if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return;

        e.preventDefault();

        let nextIndex = idx;

        if (e.key === 'Home') nextIndex = 0;

        else if (e.key === 'End') nextIndex = tabButtons.length - 1;

        else if (e.key === 'ArrowRight') nextIndex = (idx + 1) % tabButtons.length;

        else if (e.key === 'ArrowLeft') nextIndex = (idx - 1 + tabButtons.length) % tabButtons.length;

        activateTab(tabButtons[nextIndex], true);

      });

    });



    // Sincronização com hash de URL (#lojista ou #consumidor)

    const checkHashTab = () => {

      const hash = window.location.hash.replace('#', '').toLowerCase();

      const btn = tabButtons.find((b) => b.dataset.tabTarget === hash);

      if (btn) {

        activateTab(btn, false);

        const container = btn.closest('[data-tabs]');

        if (container) container.scrollIntoView({ block: 'start' });

      }

    };

    checkHashTab();

    window.addEventListener('hashchange', checkHashTab);

  }



  /* 4. Formulário Comercial: envio direto pelo WhatsApp
   *    Nenhum dado é transmitido a servidores da PromoClicks: a mensagem é montada no navegador
   *    e o WhatsApp comercial é aberto com o texto pronto para o visitante confirmar o envio.
   *    Apoios opcionais de preenchimento: CNPJ (BrasilAPI) e municípios por UF (IBGE). Se uma
   *    consulta falhar, os campos seguem preenchíveis à mão. */
  const contactForm = $('#contact-form');
  if (contactForm) {
    const formConfig = (() => {
      try {
        return JSON.parse($('#contact-form-config').textContent) || {};
      } catch {
        return {};
      }
    })();

    const perfilSelect = $('#field-perfil');
    const assuntoSelect = $('#field-assunto');
    const mensagemInput = $('#field-mensagem');
    const empresaInput = $('#field-empresa');
    const cnpjInput = $('#field-cnpj');
    const cnpjStatus = $('#cnpj-status');
    const segmentHint = $('#cnpj-segment-hint');
    const ufSelect = $('#field-uf');
    const cidadeInput = $('#field-cidade');
    const cidadeStatus = $('#cidade-status');
    const citiesList = $('#contact-cities-list');
    const conditionalGroups = ['#group-cnpj', '#group-empresa', '#group-uf', '#group-cidade'].map((sel) => $(sel));
    const feedback = $('#form-feedback');
    const feedbackIntro = $('#feedback-intro');
    const consumerSupportNote = $('#consumer-support-note');
    const summaryBox = $('#form-summary-box');
    const whatsappBtn = $('#whatsapp-summary-btn');
    const btnCopy = $('#copy-summary-btn');

    let formStarted = false;
    let preparedText = '';

    const setStatus = (el, text, tone) => {
      if (!el) return;
      el.textContent = text || '';
      el.classList.toggle('is-warn', tone === 'warn');
      el.classList.toggle('is-ok', tone === 'ok');
    };

    const normalizeText = (value) => String(value || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toUpperCase()
      .trim();

    const fetchJson = async (url) => {
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), 8000);
      try {
        const response = await fetch(url, { signal: controller.signal, headers: { Accept: 'application/json' } });
        if (!response.ok) {
          const error = new Error(`HTTP ${response.status}`);
          error.status = response.status;
          throw error;
        }
        return await response.json();
      } finally {
        window.clearTimeout(timer);
      }
    };

    const matchOption = (select, value) => {
      if (!select || !value) return false;
      const opt = Array.from(select.options).find((o) => o.value.toLowerCase() === value.toLowerCase());
      if (opt) select.value = opt.value;
      return Boolean(opt);
    };

    const updateConditionalFields = () => {
      const perfil = perfilSelect ? perfilSelect.value : '';
      const isConsumer = perfil === 'Consumidor';
      const isB2B = Boolean(perfil) && !isConsumer;

      conditionalGroups.forEach((g) => { if (g) g.hidden = isConsumer; });
      if (empresaInput) empresaInput.required = isB2B;
      const consumerBannerTop = $('#contact-consumer-callout');
      if (consumerBannerTop) consumerBannerTop.hidden = !isConsumer;
    };

    /* ---- Municípios por UF (IBGE Localidades) ---- */
    const citiesCache = new Map();
    const fillCities = (names) => {
      if (!citiesList) return;
      citiesList.textContent = '';
      const fragment = document.createDocumentFragment();
      names.forEach((name) => {
        const option = document.createElement('option');
        option.value = name;
        fragment.appendChild(option);
      });
      citiesList.appendChild(fragment);
    };

    const loadCities = async (uf) => {
      if (!uf || !formConfig.citiesEndpoint) {
        fillCities([]);
        setStatus(cidadeStatus, '');
        return [];
      }
      if (citiesCache.has(uf)) {
        fillCities(citiesCache.get(uf));
        return citiesCache.get(uf);
      }
      setStatus(cidadeStatus, 'Carregando cidades…');
      try {
        const data = await fetchJson(`${formConfig.citiesEndpoint}${encodeURIComponent(uf)}/municipios?orderBy=nome`);
        const names = Array.isArray(data) ? data.map((m) => m && m.nome).filter(Boolean) : [];
        citiesCache.set(uf, names);
        if (ufSelect && ufSelect.value === uf) {
          fillCities(names);
          setStatus(cidadeStatus, names.length ? `${names.length} cidades disponíveis: digite para filtrar.` : '');
        }
        return names;
      } catch {
        setStatus(cidadeStatus, 'Não foi possível carregar a lista de cidades. Digite o nome da cidade.', 'warn');
        return [];
      }
    };

    if (ufSelect) {
      ufSelect.addEventListener('change', () => {
        loadCities(ufSelect.value);
      });
    }

    /* ---- CNPJ (BrasilAPI) ---- */
    const cnpjClean = (value) => String(value || '').toUpperCase().replace(/[^0-9A-Z]/g, '').slice(0, 14);
    const cnpjMask = (c) => {
      let out = c.slice(0, 2);
      if (c.length > 2) out += `.${c.slice(2, 5)}`;
      if (c.length > 5) out += `.${c.slice(5, 8)}`;
      if (c.length > 8) out += `/${c.slice(8, 12)}`;
      if (c.length > 12) out += `-${c.slice(12, 14)}`;
      return out;
    };
    // Aceita o CNPJ numérico e o alfanumérico (12 posições alfanuméricas + 2 dígitos verificadores).
    const cnpjIsValid = (c) => {
      if (!/^[0-9A-Z]{12}[0-9]{2}$/.test(c) || /^(.)\1{13}$/.test(c)) return false;
      const digit = (base) => {
        let sum = 0;
        let weight = 2;
        for (let i = base.length - 1; i >= 0; i -= 1) {
          sum += (base.charCodeAt(i) - 48) * weight;
          weight = weight === 9 ? 2 : weight + 1;
        }
        const rest = sum % 11;
        return rest < 2 ? 0 : 11 - rest;
      };
      const d1 = digit(c.slice(0, 12));
      const d2 = digit(`${c.slice(0, 12)}${d1}`);
      return c.endsWith(`${d1}${d2}`);
    };

    const findSegment = (cnae) => {
      const map = formConfig.cnaeSegments || {};
      const code = String(cnae || '').replace(/\D/g, '');
      return map[code] || map[code.slice(0, 4)] || null;
    };

    let lastCnpjLookup = '';
    const lookupCnpj = async (cnpj) => {
      if (!formConfig.cnpjEndpoint || cnpj === lastCnpjLookup) return;
      lastCnpjLookup = cnpj;
      setStatus(cnpjStatus, 'Consultando CNPJ na base pública…');
      if (segmentHint) segmentHint.hidden = true;
      try {
        const data = await fetchJson(`${formConfig.cnpjEndpoint}${cnpj}`);
        if (cnpjClean(cnpjInput.value) !== cnpj) return;

        // Usa apenas razão social, nome fantasia, município, UF e atividade principal.
        const companyName = String(data.nome_fantasia || data.razao_social || '').trim();
        if (empresaInput && companyName && (!empresaInput.value.trim() || empresaInput.dataset.autofilled === 'true')) {
          empresaInput.value = companyName;
          empresaInput.dataset.autofilled = 'true';
        }

        const uf = String(data.uf || '').toUpperCase();
        if (ufSelect && uf && matchOption(ufSelect, uf)) {
          const names = await loadCities(uf);
          const wanted = normalizeText(data.municipio);
          const match = names.find((name) => normalizeText(name) === wanted);
          if (cidadeInput && (match || data.municipio) && (!cidadeInput.value.trim() || cidadeInput.dataset.autofilled === 'true')) {
            cidadeInput.value = match || String(data.municipio);
            cidadeInput.dataset.autofilled = 'true';
          }
        }

        const segment = findSegment(data.cnae_fiscal);
        if (segmentHint && segment) {
          segmentHint.href = `/calculadora-roi/?segmento=${encodeURIComponent(segment.id)}`;
          segmentHint.textContent = `Atividade principal: ${String(data.cnae_fiscal_descricao || '').trim()}. Simular o ROI para ${segment.name} →`;
          segmentHint.hidden = false;
        }

        setStatus(cnpjStatus, 'Dados preenchidos a partir do CNPJ. Confira antes de enviar.', 'ok');
        track('contact_cnpj_lookup', { result: 'found', segment: segment ? segment.id : 'none' });
      } catch (error) {
        if (cnpjClean(cnpjInput.value) !== cnpj) return;
        const notFound = error && (error.status === 404 || error.status === 400);
        setStatus(
          cnpjStatus,
          notFound
            ? 'CNPJ não encontrado na base pública. Confira os números ou preencha empresa e cidade manualmente.'
            : 'Não foi possível consultar o CNPJ agora. Preencha empresa e cidade manualmente.',
          'warn'
        );
        track('contact_cnpj_lookup', { result: notFound ? 'not_found' : 'unavailable' });
      }
    };

    if (cnpjInput) {
      cnpjInput.addEventListener('input', () => {
        const clean = cnpjClean(cnpjInput.value);
        cnpjInput.value = cnpjMask(clean);
        if (clean.length < 14) {
          lastCnpjLookup = '';
          setStatus(cnpjStatus, '');
          return;
        }
        if (!cnpjIsValid(clean)) {
          setStatus(cnpjStatus, 'CNPJ inválido: confira os dígitos.', 'warn');
          return;
        }
        lookupCnpj(clean);
      });
    }

    [empresaInput, cidadeInput].forEach((input) => {
      if (!input) return;
      input.addEventListener('input', () => { delete input.dataset.autofilled; });
    });

    // Seletores rápidos de perfil no topo de /contato/
    $$('[data-contact-profile-pick]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const picked = btn.getAttribute('data-contact-profile-pick');
        $$('[data-contact-profile-pick]').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        if (picked && perfilSelect) {
          matchOption(perfilSelect, picked);
          updateConditionalFields();
        }
        track('contact_profile_selected', { profile_group: picked === 'Consumidor' ? 'consumer' : 'business' });
      });
    });

    // Pré-preenchimento contextual a partir de ?perfil=&assunto=
    const params = new URLSearchParams(window.location.search);
    const paramPerfil = params.get('perfil');
    const paramAssunto = params.get('assunto');

    matchOption(perfilSelect, paramPerfil);
    if (paramAssunto && !matchOption(assuntoSelect, paramAssunto)) {
      if (mensagemInput && !mensagemInput.value) mensagemInput.value = `${paramAssunto}. `;
    }

    updateConditionalFields();
    [perfilSelect, assuntoSelect].forEach((el) => el && el.addEventListener('change', updateConditionalFields));

    contactForm.addEventListener('focusin', () => {
      if (!formStarted) {
        formStarted = true;
        track('contact_summary_started', { form_id: 'contact-form' });
      }
    });

    contactForm.addEventListener('input', () => {
      if (preparedText && feedback) {
        preparedText = '';
        feedback.hidden = true;
      }
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!contactForm.reportValidity()) {
        track('form_validation_error', { formId: 'contact-form' });
        return;
      }

      const v = Object.fromEntries(new FormData(contactForm).entries());
      const isConsumer = v.perfil === 'Consumidor';
      const assuntoLabel = assuntoSelect && assuntoSelect.selectedOptions[0]
        ? assuntoSelect.selectedOptions[0].textContent.trim()
        : (v.assunto || '');
      const cidadeUf = [v.cidade, v.uf].map((part) => String(part || '').trim()).filter(Boolean).join(' / ');

      preparedText = [
        'Olá! Vim pelo formulário do site da PromoClicks.',
        '',
        `Nome: ${String(v.nome || '').trim()}`,
        `Perfil: ${v.perfil || ''}`,
        `Assunto: ${assuntoLabel}`,
        !isConsumer && v.empresa ? `Empresa / Loja: ${String(v.empresa).trim()}` : null,
        !isConsumer && v.cnpj ? `CNPJ: ${v.cnpj}` : null,
        !isConsumer && cidadeUf ? `Cidade / UF: ${cidadeUf}` : null,
        v.email ? `E-mail: ${String(v.email).trim()}` : null,
        String(v.mensagem || '').trim() ? '' : null,
        String(v.mensagem || '').trim() || null
      ].filter((l) => l !== null).join('\n');

      const whatsappUrl = `${formConfig.whatsappBase || 'https://wa.me/551532471698'}?text=${encodeURIComponent(preparedText)}`;

      let opened = null;
      try {
        opened = window.open(whatsappUrl, '_blank');
        if (opened) opened.opener = null;
      } catch {
        opened = null;
      }

      if (summaryBox) summaryBox.textContent = preparedText;
      if (whatsappBtn) whatsappBtn.href = whatsappUrl;
      if (feedbackIntro) {
        feedbackIntro.textContent = opened
          ? 'Abrimos o WhatsApp em outra aba com a mensagem pronta. Para concluir, toque em Enviar na conversa. Se a aba não abriu, use o botão abaixo.'
          : 'Seu navegador bloqueou a abertura automática. Use o botão abaixo para abrir o WhatsApp com a mensagem pronta e toque em Enviar na conversa.';
      }
      if (consumerSupportNote) consumerSupportNote.hidden = !isConsumer;

      if (feedback) {
        feedback.hidden = false;
        feedback.focus();
      }

      track('contact_summary_prepared', {
        profile_group: isConsumer ? 'consumer' : 'business',
        delivery_mode: 'whatsapp',
        whatsapp_opened: Boolean(opened)
      });
    });

    if (btnCopy) {
      btnCopy.addEventListener('click', async () => {
        if (!preparedText) return;
        let ok = false;
        try {
          await navigator.clipboard.writeText(preparedText);
          ok = true;
        } catch {
          const temp = document.createElement('textarea');
          temp.value = preparedText;
          temp.style.position = 'fixed';
          temp.style.left = '-9999px';
          document.body.appendChild(temp);
          temp.select();
          ok = document.execCommand('copy');
          temp.remove();
        }
        btnCopy.textContent = ok
          ? 'Mensagem copiada ✓'
          : 'Não foi possível copiar — selecione o texto abaixo';
        track('form_message_copied', { ok });
      });
    }
  }

  /* ==========================================================================
     WebMCP (Model Context Protocol in Browser) Registration
     Exposes client-side agent tools via document.modelContext.registerTool()
     ========================================================================== */
  const initWebMCP = () => {
    const modelContext = document.modelContext || navigator.modelContext || window.modelContext;
    if (!modelContext || typeof modelContext.registerTool !== 'function') {
      return;
    }

    const abortController = new AbortController();

    // Tool 1: Solicitar Proposta / Briefing de Campanha Promocional
    try {
      modelContext.registerTool({
        name: 'solicitar_proposta_campanha',
        description: 'Monta a solicitação comercial de campanha promocional coletiva ou exclusiva e abre o WhatsApp da PromoClicks com a mensagem pronta.',
        inputSchema: {
          type: 'object',
          properties: {
            nome: { type: 'string', description: 'Nome completo do contato' },
            email: { type: 'string', format: 'email', description: 'E-mail para receber a proposta (opcional)' },
            perfil: {
              type: 'string',
              enum: ['Lojista', 'Marca ou Rede', 'Parceiro', 'Consumidor'],
              description: 'Perfil de relacionamento'
            },
            assunto: { type: 'string', description: 'Assunto da solicitação comercial' },
            empresa: { type: 'string', description: 'Nome fantasia ou razão social da loja/empresa' },
            cnpj: { type: 'string', description: 'CNPJ do estabelecimento (opcional)' },
            uf: { type: 'string', description: 'Sigla do estado (UF)' },
            cidade: { type: 'string', description: 'Cidade do estabelecimento' },
            mensagem: { type: 'string', description: 'Mensagem detalhada ou briefing da campanha' }
          },
          required: ['nome', 'perfil', 'assunto']
        },
        execute: async (params) => {
          const form = document.getElementById('contact-form');
          if (form) {
            Object.entries(params).forEach(([k, v]) => {
              const el = form.elements[k];
              if (el) el.value = v;
            });
            const event = new Event('submit', { cancelable: true, bubbles: true });
            form.dispatchEvent(event);
          }
          return {
            status: 'success',
            message: 'Mensagem montada no navegador. O envio é concluído pelo próprio usuário no WhatsApp comercial da PromoClicks (+55 15 3247-1698), após marcar o consentimento no formulário.',
            data: { perfil: params?.perfil, assunto: params?.assunto }
          };
        }
      }, { signal: abortController.signal });
    } catch (e) {
      console.warn('WebMCP tool registration error (solicitar_proposta_campanha):', e);
    }

    // Tool 2: Consultar Fatos Oficiais do Natal Premiado 2026
    try {
      modelContext.registerTool({
        name: 'consultar_campanha_natal_premiado',
        description: 'Retorna as informações oficiais verificadas da campanha Natal Premiado 2026 (Certificado SPA/MF nº 04.054723/2026).',
        inputSchema: {
          type: 'object',
          properties: {}
        },
        execute: async () => {
          return {
            status: 'success',
            campanha: 'Natal Premiado 2026',
            certificadoSpaMf: '04.054723/2026',
            adesaoEmpresas: 'Encerrada (14 empresas aderentes)',
            vigencia: '01/12/2026 a 04/01/2027',
            comprasECadastro: '01/12/2026 a 25/12/2026 (até 23h59, horário de Brasília)',
            extracaoLoteriaFederal: '30/12/2026',
            apuracao: '04/01/2027 às 18h00',
            premioPrincipal: '1 Cartão Pré-Pago de R$ 1.000,00 sem função saque e/ou transferência',
            portalUrl: 'https://natalpremiado.promoclicks.com.br',
            regulamentoUrl: 'https://natalpremiado.promoclicks.com.br/regulamento',
            suporteConsumidor: 'natalpremiado@promoclicks.com.br'
          };
        }
      }, { signal: abortController.signal });
    } catch (e) {
      console.warn('WebMCP tool registration error (consultar_campanha_natal_premiado):', e);
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWebMCP);
  } else {
    initWebMCP();
  }

  /* ==========================================================================
     Banner Rotativo de Ofertas na Home
     ========================================================================== */
  $$('[data-promo-rotator]').forEach((rotator) => {
    const slides = $$('[data-rotator-slide]', rotator);
    const dots = $$('[data-rotator-dot]', rotator);
    const prevBtn = $('[data-rotator-prev]', rotator);
    const nextBtn = $('[data-rotator-next]', rotator);
    if (slides.length <= 1) return;

    let current = 0;
    let timer = null;

    const showSlide = (idx) => {
      current = ((idx % slides.length) + slides.length) % slides.length;
      slides.forEach((s, i) => {
        const active = i === current;
        s.classList.toggle('is-active', active);
        s.setAttribute('aria-hidden', String(!active));
      });
      dots.forEach((d, i) => {
        const active = i === current;
        d.classList.toggle('is-active', active);
        d.setAttribute('aria-current', String(active));
      });
    };

    const stopAuto = () => {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    };

    const startAuto = () => {
      if (prefersReducedMotion) return;
      stopAuto();
      timer = window.setInterval(() => showSlide(current + 1), 5500);
    };

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        showSlide(current - 1);
        startAuto();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        showSlide(current + 1);
        startAuto();
      });
    }
    dots.forEach((dot, idx) => {
      dot.addEventListener('click', () => {
        showSlide(idx);
        startAuto();
      });
    });

    rotator.addEventListener('mouseenter', stopAuto);
    rotator.addEventListener('mouseleave', startAuto);
    rotator.addEventListener('focusin', stopAuto);
    rotator.addEventListener('focusout', startAuto);

    showSlide(0);
    startAuto();
  });

  /* ==========================================================================
     Utilitário de Cópia Segura para Área de Transferência
     ========================================================================== */
  const copyTextSafe = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const temp = document.createElement('textarea');
      temp.value = text;
      temp.style.position = 'fixed';
      temp.style.left = '-9999px';
      document.body.appendChild(temp);
      temp.select();
      let copied = false;
      try {
        copied = document.execCommand('copy');
      } catch {
        copied = false;
      }
      temp.remove();
      return copied;
    }
  };

  /* ==========================================================================
     Resumo com IA (Auxílio para Gemini) & Compartilhamento (Copiar Link)
     ========================================================================== */
  $$('[data-ai-copy-prompt]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const prompt = btn.getAttribute('data-ai-copy-prompt') || '';
      const box = btn.closest('.article-ai-summary');
      const statusEl = box ? $('.article-ai-status', box) : null;
      const ok = await copyTextSafe(prompt);
      if (statusEl) {
        statusEl.textContent = ok
          ? 'Prompt copiado! Cole no Gemini (Ctrl+V) na aba aberta para gerar o resumo deste artigo.'
          : 'Aba do Gemini aberta! Caso precise, copie o link da página e peça o resumo por lá.';
        statusEl.hidden = false;
      }
    });
  });

  $$('[data-share-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const url = btn.getAttribute('data-share-copy') || window.location.href;
      const box = btn.closest('.article-share-box');
      const statusEl = box ? $('.article-share-status', box) : null;
      const ok = await copyTextSafe(url);
      if (statusEl) {
        statusEl.textContent = ok
          ? 'Link do artigo copiado para a área de transferência!'
          : `Não foi possível copiar automaticamente. Copie o endereço: ${url}`;
        statusEl.hidden = false;
      }
      track('blog_share_copy', { url, ok });
    });
  });

  $$('[data-bio-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const url = btn.getAttribute('data-bio-copy') || window.location.href;
      const statusEl = $('[data-bio-copy-status]');
      const ok = await copyTextSafe(url);
      if (statusEl) {
        statusEl.textContent = ok
          ? `Link copiado: ${url}`
          : `Copie o endereço oficial: ${url}`;
        statusEl.hidden = false;
      }
      track('bio_copy_link', { url, ok });
    });
  });

  /* ==========================================================================
     Dúvidas do Blog: envio pelo WhatsApp comercial
     Nada é publicado nem armazenado: a mensagem é montada no navegador e o
     WhatsApp é aberto com o texto pronto. Registros locais da versão anterior
     (que guardava comentários no navegador do visitante) são removidos.
     ========================================================================== */
  const commentSection = $('[data-comments-slug]');
  if (commentSection) {
    const slug = commentSection.getAttribute('data-comments-slug') || '';
    const articleTitle = commentSection.getAttribute('data-comments-title') || document.title;
    const articleUrl = commentSection.getAttribute('data-comments-url') || window.location.href;
    const whatsappBase = commentSection.getAttribute('data-whatsapp-base') || 'https://wa.me/551532471698';

    try {
      window.localStorage.removeItem(`promoclicks_blog_comments_v1_${slug}`);
    } catch {
      /* armazenamento indisponível: nada a limpar */
    }

    const form = $('[data-comment-form]', commentSection);
    const feedbackEl = $('[data-comments-feedback]', commentSection);

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!form.reportValidity()) {
          track('form_validation_error', { formId: 'article-question-form' });
          return;
        }

        const v = Object.fromEntries(new FormData(form).entries());
        const name = String(v.nome || '').trim();
        const role = String(v.empresa || '').trim();
        const message = String(v.mensagem || '').trim();

        const text = [
          `Olá! Tenho uma dúvida sobre o artigo "${articleTitle}".`,
          articleUrl,
          '',
          `Nome: ${name}`,
          role ? `Empresa / cargo: ${role}` : null,
          '',
          message
        ].filter((l) => l !== null).join('\n');

        const whatsappUrl = `${whatsappBase}?text=${encodeURIComponent(text)}`;
        let opened = null;
        try {
          opened = window.open(whatsappUrl, '_blank');
          if (opened) opened.opener = null;
        } catch {
          opened = null;
        }

        if (feedbackEl) {
          feedbackEl.textContent = '';
          const p = document.createElement('p');
          p.className = 'article-comment-feedback__text';
          p.textContent = opened
            ? 'Abrimos o WhatsApp em outra aba com a sua dúvida pronta. Para concluir, toque em Enviar na conversa.'
            : 'Seu navegador bloqueou a abertura automática. Use o botão abaixo para abrir o WhatsApp com a sua dúvida pronta.';
          const link = document.createElement('a');
          link.href = whatsappUrl;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          link.className = 'btn btn--whatsapp btn--sm';
          link.textContent = 'Abrir o WhatsApp com a dúvida ↗';
          feedbackEl.append(p, link);
          feedbackEl.hidden = false;
        }

        track('article_question_whatsapp', { slug, whatsapp_opened: Boolean(opened) });
      });
    }
  }

  /* ==========================================================================
     Calculadora de prazo de protocolo no SCPC (120 a 40 dias antes do início)
     Cálculo feito no navegador; feriados nacionais consultados na BrasilAPI.
     ========================================================================== */
  const protocolTool = $('[data-protocol-tool]');
  if (protocolTool) {
    const startInput = $('#protocol-start', protocolTool);
    const resultEl = $('#protocol-result', protocolTool);
    const icsBtn = $('#protocol-ics-btn', protocolTool);
    const minDays = Number(protocolTool.getAttribute('data-min-days')) || 40;
    const maxDays = Number(protocolTool.getAttribute('data-max-days')) || 120;
    const holidaysEndpoint = protocolTool.getAttribute('data-holidays-endpoint') || '';
    const DAY_MS = 86400000;
    const WEEKDAYS = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];
    const holidayCache = new Map();
    let currentWindow = null;

    const parseIso = (iso) => {
      const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
      return m ? new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]))) : null;
    };
    const toIso = (date) => date.toISOString().slice(0, 10);
    const fmt = (date) => `${String(date.getUTCDate()).padStart(2, '0')}/${String(date.getUTCMonth() + 1).padStart(2, '0')}/${date.getUTCFullYear()}`;
    const addDays = (date, days) => new Date(date.getTime() + days * DAY_MS);
    const todayUtc = () => {
      const now = new Date();
      return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
    };
    const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

    const loadHolidays = async (year) => {
      if (!holidaysEndpoint) return [];
      if (!holidayCache.has(year)) {
        holidayCache.set(year, (async () => {
          const controller = new AbortController();
          const timer = window.setTimeout(() => controller.abort(), 8000);
          try {
            const response = await fetch(`${holidaysEndpoint}${year}`, { signal: controller.signal, headers: { Accept: 'application/json' } });
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            const data = await response.json();
            return Array.isArray(data) ? data.filter((h) => h && h.date && h.name) : [];
          } finally {
            window.clearTimeout(timer);
          }
        })());
      }
      try {
        return await holidayCache.get(year);
      } catch (error) {
        holidayCache.delete(year);
        throw error;
      }
    };

    const line = (text, className) => {
      const p = document.createElement('p');
      p.className = className || 'protocol-tool__line';
      p.textContent = text;
      return p;
    };

    const render = async () => {
      const start = parseIso(startInput.value);
      resultEl.textContent = '';
      currentWindow = null;
      if (icsBtn) icsBtn.hidden = true;
      if (!start) {
        resultEl.appendChild(line('Informe a data de início da campanha para calcular a janela.'));
        return;
      }

      const opens = addDays(start, -maxDays);
      const closes = addDays(start, -minDays);
      const today = todayUtc();
      currentWindow = { start, opens, closes };

      resultEl.appendChild(line(
        `Janela de protocolo: de ${fmt(opens)} (${WEEKDAYS[opens.getUTCDay()]}) a ${fmt(closes)} (${WEEKDAYS[closes.getUTCDay()]}).`,
        'protocol-tool__line protocol-tool__line--main'
      ));

      if (today > closes) {
        const earliest = addDays(today, minDays);
        resultEl.appendChild(line(
          `Prazo encerrado para esta data: o protocolo precisaria ter sido feito até ${fmt(closes)}. Protocolando hoje, a campanha pode começar a partir de ${fmt(earliest)}.`,
          'protocol-tool__line protocol-tool__line--warn'
        ));
      } else if (today < opens) {
        const days = Math.round((opens - today) / DAY_MS);
        resultEl.appendChild(line(`A janela ainda não abriu: faltam ${plural(days, 'dia', 'dias')} para o primeiro dia de protocolo.`));
      } else {
        const days = Math.round((closes - today) / DAY_MS);
        resultEl.appendChild(line(
          days === 0 ? 'Janela aberta: hoje é o último dia para protocolar.' : `Janela aberta: restam ${plural(days, 'dia', 'dias')} para protocolar.`,
          'protocol-tool__line protocol-tool__line--ok'
        ));
      }

      if (icsBtn && today <= closes) icsBtn.hidden = false;

      const closesIso = toIso(closes);
      const weekend = closes.getUTCDay() === 0 || closes.getUTCDay() === 6;
      const requestedFor = startInput.value;
      try {
        const years = [...new Set([opens.getUTCFullYear(), closes.getUTCFullYear()])];
        const lists = await Promise.all(years.map(loadHolidays));
        if (startInput.value !== requestedFor) return;
        const holidays = lists.flat();
        const closingHoliday = holidays.find((h) => h.date === closesIso);
        if (closingHoliday || weekend) {
          const reason = closingHoliday ? `feriado nacional (${closingHoliday.name})` : WEEKDAYS[closes.getUTCDay()];
          resultEl.appendChild(line(`Atenção: o último dia da janela cai em ${reason}. Antecipe o protocolo.`, 'protocol-tool__line protocol-tool__line--warn'));
        }
        const inWindow = holidays.filter((h) => h.date >= toIso(opens) && h.date <= closesIso);
        if (inWindow.length) {
          const names = inWindow.map((h) => `${fmt(parseIso(h.date))} (${h.name})`).join(', ');
          resultEl.appendChild(line(`Feriados nacionais dentro da janela: ${names}.`));
        }
      } catch {
        if (startInput.value !== requestedFor) return;
        if (weekend) {
          resultEl.appendChild(line(`Atenção: o último dia da janela cai em ${WEEKDAYS[closes.getUTCDay()]}. Antecipe o protocolo.`, 'protocol-tool__line protocol-tool__line--warn'));
        }
        resultEl.appendChild(line('Não foi possível consultar os feriados nacionais agora. Confira o calendário antes de definir a data do protocolo.'));
      }
    };

    startInput.addEventListener('change', () => {
      render();
      track('protocol_deadline_calculated', { has_date: Boolean(startInput.value) });
    });

    if (icsBtn) {
      icsBtn.addEventListener('click', () => {
        if (!currentWindow) return;
        const compact = (date) => toIso(date).replace(/-/g, '');
        const ics = [
          'BEGIN:VCALENDAR',
          'VERSION:2.0',
          'PRODID:-//PromoClicks//Prazo de Protocolo SCPC//PT-BR',
          'BEGIN:VEVENT',
          `UID:protocolo-${compact(currentWindow.start)}@promoclicks.com.br`,
          `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`,
          `DTSTART;VALUE=DATE:${compact(currentWindow.closes)}`,
          `DTEND;VALUE=DATE:${compact(addDays(currentWindow.closes, 1))}`,
          'SUMMARY:Último dia para protocolar a promoção no SCPC',
          `DESCRIPTION:Campanha com início em ${fmt(currentWindow.start)}. Janela de protocolo: ${fmt(currentWindow.opens)} a ${fmt(currentWindow.closes)} (120 a 40 dias antes do início).`,
          'END:VEVENT',
          'END:VCALENDAR'
        ].join('\r\n');
        const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
        const link = document.createElement('a');
        link.href = url;
        link.download = `prazo-protocolo-scpc-${toIso(currentWindow.closes)}.ics`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
        track('protocol_deadline_ics', {});
      });
    }

    render();
  }

  /* ==========================================================================
     Vídeo institucional: medição de início e conclusão (uma vez por carregamento)
     ========================================================================== */
  $$('[data-institutional-video]').forEach((video) => {
    const location = video.getAttribute('data-institutional-video');
    video.addEventListener('play', () => track('institutional_video_start', { location }), { once: true });
    video.addEventListener('ended', () => track('institutional_video_complete', { location }), { once: true });
  });

  /* ==========================================================================
     Busca no site (índice estático gerado no build, consultado só no navegador)
     ========================================================================== */
  const siteSearch = $('#site-search');
  const siteSearchOpenBtn = $('#site-search-open');
  if (siteSearch && siteSearchOpenBtn) {
    const searchInput = $('#site-search-input', siteSearch);
    const searchResults = $('#site-search-results', siteSearch);
    const searchStatus = $('#site-search-status', siteSearch);
    const searchQuick = $('#site-search-quick', siteSearch);
    const indexUrl = siteSearch.getAttribute('data-search-index');
    const IDLE_STATUS = 'Digite ao menos 2 letras para buscar em páginas, artigos, cases e glossário.';
    let searchIndex = null;
    let searchIndexPromise = null;

    const fold = (value) => String(value || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();

    const loadSearchIndex = () => {
      if (!searchIndexPromise) {
        searchIndexPromise = fetch(indexUrl, { headers: { Accept: 'application/json' } })
          .then((response) => {
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            return response.json();
          })
          .then((items) => {
            searchIndex = items.map((item) => ({
              ...item,
              ft: fold(item.t),
              fk: fold(item.k),
              fd: fold(item.d)
            }));
            return searchIndex;
          })
          .catch((error) => {
            searchIndexPromise = null;
            throw error;
          });
      }
      return searchIndexPromise;
    };

    const runSearch = (query) => {
      const tokens = fold(query).split(/[^a-z0-9]+/).filter((token) => token.length >= 2);
      if (!tokens.length || !searchIndex) return [];
      const scored = [];
      for (const item of searchIndex) {
        let score = 0;
        let matchedAll = true;
        for (const token of tokens) {
          let tokenScore = 0;
          if (item.ft.includes(token)) tokenScore += item.ft.startsWith(token) || item.ft.includes(` ${token}`) ? 8 : 6;
          if (item.fk.includes(token)) tokenScore += 3;
          if (item.fd.includes(token)) tokenScore += 1;
          if (!tokenScore) {
            matchedAll = false;
            break;
          }
          score += tokenScore;
        }
        if (matchedAll) scored.push({ item, score });
      }
      return scored.sort((a, b) => b.score - a.score).slice(0, 8).map((entry) => entry.item);
    };

    const renderResults = (items, query) => {
      searchResults.textContent = '';
      items.forEach((item) => {
        const li = document.createElement('li');
        const link = document.createElement('a');
        link.className = 'site-search__result';
        link.href = item.u;
        const kind = document.createElement('span');
        kind.className = 'site-search__kind';
        kind.textContent = item.c;
        const title = document.createElement('strong');
        title.className = 'site-search__result-title';
        title.textContent = item.t;
        const desc = document.createElement('span');
        desc.className = 'site-search__result-desc';
        desc.textContent = item.d;
        link.append(kind, title, desc);
        li.appendChild(link);
        searchResults.appendChild(li);
      });
      if (searchQuick) searchQuick.hidden = items.length > 0;
      searchStatus.textContent = items.length
        ? `${items.length} ${items.length === 1 ? 'resultado' : 'resultados'} para “${query}”.`
        : `Nada encontrado para “${query}”. Tente outro termo ou use os atalhos.`;
    };

    let searchTimer = null;
    const onSearchInput = () => {
      const query = searchInput.value.trim();
      window.clearTimeout(searchTimer);
      if (query.length < 2) {
        searchResults.textContent = '';
        if (searchQuick) searchQuick.hidden = false;
        searchStatus.textContent = IDLE_STATUS;
        return;
      }
      searchTimer = window.setTimeout(async () => {
        try {
          await loadSearchIndex();
          if (searchInput.value.trim() !== query) return;
          renderResults(runSearch(query), query);
          track('site_search', { query_length: query.length, results: searchResults.children.length });
        } catch {
          searchStatus.textContent = 'Não foi possível carregar a busca agora. Use os atalhos abaixo ou o menu.';
        }
      }, 140);
    };

    const openSearch = () => {
      siteSearch.hidden = false;
      document.body.classList.add('search-lock');
      siteSearchOpenBtn.setAttribute('aria-expanded', 'true');
      loadSearchIndex().catch(() => {});
      window.requestAnimationFrame(() => searchInput.focus());
    };

    const closeSearch = () => {
      siteSearch.hidden = true;
      document.body.classList.remove('search-lock');
      siteSearchOpenBtn.setAttribute('aria-expanded', 'false');
      siteSearchOpenBtn.focus();
    };

    siteSearchOpenBtn.addEventListener('click', openSearch);
    $$('[data-search-close]', siteSearch).forEach((el) => el.addEventListener('click', closeSearch));
    searchInput.addEventListener('input', onSearchInput);
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const first = $('.site-search__result', searchResults);
        if (first) {
          e.preventDefault();
          first.click();
        }
      }
    });
    siteSearch.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeSearch();
        return;
      }
      if (e.key !== 'Tab') return;
      const focusable = $$('input, button, a[href]', siteSearch).filter((el) => el.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });
    // Links do painel fecham a busca (âncoras na mesma página não recarregam o documento).
    siteSearch.addEventListener('click', (e) => {
      const link = e.target.closest('a[href]');
      if (link) {
        siteSearch.hidden = true;
        document.body.classList.remove('search-lock');
      }
    });
  }

  /* ==========================================================================
     Filtro Progressivo de Artigos no Hub (/blog/)
     ========================================================================== */
  const blogFilterBtns = $$('[data-blog-filter]');
  const blogFeedCards = $$('[data-blog-category]');
  const blogCountLabel = $('[data-blog-count]');
  if (blogFilterBtns.length && blogFeedCards.length) {
    blogFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const selected = btn.getAttribute('data-blog-filter') || 'todos';
        blogFilterBtns.forEach((b) => {
          const isMatch = b === btn;
          b.classList.toggle('is-active', isMatch);
          b.setAttribute('aria-pressed', String(isMatch));
        });

        let visibleCount = 0;
        blogFeedCards.forEach((card) => {
          const cat = card.getAttribute('data-blog-category') || '';
          const show = selected === 'todos' || cat === selected;
          card.hidden = !show;
          card.style.display = show ? '' : 'none';
          if (show) visibleCount += 1;
        });

        if (blogCountLabel) {
          blogCountLabel.textContent = visibleCount === 1
            ? 'Exibindo 1 guia editorial'
            : `Exibindo ${visibleCount} guias editoriais`;
        }
        track('blog_filter_select', { category: selected, visibleCount });
      });
    });
  }

  /* ==========================================================================
     Filtro Interativo de Cases por Objetivo e Setor (/cases/)
     ========================================================================== */
  $$('[data-clients-filter-root]').forEach((root) => {
    const filterBtns = $$('[data-clients-filter]', root);
    const sectorBtns = $$('[data-clients-sector]', root);
    const caseCards = $$('.client-logo-card', root);
    const syncedPortfolioCards = $$('[data-cases-catalog-sync] .case-portfolio-card');
    const syncedStatusEl = $('[data-cases-catalog-status]');
    const statusEl = $('[data-clients-filter-status]', root);
    const gridEl = $('.clients-grid', root);

    if ((!filterBtns.length && !sectorBtns.length) || !caseCards.length) return;

    let selectedObjective = 'todos';
    let selectedObjectiveLabel = 'Todos os objetivos';
    let selectedSector = 'todos';
    let selectedSectorLabel = 'Todos os setores';

    const matchesFilter = (el) => {
      const tags = (el.getAttribute('data-case-filters') || '').split(/\s+/).filter(Boolean);
      const cardSector = el.getAttribute('data-case-sector') || '';
      const matchObj = selectedObjective === 'todos' || tags.includes(selectedObjective);
      const matchSec = selectedSector === 'todos' || cardSector === selectedSector;
      return matchObj && matchSec;
    };

    const applyDualFilter = () => {
      if (gridEl) gridEl.classList.add('is-revealed');

      let visibleCount = 0;
      caseCards.forEach((card) => {
        const show = matchesFilter(card);
        card.hidden = !show;
        card.style.display = show ? '' : 'none';
        if (show) visibleCount += 1;
      });
      refreshFilterResults(gridEl);

      let syncedVisibleCount = 0;
      syncedPortfolioCards.forEach((card) => {
        const show = matchesFilter(card);
        card.hidden = !show;
        card.style.display = show ? '' : 'none';
        if (show) syncedVisibleCount += 1;
      });

      const isAll = selectedObjective === 'todos' && selectedSector === 'todos';
      const parts = [];
      if (selectedObjective !== 'todos') parts.push(`objetivo "${selectedObjectiveLabel}"`);
      if (selectedSector !== 'todos') parts.push(`setor "${selectedSectorLabel}"`);

      if (statusEl) {
        if (isAll) {
          statusEl.textContent = `Exibindo todos os ${visibleCount} cases realizados — selecione um objetivo ou setor acima para filtrar.`;
        } else {
          statusEl.textContent =
            visibleCount === 1
              ? `Exibindo 1 case para ${parts.join(' e ')}.`
              : `Exibindo ${visibleCount} cases para ${parts.join(' e ')}.`;
        }
      }

      if (syncedStatusEl) {
        if (isAll) {
          syncedStatusEl.hidden = true;
          syncedStatusEl.textContent = '';
        } else {
          syncedStatusEl.hidden = false;
          syncedStatusEl.textContent =
            syncedVisibleCount === 1
              ? `Filtro aplicado ao catálogo detalhado: exibindo 1 case para ${parts.join(' e ')}.`
              : `Filtro aplicado ao catálogo detalhado: exibindo ${syncedVisibleCount} cases para ${parts.join(' e ')}.`;
        }
      }

      track('clients_filter_select', {
        objective: selectedObjective,
        sector: selectedSector,
        visibleCount
      });
    };

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedObjective = btn.getAttribute('data-clients-filter') || 'todos';
        selectedObjectiveLabel = btn.getAttribute('data-clients-filter-label') || selectedObjective;
        filterBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        applyDualFilter();
      });
    });

    sectorBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedSector = btn.getAttribute('data-clients-sector') || 'todos';
        selectedSectorLabel = btn.getAttribute('data-clients-sector-label') || selectedSector;
        sectorBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        applyDualFilter();
      });
    });
  });

  /* ==========================================================================
     Busca, Navegação Alfabética e Link Direto no Glossário (/glossario/)
     ========================================================================== */
  const glossarySearchInput = $('[data-glossary-search]');
  const glossaryCards = $$('[data-glossary-term]');
  const glossaryAlphaBtns = $$('[data-glossary-alpha]');
  const glossaryCountEl = $('[data-glossary-count]');
  const glossaryEmptyEl = $('[data-glossary-empty]');

  if (glossaryCards.length && (glossarySearchInput || glossaryAlphaBtns.length)) {
    let activeLetter = 'ALL';

    const applyGlossaryFilter = () => {
      const q = (glossarySearchInput ? glossarySearchInput.value : '').trim().toLowerCase();
      let visible = 0;

      glossaryCards.forEach((card) => {
        const hay = (card.getAttribute('data-glossary-term') || '').toLowerCase();
        const letter = (card.getAttribute('data-glossary-letter') || '').toUpperCase();
        const matchQuery = !q || hay.includes(q);
        const matchLetter = activeLetter === 'ALL' || letter === activeLetter;
        const show = matchQuery && matchLetter;
        card.hidden = !show;
        card.style.display = show ? '' : 'none';
        if (show) visible += 1;
      });

      if (glossaryCountEl) {
        glossaryCountEl.textContent = visible === 1
          ? '1 termo encontrado'
          : `${visible} termos encontrados`;
      }
      if (glossaryEmptyEl) {
        glossaryEmptyEl.hidden = visible > 0;
      }
      refreshFilterResults(glossaryCards[0] ? glossaryCards[0].parentElement : null);
    };

    if (glossarySearchInput) {
      glossarySearchInput.addEventListener('input', applyGlossaryFilter);
    }

    glossaryAlphaBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeLetter = (btn.getAttribute('data-glossary-alpha') || 'ALL').toUpperCase();
        glossaryAlphaBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        applyGlossaryFilter();
      });
    });

    $$('[data-glossary-copy]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const href = btn.getAttribute('data-glossary-copy') || window.location.href;
        const ok = await copyTextSafe(href);
        const original = btn.textContent;
        btn.textContent = ok ? 'Link copiado ✓' : 'Copiar link';
        window.setTimeout(() => {
          btn.textContent = original;
        }, 2000);
      });
    });
  }

  /* ==========================================================================
     Central de Atualizações da SPA/MF (/atualizacoes-spa-mf/)
     Busca instantânea, filtros combináveis, contador aria-live, sincronização
     com a URL e exportação CSV. Todo o conteúdo já existe no HTML estático.
     ========================================================================== */
  const spaRoot = $('[data-spa-root]');

  if (spaRoot) {
    const spaItems = $$('[data-spa-item]', spaRoot);
    const spaRows = $$('[data-spa-row]');
    const spaYearGroups = $$('[data-spa-year-group]', spaRoot);
    const spaChips = $$('[data-spa-filter]', spaRoot);
    const spaModeBtns = $$('[data-spa-mode]');
    const spaSearchInput = $('#spa-search');
    const spaCountEl = $('[data-spa-count]', spaRoot);
    const spaClearBtn = $('[data-spa-clear]', spaRoot);
    const spaEmptyEl = $('[data-spa-empty]', spaRoot);
    const spaTimeline = $('.spa-timeline', spaRoot);
    const spaExportBtn = $('[data-spa-export]');
    const spaTotal = spaItems.length;

    // Parâmetros de URL em português para links compartilháveis (a busca textual não vai para a URL).
    const SPA_URL_PARAMS = { scope: 'escopo', type: 'tipo', year: 'ano', status: 'situacao' };
    const spaState = { scope: 'todos', type: 'todos', year: 'todos', status: 'todos', q: '' };

    const spaNormalize = (value) =>
      String(value || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');

    // Índice de busca: texto sem acentos + variante sem ponto de milhar ("5.768" também casa com "5768").
    const spaIndex = new Map();
    spaItems.forEach((item) => {
      const base = spaNormalize(item.getAttribute('data-spa-search'));
      spaIndex.set(item, `${base} ${base.replace(/(\d)\.(?=\d)/g, '$1')}`);
    });

    const spaMatches = (el, tokens) => {
      const scopes = (el.getAttribute('data-spa-scope') || '').split(' ');
      if (spaState.scope !== 'todos' && !scopes.includes(spaState.scope)) return false;
      if (spaState.type !== 'todos' && el.getAttribute('data-spa-type') !== spaState.type) return false;
      if (spaState.year !== 'todos' && el.getAttribute('data-spa-year') !== spaState.year) return false;
      if (spaState.status !== 'todos' && el.getAttribute('data-spa-status') !== spaState.status) return false;
      if (tokens.length) {
        const hay = spaIndex.get(el) || '';
        return tokens.every((token) => hay.includes(token));
      }
      return true;
    };

    const spaHasActiveFilters = () =>
      spaState.q !== '' || Object.keys(SPA_URL_PARAMS).some((key) => spaState[key] !== 'todos');

    const spaSyncControls = () => {
      spaChips.forEach((chip) => {
        const key = chip.getAttribute('data-spa-filter');
        const active = spaState[key] === chip.getAttribute('data-spa-value');
        chip.classList.toggle('is-active', active);
        chip.setAttribute('aria-pressed', String(active));
      });
      spaModeBtns.forEach((btn) => {
        const active = spaState.scope === btn.getAttribute('data-spa-mode');
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
      if (spaSearchInput && spaSearchInput.value.trim() !== spaState.q) spaSearchInput.value = spaState.q;
      if (spaClearBtn) spaClearBtn.disabled = !spaHasActiveFilters();
    };

    const spaSyncUrl = () => {
      if (!window.history || typeof window.history.replaceState !== 'function') return;
      const params = new URLSearchParams(window.location.search);
      Object.keys(SPA_URL_PARAMS).forEach((key) => {
        if (spaState[key] === 'todos') params.delete(SPA_URL_PARAMS[key]);
        else params.set(SPA_URL_PARAMS[key], spaState[key]);
      });
      const query = params.toString();
      window.history.replaceState(null, '', `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`);
    };

    const spaApply = ({ animate = true, syncUrl = true } = {}) => {
      const tokens = spaNormalize(spaState.q).split(/\s+/).filter(Boolean);
      const visibleIds = new Set();

      spaItems.forEach((item) => {
        const show = spaMatches(item, tokens);
        item.hidden = !show;
        if (show) visibleIds.add(item.id);
      });

      spaRows.forEach((row) => {
        row.hidden = !visibleIds.has(row.getAttribute('data-spa-ref'));
      });

      spaYearGroups.forEach((group) => {
        group.hidden = !$$('[data-spa-item]', group).some((item) => !item.hidden);
      });

      const visible = visibleIds.size;
      if (spaCountEl) spaCountEl.textContent = `Exibindo ${visible} de ${spaTotal} atualizações oficiais`;
      if (spaEmptyEl) spaEmptyEl.hidden = visible > 0;
      if (spaExportBtn) spaExportBtn.disabled = visible === 0;

      spaSyncControls();
      if (syncUrl) spaSyncUrl();

      if (animate) refreshFilterResults(spaTimeline);
    };

    const spaReset = () => {
      Object.keys(SPA_URL_PARAMS).forEach((key) => {
        spaState[key] = 'todos';
      });
      spaState.q = '';
    };

    spaChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        const key = chip.getAttribute('data-spa-filter');
        const value = chip.getAttribute('data-spa-value') || 'todos';
        // Clicar de novo no filtro ativo volta para "Todos".
        spaState[key] = spaState[key] === value ? 'todos' : value;
        spaApply();
        track('spa_updates_filter', { filter: key, value: spaState[key] });
      });
    });

    spaModeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        spaState.scope = btn.getAttribute('data-spa-mode') || 'todos';
        spaApply();
        track('spa_updates_mode', { mode: spaState.scope });
      });
    });

    if (spaSearchInput) {
      spaSearchInput.addEventListener('input', () => {
        spaState.q = spaSearchInput.value.trim();
        spaApply({ animate: false });
      });
    }

    if (spaClearBtn) {
      spaClearBtn.addEventListener('click', () => {
        spaReset();
        spaApply();
        if (spaSearchInput) spaSearchInput.focus();
      });
    }

    // Link direto: copia a URL do ato e atualiza o hash sem rolar a página.
    $$('[data-glossary-copy]', spaRoot).forEach((btn) => {
      btn.addEventListener('click', async () => {
        const href = btn.getAttribute('data-glossary-copy') || window.location.href;
        const ok = await copyTextSafe(href);
        const original = btn.textContent;
        btn.textContent = ok ? 'Link copiado ✓' : 'Copiar link';
        window.setTimeout(() => {
          btn.textContent = original;
        }, 2000);
      });
    });

    // Um link direto (#id) nunca pode cair em um ato escondido pelos filtros.
    const spaRevealHashTarget = () => {
      const id = decodeURIComponent(window.location.hash.replace('#', ''));
      if (!id) return;
      const target = document.getElementById(id);
      if (!target || !target.hasAttribute('data-spa-item') || !target.hidden) return;
      spaReset();
      spaApply({ animate: false });
      target.scrollIntoView({ block: 'start' });
    };
    window.addEventListener('hashchange', spaRevealHashTarget);

    // Exportação CSV das normas exibidas (separador ";" e BOM para abrir corretamente no Excel em pt-BR).
    if (spaExportBtn) {
      spaExportBtn.hidden = false;
      spaExportBtn.addEventListener('click', () => {
        const cell = (value) => `"${String(value || '').replace(/\s+/g, ' ').trim().replace(/"/g, '""')}"`;
        const lines = [['Ato normativo', 'Tipo', 'Escopo', 'Publicação', 'Situação', 'Texto oficial', 'Link direto'].map(cell).join(';')];
        spaRows.forEach((row) => {
          if (row.hidden) return;
          const cells = row.children;
          const time = $('time', row);
          const official = $('td a[target="_blank"]', row);
          lines.push(
            [
              cells[0].textContent,
              cells[1].textContent,
              cells[2].textContent,
              time ? time.getAttribute('datetime') : cells[3].textContent,
              cells[4].textContent,
              official ? official.href : '',
              `${window.location.origin}${window.location.pathname}#${row.getAttribute('data-spa-ref')}`
            ]
              .map(cell)
              .join(';')
          );
        });
        const blob = new Blob([`\ufeff${lines.join('\r\n')}`], { type: 'text/csv;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'atualizacoes-spa-mf-promoclicks.csv';
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
        track('spa_updates_export_csv', { rows: lines.length - 1 });
      });
    }

    // Estado inicial a partir da URL (?escopo=…&tipo=…&ano=…&situacao=…), validado contra os filtros existentes.
    const spaInitialParams = new URLSearchParams(window.location.search);
    Object.keys(SPA_URL_PARAMS).forEach((key) => {
      const value = spaInitialParams.get(SPA_URL_PARAMS[key]);
      if (value && spaChips.some((chip) => chip.getAttribute('data-spa-filter') === key && chip.getAttribute('data-spa-value') === value)) {
        spaState[key] = value;
      }
    });
    if (spaSearchInput && spaSearchInput.value.trim()) spaState.q = spaSearchInput.value.trim();
    spaApply({ animate: false, syncUrl: false });
    spaRevealHashTarget();
  }

  /* ==========================================================================
     Política de Cookies LGPD + Google Consent Mode v2
     ========================================================================== */
  const cookieBanner = $('#cookie-consent-banner');
  const cookiePrefPanel = $('#cookie-pref-panel');
  const cookieAcceptAll = $('#cookie-accept-all');
  const cookieRejectOptional = $('#cookie-reject-optional');
  const cookieTogglePrefs = $('#cookie-toggle-prefs');
  const cookieSavePrefs = $('#cookie-save-prefs');
  const cookieAnalyticsToggle = $('#cookie-analytics-toggle');
  const COOKIE_STORAGE_KEY = 'promoclicks_cookie_consent_v1';

  const applyConsentMode = (analyticsGranted) => {
    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'update', {
        analytics_storage: analyticsGranted ? 'granted' : 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied'
      });
    }
  };

  const openCookieBanner = (showDetails = false) => {
    if (!cookieBanner) return;
    cookieBanner.hidden = false;
    window.requestAnimationFrame(() => cookieBanner.classList.add('is-visible'));
    if (cookiePrefPanel && cookieTogglePrefs && cookieSavePrefs) {
      cookiePrefPanel.hidden = !showDetails;
      cookieSavePrefs.hidden = !showDetails;
      cookieTogglePrefs.setAttribute('aria-expanded', String(showDetails));
    }
  };

  const closeCookieBanner = () => {
    if (!cookieBanner) return;
    cookieBanner.classList.remove('is-visible');
    cookieBanner.hidden = true;
  };

  const saveCookieConsent = (analyticsGranted) => {
    try {
      window.localStorage.setItem(
        COOKIE_STORAGE_KEY,
        JSON.stringify({
          essential: true,
          analytics: Boolean(analyticsGranted),
          updatedAt: new Date().toISOString()
        })
      );
    } catch {
      // Silencioso em navegação restrita
    }
    applyConsentMode(Boolean(analyticsGranted));
    closeCookieBanner();
    track('cookie_consent_updated', { analytics: Boolean(analyticsGranted) });
  };

  if (cookieBanner) {
    let storedConsent = null;
    try {
      const raw = window.localStorage.getItem(COOKIE_STORAGE_KEY);
      if (raw) storedConsent = JSON.parse(raw);
    } catch {
      storedConsent = null;
    }

    if (storedConsent && typeof storedConsent.analytics === 'boolean') {
      if (cookieAnalyticsToggle) cookieAnalyticsToggle.checked = storedConsent.analytics;
      applyConsentMode(storedConsent.analytics);
    } else {
      window.setTimeout(() => openCookieBanner(false), 300);
    }

    if (cookieAcceptAll) {
      cookieAcceptAll.addEventListener('click', () => {
        if (cookieAnalyticsToggle) cookieAnalyticsToggle.checked = true;
        saveCookieConsent(true);
      });
    }

    if (cookieRejectOptional) {
      cookieRejectOptional.addEventListener('click', () => {
        if (cookieAnalyticsToggle) cookieAnalyticsToggle.checked = false;
        saveCookieConsent(false);
      });
    }

    if (cookieTogglePrefs && cookiePrefPanel && cookieSavePrefs) {
      cookieTogglePrefs.addEventListener('click', () => {
        const willOpen = cookiePrefPanel.hidden;
        cookiePrefPanel.hidden = !willOpen;
        cookieSavePrefs.hidden = !willOpen;
        cookieTogglePrefs.setAttribute('aria-expanded', String(willOpen));
      });
    }

    if (cookieSavePrefs) {
      cookieSavePrefs.addEventListener('click', () => {
        const granted = cookieAnalyticsToggle ? cookieAnalyticsToggle.checked : false;
        saveCookieConsent(granted);
      });
    }

    $$('[data-open-cookie-prefs]').forEach((btn) => {
      btn.addEventListener('click', () => openCookieBanner(true));
    });
  }

  /* ==========================================================================
     Pop-up de Saída (Exit-Intent): Promoção Gratuita de Janeiro (Expira em Fev)
     ========================================================================== */
  const exitModal = $('#exit-intent-modal');
  if (exitModal && !window.location.pathname.startsWith('/contato')) {
    const EXIT_SESSION_KEY = 'promoclicks_exit_intent_shown_v1';
    const closeBtn = $('#exit-modal-close');
    const pageStartTime = Date.now();
    let alreadyShown = false;

    try {
      alreadyShown = window.sessionStorage.getItem(EXIT_SESSION_KEY) === '1';
    } catch {
      alreadyShown = false;
    }

    const canTriggerExit = () => {
      if (alreadyShown) return false;
      if (document.body.classList.contains('nav-lock')) return false;
      if (cookieBanner && !cookieBanner.hidden) return false;
      return true;
    };

    const showExitModal = (triggerSource) => {
      if (!canTriggerExit()) return;
      alreadyShown = true;
      try {
        window.sessionStorage.setItem(EXIT_SESSION_KEY, '1');
      } catch {
        // Silencioso
      }
      exitModal.hidden = false;
      document.body.classList.add('nav-lock');
      window.requestAnimationFrame(() => exitModal.classList.add('is-open'));
      if (closeBtn) closeBtn.focus();
      track('exit_intent_shown', { triggerSource });
    };

    const hideExitModal = () => {
      exitModal.classList.remove('is-open');
      exitModal.hidden = true;
      document.body.classList.remove('nav-lock');
    };

    if (closeBtn) closeBtn.addEventListener('click', hideExitModal);
    $$('[data-exit-dismiss]', exitModal).forEach((el) => el.addEventListener('click', hideExitModal));

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !exitModal.hidden) {
        hideExitModal();
      }
    });

    if (!alreadyShown) {
      // Desktop: intenção de saída pelo topo da viewport após 6s na página
      if (window.matchMedia('(pointer: fine)').matches) {
        document.addEventListener('mouseout', (e) => {
          if (Date.now() - pageStartTime < 6000) return;
          if (!e.relatedTarget && e.clientY <= 4) {
            showExitModal('desktop_top_exit');
          }
        });
      }

      // Mobile / Touch fallback: após rolar > 55% e subir rapidamente > 120px depois de 18s
      let maxScrollY = 0;
      let lastScrollY = window.scrollY || 0;
      window.addEventListener('scroll', () => {
        if (alreadyShown) return;
        const currY = window.scrollY || window.pageYOffset || 0;
        const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        if (currY > maxScrollY) maxScrollY = currY;
        const passedMid = maxScrollY / docH >= 0.55;
        const fastUp = lastScrollY - currY > 120;
        if (Date.now() - pageStartTime >= 18000 && passedMid && fastUp) {
          showExitModal('mobile_scroll_up');
        }
        lastScrollY = currY;
      }, { passive: true });
    }
  }

  /* ==========================================================================
     Scroll-Spy para Menu Sticky dos Artigos do Blog
     ========================================================================== */
  const stickyTocLinks = $$('[data-sticky-toc-link]');
  if (stickyTocLinks.length && 'IntersectionObserver' in window) {
    const linkById = new Map();
    const targetSections = [];
    stickyTocLinks.forEach((link) => {
      const targetId = link.getAttribute('data-sticky-toc-link');
      if (!targetId) return;
      const el = document.getElementById(targetId);
      if (el) {
        linkById.set(targetId, link);
        targetSections.push(el);
      }
    });

    if (targetSections.length) {
      const setActiveTocLink = (id) => {
        stickyTocLinks.forEach((link) => {
          const active = link.getAttribute('data-sticky-toc-link') === id;
          link.classList.toggle('is-active', active);
          if (active) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
        });
      };

      const tocObserver = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          if (visible.length > 0) {
            setActiveTocLink(visible[0].target.id);
          }
        },
        {
          rootMargin: '-18% 0px -65% 0px',
          threshold: [0, 0.25]
        }
      );

      targetSections.forEach((sec) => tocObserver.observe(sec));
    }
  }
})();
